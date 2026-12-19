const express = require('express')
const { connectDB } = require('./src/config/db')
const cookieParser = require('cookie-parser');
const users = require('./src/router/user')
const customers = require('./src/router/customers')
const login = require('./src/router/login')
const auth = require('./src/router/Auth')
const products = require('./src/router/product')
const productDetails = require('./src/router/productDetails')
const productsDiscounts = require('./src/router/products_discounts')
const banners = require('./src/router/banners')
const attributes = require('./src/router/attributes')
const orders = require('./src/router/orders')
const payments = require('./src/router/payments')
const categories = require('./src/router/categories')
const images = require('./src/router/images_user')
const search = require('./src/router/search')
const logout = require('./src/router/logout')
const log = require('./src/router/log')
const app = express()
const port = process.env.POST
const cors = require('cors')


app.use(cors({
     origin: "http://localhost:3000",
     credentials: true
}))
app.use(cookieParser())
app.use(express.urlencoded({ extended: true}))
app.use(express.json());
app.use('/uploads', express.static('uploads'))

app.use('/', products)
app.use('/', productDetails)
app.use('/', productsDiscounts)
app.use('/', banners)
app.use('/', attributes)
app.use('/', users)
app.use('/', customers)
app.use('/', login)
app.use('/', auth)
app.use('/', orders)
app.use('/', payments)
app.use('/', categories)
app.use('/', images)
app.use('/', search)
app.use('/', logout)
app.use('/', log)

const startServer = async() =>{
     await connectDB()
     app.listen(port, () =>{
     console.log(`Example app listening at http://localhost:${port}`);
})
}

startServer()