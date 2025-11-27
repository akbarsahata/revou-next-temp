import { bookList, getBookById } from "@/utils/mock-data";

export async function generateStaticParams() {
  return bookList.map((book) => ({
    id: book.id.toString(),
  }));
}

export default async function BookDetail(request: {
  params: Promise<{ id: string }>;
}) {
  const params = await request.params;
  const bookId = params.id;
  const bookDetail = await getBookById(Number(bookId));

  if (!bookDetail) {
    return (
      <div className="container mx-auto p-4">
        <h1>Book Not Found</h1>
        <p>The book you are looking for does not exist.</p>
      </div>
    );
  }
  return (
    <div className="container mx-auto p-4">
      <h1>Book Detail Page</h1>

      <p>Book ID: {params.id}</p>
      <h2 className="text-xl font-bold">{bookDetail.title}</h2>
      <p>{bookDetail.synopsis}</p>
    </div>
  );
}
