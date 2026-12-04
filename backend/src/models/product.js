const { getDB } = require("../config/db")

class moduleProduct {
    static async create(data, conn) {
        try {
            const executer = conn || getDB()
            const [results] = await executer.query(`INSERT INTO products SET ?`, [data])
            return results
        } catch (error) {
            throw error
        }
    }
    static async reads() {
        try {
            const conn = await getDB()
            const [results] = await conn.query('SELECT * FROM products WHERE deleted_at IS NULL')
            return results
        } catch (error) {
            throw error
        }
    }

    static async read(productId, conn) {
        try {
            const executer = conn || await getDB()
            const [results] = await executer.query('SELECT * FROM products WHERE id = ? AND deleted_at IS NULL', productId)
            return results
        } catch (error) {
            throw error
        }
    }

    static async readById(productId) {
        try {
            const conn = await getDB()
            const [results] = await conn.query(`
                SELECT p.* , GROUP_CONCAT(DISTINCT ip.image_url) AS images, GROUP_CONCAT(DISTINCT mc.categories_id) AS categories_ids 
                FROM products p
                LEFT JOIN map_images_products mip ON  p.id = mip.products_id
                LEFT JOIN images_products ip ON ip.id = mip.images_id
                LEFT JOIN map_categories mc ON p.id = mc.products_id
                WHERE p.id = ? AND deleted_at IS NULL
                GROUP BY p.id
                `, productId)
            return results.map(p => ({
                ...p,
                images: p.images ? p.images.split(',') : [],
                categories_ids: p.categories_ids ? p.categories_ids.split(',').map(Number) : []
            }))
        } catch (error) {
            throw error
        }
    }

    static async readCode(codeId, conn) {
        try {
            const executor = conn || getDB();
            const [results] = await executor.query(`
                SELECT p.p_code, p.p_name, p.p_details, p.p_price, p.p_stock, GROUP_CONCAT(DISTINCT ip.image_url) AS image_url, GROUP_CONCAT(DISTINCT c.name) AS categories
                FROM products p
                LEFT JOIN map_images_products mip ON p.id = mip.products_id
                LEFT JOIN images_products ip ON ip.id = mip.images_id
                LEFT JOIN map_categories mc ON p.id = mc.products_id
                LEFT JOIN categories c ON mc.categories_id = c.id
                WHERE p_code = ? AND deleted_at IS NULL`, codeId)
            return results
        } catch (error) {
            throw error
        }
    }

    static async isCodeExists(codeId, conn) {
        try {
            const executer = conn || getDB()
            const [results] = await executer.query("SELECT id FROM products WHERE p_code = ? AND deleted_at IS NULL", [codeId])
            return results
        } catch (error) {
            throw error
        }
    }

    static async getProductPublicPopularity() {
        try {
            const executer = getDB()
            const [results] = await executer.query(`
                SELECT p.p_code, p.p_name, p.p_price, p.p_details,
                    SUM(oi.qty) AS total_sold,
                    COUNT(DISTINCT oi.orders_id) AS order_count, 
                    (SELECT ip.image_url
                        FROM map_images_products mip
                        JOIN images_products ip ON ip.id = mip.images_id
                        WHERE mip.products_id = p.id
                        ORDER BY ip.id LIMIT 1
                    ) AS image_url
                FROM order_items oi
                JOIN orders o ON o.id = oi.orders_id
                JOIN products p ON p.id = oi.products_id AND p.deleted_at IS NULL
                GROUP BY p.id
                ORDER BY total_sold DESC, order_count DESC, p.id LIMIT 12
                `)
                return results
        } catch (error) {
            throw error
        }
    }

    static async getProductAppleAll(categories) {
        try{
            const executer = getDB()
            const [results] = await executer.query(`
                SELECT p.p_code, p.p_name, p.p_price, p.p_details, p.p_stock, ip.image_url
                FROM products p
                    JOIN map_images_products mip ON  mip.products_id = p.id
                    JOIN images_products ip ON mip.images_id = ip.id
                    JOIN map_categories mc ON p.id = mc.products_id 
                    JOIN categories c ON mc.categories_id = c.id
                WHERE c.name = ? AND p.deleted_at IS NULL
                `, [categories])
            return results
        }catch(error){
            throw error
        }
    }

    static async update(productId, data, conn) {
        try {
            const executer = conn || await getDB()
            const [results] = await executer.query('UPDATE products SET ? WHERE id = ?', [data, productId])
            return results
        } catch (error) {
            throw error
        }
    }

    static async updateStock(productId, stock, conn) {
        try {
            const executer = conn || getDB()
            const [results] = await executer.query('UPDATE products SET p_stock = ? WHERE id = ?', [stock, productId])
            return results
        } catch (error) {
            throw error
        }
    }
    static async updatePrice(data, productId, conn) {
        try {
            const executer = conn || getDB()
            const [results] = await executer.query('UPDATE products SET p_price = ? WHERE id = ?', [data, productId])
            return results
        } catch (error) {
            throw error
        }
    }

    static async delete(productId, conn) {
        try {
            const executer = conn || getDB()
            const [results] = await executer.query('DELETE FROM products WHERE id = ?', productId)
            return results
        } catch (error) {
            throw error
        }
    }

    static async softDelete(productId, conn) {
        try {
            const executer = conn || getDB()
            const [results] = await executer.query('UPDATE products SET deleted_at = Now() WHERE id = ?', productId)
            return results
        } catch (error) {
            throw error
        }
    }
    static async searchProduct(name, conn) {
        try {
            const executer = conn || getDB()
            const [resultes] = await executer.query(`SELECT * FROM products WHERE p_name LIKE ? AND deleted_at IS NULL `, [`%${name}%`])
            return resultes
        } catch (error) {
            throw error
        }
    }
}

module.exports = moduleProduct