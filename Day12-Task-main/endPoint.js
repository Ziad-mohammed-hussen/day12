const {app} = require('./index');
const {login} = require('./controllers/loginController')
const {register} = require('./controllers/registerController')
const {logout} = require('./controllers/logoutController')
const {sendOtp} = require('./controllers/sendOtpController')
const {newPassword} = require('./controllers/newPasswordController') 
const {searchProduct} = require('./controllers/searchproductController')
const {addproduct} = require('./controllers/addproductController')
const {showproducts} = require('./controllers/ShowproductsController')
const {deleteProduct} = require('./controllers/deleteproductController')
const {editProduct} = require("./controllers/updateproductController")




app.post('/login', login)
app.post('/register', register)
app.post('/logout', logout)
app.post('/send-otp',sendOtp)
app.post('/new-password',newPassword)
app.get('/searchProduct',searchProduct)
app.post('/addproduct',addproduct)
app.get('/showproducts',showproducts)
app.delete('/deleteProduct',deleteProduct)
app.patch('/editProduct',editProduct)