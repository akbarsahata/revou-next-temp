export const bookList = [
  {
    id: 1,
    title: "To Kill a Mockingbird",
    synopsis: "A novel about the serious issues of something",
  },
  {
    id: 2,
    title: "1984",
    synopsis: "A dystopian social science fiction novel and cautionary tale",
  },
  {
    id: 3,
    title: "Pride and Prejudice",
    synopsis:
      "A romantic novel that charts the emotional development of the protagonist",
  },
];

export async function getAllBooks() {
  return bookList;
}

export async function getBookById(id: number) {
  return bookList.find((book) => book.id === id);
}
