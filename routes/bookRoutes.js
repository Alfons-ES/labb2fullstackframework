const Router = require('koa-router');
const bookController = require('../controllers/bookController');

const router = new Router({
    prefix: '/books'   // Alla routes börjar med /books
});

router.get('/', bookController.getAllBooks);           // Hämta alla
router.get('/:id', bookController.getBookById);        // hämta en
router.post('/', bookController.createBook);           // Skapa
router.put('/:id', bookController.updateBook);         // uippdatera
router.delete('/:id', bookController.deleteBook);      // Radera

module.exports = router;