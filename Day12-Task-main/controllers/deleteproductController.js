
const {productsData} = require('../models/products');





const deleteProduct= async (req,res) => {
    const {id} = req.body
    if (!id){
        return res.json({messege: "all fields required"})
    }
    const delproduct = await productsData.deleteOne({id:id})
    if(!delproduct){
        return res.json({message: "Product not found"})
    }
    return res.json({message: "product deleted successfully"})
}





module.exports = {deleteProduct}