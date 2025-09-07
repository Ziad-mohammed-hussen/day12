
const {productsData} = require('../models/products')


const addproduct = async (req,res) => {
    const {id, title, description, price, quantity} = req.body
    if(!id || !title || !description || !price || !quantity){
        return res.json({message: "all fields are required"})
    }
    const product = await productsData.findOne({id: id})
    if(product){
        return res.json({message: "product already exist"})
    }
    const addpro = await new productsData({
        id,
        title,
        description,
        price,
        quantity
    })

    addpro.save()
    return res.json({message: "product added successfuly"})
        
}




module.exports = {addproduct}