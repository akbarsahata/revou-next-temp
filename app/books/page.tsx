import { getAllBooks } from "@/utils/mock-data";

export default async function BookList() {
  const books = await getAllBooks();

  return (
    <div className="container mx-auto p-4">
      <h1 className='text-2xl font-bold'>Book List</h1>
      <ul>
        {/* <li>
          <Link href={"/books/1"}>The Great Gatsby by F. Scott Fitzgerald</Link>
        </li>
        <li>
          <Link href={"/books/2"}>To Kill a Mockingbird by Harper Lee</Link>
        </li>
        <li>
          <Link href={"/books/3"}>1984 by George Orwell</Link>
        </li> */}
        {books.map((book) => (
          <li key={book.id}>
            <a href={`/books/${book.id}`}>{book.title}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}
