import axios from "axios";

export interface BookSummary {
  isbn: string;
  title: string;
  author: string;
  publisher: string;
  pubdate: string;
  cover: string;
}

export async function searchBooks(query: string): Promise<BookSummary[]> {
  const response = await axios.get("https://api.openbd.jp/v1/search", {
    params: { title: query, limit: 20 },
  });
  const books: { summary: BookSummary }[] = response.data.books ?? [];
  return books.map((b) => b.summary);
}
