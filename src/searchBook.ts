import axios from "axios";

export interface BookSummary {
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
    publisher?: string;
    publishedDate?: string;
    imageLinks?: { thumbnail?: string };
    industryIdentifiers?: { type: string; identifier: string }[];
  };
}

function toBookSummary(item: GoogleBooksItem): BookSummary {
  const info = item.volumeInfo;
  const isbn =
    info.industryIdentifiers?.find(
      (id) => id.type === "ISBN_13" || id.type === "ISBN_10"
    )?.identifier ?? item.id;
  return {
    isbn,
    title: info.title ?? "",
    author: info.authors?.join(", ") ?? "",
    publisher: info.publisher ?? "",
    pubdate: info.publishedDate ?? "",
    cover: info.imageLinks?.thumbnail ?? "",
  };
}

export async function searchBooks(query: string): Promise<BookSummary[]> {
  const response = await axios.get(
    "https://www.googleapis.com/books/v1/volumes",
    { params: { q: `intitle:${query}`, maxResults: 20, langRestrict: "ja" } }
  );
  const items: GoogleBooksItem[] = response.data.items ?? [];
  return items.map(toBookSummary);
}
