const modelsProductsDiscounts = require("../models/products_discounts")


class controllerProductsDiscounts {
    static async create(req, res) {
        try {
            const data = req.body
            await modelsProductsDiscounts.create(data)
            return res.status(201).json({
                message: "Create Disconuts Products Successful!!"
            })
        } catch (error) {
            console.log("Server Error:", error)
            return res.status(500).json({
                message: "Server Error"
            })
        }
    }
    static async update(req, res) {
        try {
            const discountId = req.params.id
            const { products_id, discount_type, discount_value, starts_at, ends_at, is_active } = req.body
            const newData = {}
            if (!discountId || !products_id) {
            return res.status(401).json({
                message: "ID Not Found OR Product ID"
            })
            }

            newData.products_id = products_id

            if(discount_type) newData.discount_type = discount_type
            if(discount_value) newData.discount_value = discount_value
            if(starts_at) newData.starts_at = starts_at
            if(ends_at) newData.ends_at = ends_at
            if(is_active) newData.is_active = is_active

            await modelsProductsDiscounts.update(discountId, newData)
            return res.status(201).json({
                message: "Update Disconuts Products Successful!!"
            })
        } catch (error) {
            console.log("Server Error:", error)
            return res.status(500).json({
                message: "Server Error"
            })
        }
    }
}

module.exports = controllerProductsDiscounts 