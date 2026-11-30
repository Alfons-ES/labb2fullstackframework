const Book = require('../models/Book');

// Hämta alla böcker
exports.getAllBooks = async (ctx) => {
    try {
        const books = await Book.find();
        ctx.body = books;
    } catch (err) {
        ctx.status = 500;
        ctx.body = { error: 'Kunde inte hämta böcker' };
    }
};

//Hämta en bok med id
exports.getBookById = async (ctx) => {
    try {
        const book = await Book.findById(ctx.params.id);
        if (!book) {
            ctx.status = 404;
            ctx.body = { error: 'Boken hittades inte' };
            return;
        }
        ctx.body = book;
    } catch (err) {
        ctx.status = 500;
        ctx.body = { error: 'Fel vid hämtning av bok' };
    }
};
// Skapa ny bok
exports.createBook = async (ctx) => {
    try {
        const { title, author, year, read } = ctx.request.body;

        //validering
        if (!title || !author || year === undefined) {
            ctx.status = 400;
            ctx.body = { error: 'title, author och year måste anges' };
            return;
        }

        const newBook = new Book({
            title,
            author,
            year,
            read: read || false
        });

        const savedBook = await newBook.save();
        ctx.status = 201;
        ctx.body = savedBook;
    } catch (err) {
        ctx.status = 400;
        ctx.body = { error: err.message };
    }
};

// Uppdatera bok
exports.updateBook = async (ctx) => {
    try {
        const updatedBook = await Book.findByIdAndUpdate(
            ctx.params.id,
            ctx.request.body,
            { new: true, runValidators: true }
        );

        if (!updatedBook) {
            ctx.status = 404;
            ctx.body = { error: 'Boken hittades inte' };
            return;
        }

        ctx.body = updatedBook;
    } catch (err) {
        ctx.status = 400;
        ctx.body = { error: err.message };
    }
};

// Radera bok
exports.deleteBook = async (ctx) => {
    try {
        const deletedBook = await Book.findByIdAndDelete(ctx.params.id);

        if (!deletedBook) {
            ctx.status = 404;
            ctx.body = { error: 'Boken hittades inte' };
            return;
        }

        ctx.body = { message: 'Boken har raderats' };
    } catch (err) {
        ctx.status = 500;
        ctx.body = { error: 'Kunde inte radera boken' };
    }
};