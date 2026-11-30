const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Titel måste anges']
    },
    author: {
        type: String,
        required: [true, 'Författare måste anges']
    },
    year: {
        type: Number,
        required: [true, 'Utgivningsår måste anges']
    },
    read: {
        type: Boolean,
        default: false
    }
});

module.exports = mongoose.model('Book', bookSchema);