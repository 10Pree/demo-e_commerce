const { getDB } = require("../config/db")

class modelsProductsDiscounts {
    static async create(data, conn) {
        try{
            const executer = conn || getDB()
            const [results] = await executer.query(`INSERT INTO products_discounts SET ?`, [data])
            return results
        }catch(error){
            throw error
        }
    }
}

module.exports = modelsProductsDiscounts