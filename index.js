let express = require('express');
let app = express();

let routes = require('./routes/bookRoutes');

app.use('/books', routes);

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});