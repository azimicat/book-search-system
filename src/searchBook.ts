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
  };
}

interface OpenBDItem {
  summary: BookDetail;
}

export async function searchByTitle(query: string): Promise<SearchResult[]> {
  const response = await axios.get(
    "https://www.googleapis.com/books/v1/volumes",
    { params: { q: `intitle:${query}`, maxResults: 20, langRestrict: "ja" } }
  );
  const items: GoogleBooksItem[] = response.data.items ?? [];
  return items.map((item) => {
    const info = item.volumeInfo;
    const isbn =
      info.industryIdentifiers?.find(
        (id) => id.type === "ISBN_13" || id.type === "ISBN_10"
      )?.identifier ?? "";
    return {
      googleId: item.id,
      isbn,
      title: info.title ?? "",
      author: info.authors?.join(", ") ?? "",
      thumbnail: info.imageLinks?.thumbnail ?? "",
    };
  });
}

export async function getBookByIsbn(isbn: string): Promise<BookDetail | null> {
  const response = await axios.get<(OpenBDItem | null)[]>(
    "https://api.openbd.jp/v1/get",
    { params: { isbn } }
  );
  const item = response.data[0];
  return item ? item.summary : null;
}
