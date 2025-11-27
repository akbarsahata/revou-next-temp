import { NextRequest, NextResponse } from 'next/server';

export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        
        // Replace with your actual data fetching logic
        const book = {
            id,
            title: "Sample Book",
            author: "Sample Author",
            isbn: "978-0123456789"
        };

        return NextResponse.json(book);
    } catch (error) {
        return NextResponse.json(
            { error: 'Failed to fetch book' },
            { status: 500 }
        );
    }
}

export async function PUT(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        const { id } = params;
        const body = await request.json();
        
        // Replace with your actual update logic
        const updatedBook = {
            id,
            ...body
        };

        return NextResponse.json(updatedBook);
    } catch (error) {
        return NextResponse.json(
            { error: 'Failed to update book' },
            { status: 500 }
        );
    }
}

export async function DELETE(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        const { id } = params;
        
        // Replace with your actual delete logic
        
        return NextResponse.json(
            { message: `Book ${id} deleted successfully` }
        );
    } catch (error) {
        return NextResponse.json(
            { error: 'Failed to delete book' },
            { status: 500 }
        );
    }
}