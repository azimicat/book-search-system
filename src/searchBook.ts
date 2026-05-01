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
}

export async function searchByTitle(query: string): Promise<SearchResult[]> {
  const apiKey = import.meta.env.VITE_GOOGLE_BOOKS_API_KEY;
  const params: Record<string, string | number> = {
    q: `intitle:${query}`,
    maxResults: 20,
    langRestrict: "ja",
  };
  if (apiKey) params.key = apiKey;

  try {
    const response = await axios.get(
      "https://www.googleapis.com/books/v1/volumes",
      { params }
    );
    const items: GoogleBooksItem[] = response.data.items ?? [];

    // 書籍かつISBNありのものに絞る
    const candidates = items
      .filter((item) => item.volumeInfo.printType === "BOOK")
      .map((item) => {
        const info = item.volumeInfo;
        const isbn =
          info.industryIdentifiers?.find(
            (id) => id.type === "ISBN_13" || id.type === "ISBN_10"
          )?.identifier ?? "";
        return {
          googleId: item.id,
          isbn,
          title: info.title ?? "",
          author: info.authors?.map((a) => a.replace(/,/g, " ").trim()).join(", ") ?? "",
          thumbnail: (info.imageLinks?.thumbnail ?? "").replace(/^http:\/\//, "https://"),
        };
      })
      .filter((book) => book.isbn !== "");

    if (candidates.length === 0) return [];

    // openBD に収録されているものだけに絞る（一括取得）
    const isbnList = candidates.map((b) => b.isbn).join(",");
    const openBDRes = await axios.get<(OpenBDItem | null)[]>(
      "https://api.openbd.jp/v1/get",
      { params: { isbn: isbnList } }
    );
    const foundIsbns = new Set(
      openBDRes.data
        .filter((item): item is OpenBDItem => item !== null)
        .map((item) => item.summary.isbn.replace(/-/g, ""))
    );

    return candidates.filter((book) => foundIsbns.has(book.isbn.replace(/-/g, "")));
  } catch (err) {
    if (axios.isAxiosError(err) && err.response?.status === 429) {
      throw new Error(
        "リクエスト制限に達しました。Google Books APIキーを .env に設定してください（VITE_GOOGLE_BOOKS_API_KEY）。"
      );
    }
    throw err;
  }
}

export async function getBookByIsbn(isbn: string): Promise<BookDetail | null> {
  const response = await axios.get<(OpenBDItem | null)[]>(
    "https://api.openbd.jp/v1/get",
    { params: { isbn } }
  );
  const item = response.data[0];
  return item ? item.summary : null;
}
