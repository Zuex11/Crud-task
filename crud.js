const arr = [
    {
        id: 1
        , name: ' product 1'
        , desc: 'product1'
        , price: 1
    }
]
var myCont;
var file = null;
const fs = require('fs');
function updateJSON(file) {
    try{
    fs.writeFileSync('./data.json', JSON.stringify(file));
    }
    catch(err){
        console.log(err)
    }
}
function readJS() {
    try {
        const content = fs.readFileSync('./data.json', 'utf8')
        return JSON.parse(content);
    } catch (err) {
        console.log(err);

    }
}

function createProduct(id, name, desc, price) {
    const data = readJS();
    let product = { id, name, desc, price };
    data.push(product);
    updateJSON(data);
    return product;
}

function editProduct(id, name, desc, price) {
    const data = readJS();
    const index = data.findIndex(u => u.id === id);
    if (index > -1) {
        data[index] = { id, name, desc, price };
        updateJSON(data);
        return data[index];
    }
    return null;
}

function deleteProduct(id) {
    const data = readJS();
    const index = data.findIndex(u => u.id === id);
    if (index > -1) {
        data.splice(index, 1);
        updateJSON(data);
        return true;
    }
    return false;
}

function retrieveAll() {
    return readJS();
}

function retrievebyID(id) {
    const data = readJS();
    return data.find(u => u.id === id) || null;
}
module.exports = { createProduct, editProduct, deleteProduct, retrieveAll, retrievebyID };