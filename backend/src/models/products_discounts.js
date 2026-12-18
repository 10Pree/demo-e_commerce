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

    static async getsalePriceProductsLine(conn) {
        try {
            const executer = conn || getDB()
            const [results] = await executer.query(`
                SELECT
                p.id, p.p_code, p.p_name, p.p_price AS original_price, p.p_details, p.p_stock,
                s.sale_price,
                ROUND((1 - s.sale_price / p.p_price) * 100)  AS discount_percent,
                (SELECT ip.image_url
                    FROM map_images_products mip
                    JOIN images_products ip ON ip.id = mip.images_id
                WHERE mip.products_id = p.id
                ORDER BY ip.id LIMIT 1) AS image_url
                FROM v_product_sale_price s
                JOIN products p ON p.id = s.products_id 
                                AND p.deleted_at IS NULL 
                                AND p.p_price > 0 
                                AND p.p_stock > 0
                WHERE s.sale_price < p.p_price
                ORDER BY discount_percent DESC, p.id
                LIMIT 10`)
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