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
                    message: "ID Not Found OR Product ID Not Found"
                })
            }

            newData.products_id = products_id

            if (discount_type) newData.discount_type = discount_type
            if (discount_value) newData.discount_value = discount_value
            if (starts_at) newData.starts_at = starts_at
            if (ends_at) newData.ends_at = ends_at
            if (is_active) newData.is_active = is_active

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

    static async gets(req, res) {
        try {
            const data = await modelsProductsDiscounts.gets()
            return res.status(201).json({
                message: "Get Disconuts Products Successful!!",
                data: data
            })
        } catch (error) {
            console.log("Server Error:", error)
            return res.status(500).json({
                message: "Server Error"
            })
        }
    }

    static async getId(req, res) {
        try {
            const id = req.params.id
            if (!id) {
                return res.status(401).json({
                    message: "ID Not Found"
                })
            }
            const data = await modelsProductsDiscounts.getId(id)
            return res.status(201).json({
                message: "Get Disconuts Products ID Successful!!",
                data: data
            })
        } catch (error) {
            console.log("Server Error:", error)
            return res.status(500).json({
                message: "Server Error"
            })
        }
    }

    static async getsalePriceProductsLine(req, res) {
        try {
            const data = await modelsProductsDiscounts.getsalePriceProductsLine()
            if (data.length < 0) {
                return res.status(401).json({
                    message: "Sale Price Product Line Not Found"
                })
            }
            return res.status(201).json({
                message: "Get Sale Price Product Line Successful!!",
                data: data
            })
        } catch (error) {
            console.log("Server Error:", error)
            return res.status(500).json({
                message: "Server Error"
            })
        }
    }

    static async deleted(req, res) {
        try {
            const id = req.params.id
            // console.log(id)
            if (!id) {
                return res.status(401).json({
                    message: "ID Not Found"
                })
            }
            const row = await modelsProductsDiscounts.getId(id)
            if (row.length < 0) {
                return res.status(401).json({
                    message: "Product Discount Not Found"
                })
            }
            await modelsProductsDiscounts.deleted(id)

            return res.status(200).json({
                message: "Delete Product Discount Successful!!"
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