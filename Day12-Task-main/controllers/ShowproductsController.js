
const {productsData} = require('../models/products');




const showproducts = async (req,res) => {
    let {click} = "click"
    click = req.body
    if(!click){
        res.json({messege: "the field is requiered"})
    }
    const show = await productsData.find()
    if(!show){
        res.json({message: "No Products found"})
    }
    res.json({Products: show})
}




module.exports = {showproducts}