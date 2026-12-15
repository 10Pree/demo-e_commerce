const { getDB } = require("../config/db")

class modelsProductsDiscounts {
    static async create(data, conn) {
        try {
            const executer = conn || getDB()
            const [results] = await executer.query(`INSERT INTO products_discounts SET ?`, [data])
            return results
        } catch (error) {
            throw error
        }
    }
    static async update(discountId, data, conn) {
        try {
            const executer = conn || getDB()
            const [results] = await executer.query(`UPDATE products_discounts SET ? WHERE id = ?`, [data, discountId])
            return results
        } catch (error) {
            throw error
        }
    }
    static async gets(conn) {
        try {
            const executer = conn || getDB()
            const [results] = await executer.query(`SELECT * FROM products_discounts`)
            return results
        } catch (error) {
            throw error
        }
    }
    static async getId(id, conn) {
        try {
            const executer = conn || getDB()
            const [results] = await executer.query(`SELECT * FROM products_discounts WHERE id = ?`, [id])
            return results
        } catch (error) {
            throw error
        }
    }

    static async deleted(id, conn) {
        try {
            const executer = conn || getDB()
            const [results] = await executer.query(`DELETE FROM products_discounts WHERE id = ?`, [id])
            return results
        } catch (error) {
            throw error
        }
    }
}

module.exports = modelsProductsDiscounts