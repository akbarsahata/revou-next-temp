import { getAllBooks } from "@/utils/mock-data";

export async function GET() {
  const books = await getAllBooks();

  return new Response(JSON.stringify(books), {
    headers: { "Content-Type": "application/json" },
  });
}

export async function POST(request: Request) {
    const newBook = await request.json();
    // Here you would typically add the new book to your database or data store
    // For this mock example, we'll just return the received book with a mock ID
    const createdBook = { id: Date.now(), ...newBook };
    
    return new Response(JSON.stringify(createdBook), {
        headers: { "Content-Type": "application/json" },
        status: 201,
    });
}   

// export async function PUT(request: Request) {
