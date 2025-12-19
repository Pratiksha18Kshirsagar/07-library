let express = require('express');
let router = express.Router();

router.get('/', (req, res) => {
    res.send('Here is the list of books!');
});

router.post('/', (req, res) => {
    res.send('Book has been added!');
});

module.exports = router;