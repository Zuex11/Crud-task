const express = require('express');
const port = 3000;
const app = express();
app.use(express.json());
const crudRouting = require('./routing');
app.use('/products', crudRouting);
app.listen(port, _ => console.log(`Server started at port ${port}`));