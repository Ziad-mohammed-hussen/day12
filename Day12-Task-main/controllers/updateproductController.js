
const {productsData} = require('../models/products');





const editProduct= async (req,res) => {
    const {id,title,description,price,quantity} = req.body
    if (!id){
        return res.json({messege: "all fields required"})
    }
    const delproduct = await productsData.updateOne({id:id},{title,description,price,quantity})
    if(!delproduct){
        return res.json({message: "Product not found"})
    }
    return res.json({message: "product Updated successfully"})
}





module.exports = {editProduct}