import axios from "axios";

// Google Books API で使う検索結果
export interface SearchResult {
  googleId: string;
  isbn: string;
  title: string;
  author: string;
  thumbnail: string;
}

// openBD API で取得する書誌詳細
export interface BookDetail {
  isbn: string;
  title: string;
  author: string;
  publisher: string;
  pubdate: string;
  cover: string;
}

interface GoogleBooksItem {
  id: string;
  volumeInfo: {
    title?: string;
    authors?: string[];
    imageLinks?: { thumbnail?: string };
    industryIdentifiers?: { type: string; identifier: string }[];
    printType?: string;
  };
}

interface OpenBDItem {
  summary: BookDetail;
  onix: {
    DescriptiveDetail: {
      Contributor?: {
        PersonName?: { content?: string };
      }[];
    };
  };
}

export async function searchByTitle(query: string): Promise<SearchResult[]> {
  const apiKey = import.meta.env.VITE_GOOGLE_BOOKS_API_KEY;
  const baseParams: Record<string, string | number> = {
    q: `intitle:${query}`,
    maxResults: 40,
    langRestrict: "ja",
  };
  if (apiKey) baseParams.key = apiKey;

  try {
    // maxResults上限が40のため3回に分けて取得
    const responses = await Promise.all(
      [0, 40, 60].map((startIndex) =>
        axios.get("https://www.googleapis.com/books/v1/volumes", {
          params: { ...baseParams, startIndex },
        })
      )
    );
    const items: GoogleBooksItem[] = responses.flatMap(
      (r) => r.data.items ?? []
    );

    return items
      .filter((item) =>
        ["BOOK", "MAGAZINE"].includes(item.volumeInfo.printType ?? ""),
      )
      .map((item) => {
        const info = item.volumeInfo;
        const isbn =
          info.industryIdentifiers?.find(
            (id) => id.type === "ISBN_13" || id.type === "ISBN_10",
          )?.identifier ?? "";
        return {
          googleId: item.id,
          isbn,
          title: info.title ?? "",
          author:
            info.authors?.map((a) => a.replace(/,\s*/g, " ").trim()).join("、") ??
            "",
          thumbnail: (info.imageLinks?.thumbnail ?? "").replace(
            /^http:\/\//,
            "https://",
          ),
        };
      })
      .filter((book) => book.isbn !== "")
      .slice(0, 100);
  } catch (err) {
    if (axios.isAxiosError(err) && err.response?.status === 429) {
      throw new Error(
        "リクエスト制限に達しました。Google Books APIキーを .env に設定してください（VITE_GOOGLE_BOOKS_API_KEY）。",
      );
    }
    throw err;
  }
}

export async function getBookByIsbn(isbn: string): Promise<BookDetail | null> {
  const response = await axios.get<(OpenBDItem | null)[]>(
    "https://api.openbd.jp/v1/get",
    { params: { isbn, pretty: "" } },
  );
  const item = response.data[0];
  if (!item) return null;

  const contributors = item.onix.DescriptiveDetail.Contributor ?? [];
  const author = contributors
    .map((c) => (c.PersonName?.content ?? "").replace(/,\s*/g, " ").trim())
    .filter(Boolean)
    .join("、");

  const isbn13 = item.summary.isbn.replace(/-/g, "");
  const cover = item.summary.cover || `https://cover.openbd.jp/${isbn13}.jpg`;

  return { ...item.summary, author, cover };
}
