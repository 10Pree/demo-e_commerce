const modelsProductsDiscounts  = require("../models/products_discounts")


class controllerProductsDiscounts  {
    static async create(req, res) {
        try{
            const data = req.body
            await modelsProductsDiscounts .create(data)
            return res.status(201).json({
                message: "Create Disconuts Products Successful!!"
            })
        }catch(error){
            console.log("Server Error:", error)
            return res.status(500).json({
                message: "Server Error"
            })
        }
    }
}

module.exports = controllerProductsDiscounts 