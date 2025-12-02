import fs from 'node:fs'
import Product from '../model/productModel.mjs'
// import { error } from 'node:console';
// const data = JSON.parse(fs.readFileSync('data.json', 'utf-8'));

// let products = data.products;


// let index = (req, res) => {
//     try {
//         res.status(200).json({ message: "Products Fetched successfully", products: products })
//     }
//     catch (err) {
//         res.status(500).json({ message: "Product not found", error: err.message })
//     }
// }
let index = async (req, res) => {
    try {
        const products = await Product.find()
        if (products.length > 0) {
            res.status(200).json({ message: "Products Fetched successfully", products: products })
        }
        else {
            res.status(404).json({ message: "No products found" })
        }
    }
    catch (err) {
        console.log(error)
        res.status(500).json({ message: error.message })
    }
}

let singleProduct = async (req, res) => {
    try {

        let id = req.params.id;
        const product = await Product.findById(id);
        if (product) {
            res.status(200).json({ message: "Product Found", products: product })
        } else {
            req.status(404).json({ message: "Product Not found" })
        }

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: error.message })
    }
}

let deleteProduct = async (req, res) => {
    try {
        let id = req.params.id;
        const deleteProduct = await Product.findByIdAndDelete(id);
        if (deleteProduct) {
            res.status(200).json({ message: "Product delete ssuccessfully", product: deleteProduct });
        } else {
            res.status(404).json({ message: "No product found to delete" })
        }
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: error.message });
    }
}

let editProduct = async (req, res) => {
    try {
        let id = req.params.id;
        const updatedProduct = await Product.findByIdAndUpdate(id, req.body, { new: true, runValidators: true })
        if (updatedProduct) {
            res.status(200).json({ message: "Product updated successfully", product: updatedProduct })
        } else {
            res.status(404).json({ message: "Product not updated" })
        }
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

let create = async (req, res) => {
    try {
        const {
            title,
            description,
            price,
            discountedPercentage,
            rating,
            stock
        } = req.body

        const product = new Product({
            title,
            description,
            price,
            discountedPercentage,
            rating,
            stock
        })

        const addProd = await product.save();
        res.status(201).json({
            message: "Product Create successfully",
            product: addProd
        })

    } catch (error) {
        console.log(error)
        if (error.name === "ValidationError") {
            return res.status(400).json({ message: error.message });
        }
        res.status(500).json({ message: error.message });
    }
}



// let addProductWithImage = async (req, res) => {
//     try {
//         console.log(req.file)
//         console.log(req.file.path)

//         // console.log(req.file.path);
//         let newProduct = new Product({
//             title: req.body.title,
//             description: req.body.description,
//             price: req.body.price,
//             discountPercentage: req.body.discountPercentage,
//             rating: req.body.rating,
//             stock: req.body.stock,
//             brand: req.body.brand,
//             category: req.body.category,
//             thumbnail: req.file.path,
//             images: req.file.path

//         });

//         let addprod = await Product.insertOne(newProduct);
//         if (!addprod) {
//             res.status(404).json({ message: "Failed to add product" });
//         } else {

//             res.status(200).json({
//                 message: "Product added successfully",
//                 product: addprod,
//             })
//         }



//     } catch (error) {
//         console.log(error);
//         res.status(500).json({ message: "Internal server errror" });
//     }
// }


let addProductWithImageArray = async (req, res) => {
    try {
        console.log(req.files)
        let imagesArray = []
        req.files.forEach(element => {
            console.log("element", element.path)
            imagesArray.push(element.path);
        });
        console.log(imagesArray)

        // console.log(req.file.path);
        let newProduct = new Product({
            title: req.body.title,
            description: req.body.description,
            price: req.body.price,
            discountPercentage: req.body.discountPercentage,
            rating: req.body.rating,
            stock: req.body.stock,
            brand: req.body.brand,
            category: req.body.category,
            thumbnail: imagesArray[0],
            images: imagesArray

        });

        let addprod = await Product.insertOne(newProduct);
        if (!addprod) {
            res.status(404).json({ message: "Failed to add product" });
        } else {

            res.status(200).json({
                message: "Product added successfully",
                product: addprod,
            })
        }



    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Internal server errror" });
    }
}



// let singleProduct = (req, res) => {
//     const productId = parseInt(req.params.id, 10);
//     try {
//         const product = products.find(p => p.id === productId);
//         if (!product) {
//             return res.status(404).json({ message: "Product not found" });
//         }
//         res.status(200).json({ message: "Product fetched successfully", product: product });
//     } catch (err) {
//         res.status(500).json({ message: "Server error", error: err.message });
//     }
// }

// let deleteProduct = (req, res) => {
//     const productId = parseInt(req.params.id, 10);
//     const productIndex = products.findIndex(p => p.id === productId);

//     if (productIndex === -1) {
//         return res.status(404).json({ message: "Product not found" });
//     }
//     products.splice(productIndex, 1);

//     res.status(200).json({ message: "Product deleted successfully", products });
// }

// let addProduct = (req, res) => {
//     try {
//         let newProduct = req.body;
//         let addproduct = products.push(newProduct);
//         console.log(newProduct);
//         if (addproduct) {
//             res.status(200).json({ message: "Products added successfully", products: newProduct })
//         } else {
//             res.status(404).json({ message: "Product not added" })
//         }
//     }
//     catch (err) {
//         res.status(500).json({ message: "Error fetching products", error: err.message })
//     }
// }

const productController = {
    index,
    singleProduct,
    create,
    deleteProduct,
    editProduct,
    addProductWithImageArray
    // addProduct
}

export default productController;