import productcontroller from '../contoller/productcontroller.mjs';
import express from 'express';
import {upload} from '../config/cloudnaryconfig.mjs'
const productRouter = express.Router();

productRouter
    .get('/', productcontroller.index)
    .get('/:id', productcontroller.singleProduct)
    .delete('/:id', productcontroller.deleteProduct)
    .post('/', productcontroller.create)
    .post('/add', upload.array('image'), productcontroller.addProductWithImageArray)
    .put('/:id', productcontroller.editProduct);

export default productRouter;