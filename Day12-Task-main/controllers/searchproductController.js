
const {productsData} = require('../models/products');





const searchProduct= async (req,res) => {
    const {id} = req.body
    if (!id){
        return res.json({messege: "all fields required"})
    }
    const product = await productsData.findOne({id:id})
    if(!product){
        return res.json({message: "Product not found"})
    }
    return res.json({message: product})
}





module.exports = {searchProduct}