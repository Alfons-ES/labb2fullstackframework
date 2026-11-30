const Koa = require('koa');
const bodyParser = require('koa-bodyparser');
const mongoose = require('mongoose');
const bookRoutes = require('./routes/bookRoutes');

const app = new Koa();

// Kopplat till MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/boksamling')
    .then(() => console.log('Ansluten till MongoDB'))
    .catch(err => console.error('Kunde inte ansluta till MongoDB:', err));

// Middleware
app.use(bodyParser());

// Routes
app.use(bookRoutes.routes()).use(bookRoutes.allowedMethods());

// Starta servern
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servern körs på http://localhost:${PORT}`);
});