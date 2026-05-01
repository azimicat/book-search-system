import axios from "axios";

export interface BookSummary {
  isbn: string;
  title: string;
  author: string;
  publisher: string;
  pubdate: string;
  cover: string;
}

interface OpenBDItem {
  summary: BookSummary;
}

export async function getBookByIsbn(isbn: string): Promise<BookSummary | null> {
  const response = await axios.get<(OpenBDItem | null)[]>(
    "https://api.openbd.jp/v1/get",
    { params: { isbn } }
  );
  const item = response.data[0];
  return item ? item.summary : null;
}
