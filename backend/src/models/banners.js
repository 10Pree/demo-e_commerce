const { getDB } = require("../config/db")

class modelsBanners {
    static async create(data) {
        try{
            const executer = getDB()
            const row = await executer.query('INSERT INTO banners SET ?', [data])
            return row
        }catch(error){
            throw error
        }
    }
}

module.exports = modelsBanners