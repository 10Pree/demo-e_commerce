const modelsBanners = require("../models/banners")
const path = require("path");
const fs = require('fs/promises')
const path_Banners = path.join(__dirname, '../../uploads/banners')


class controllerProductsBanners {
    static async create(req, res) {
        try {
            const { title, starts_at, ends_at } = req.body
            const newData = {}
            const imageFile = req.files
            if (!title || !starts_at || !ends_at || !imageFile) {
                return res.status(401).json({
                    message: "Incomplete information provided!!"
                })
            }
            const preparedImages = (Array.isArray(imageFile) ? imageFile : []).map(file => {
                const filename = Date.now() + '-' + Math.round(Math.random() * 1E9) + path.extname(file.originalname)
                const url = `/uploads/banners/${filename}`
                return {
                    filename,
                    buffer: file.buffer,
                    url
                }
            })
            if (Array.isArray(preparedImages) && preparedImages.length > 0) {
                for (const img of preparedImages) {
                    newData.image_url = img.url
                }
                await fs.writeFile(path.join(path_Banners, preparedImages[0].filename), preparedImages[0].buffer)

            }
            newData.title = title
            newData.starts_at = starts_at
            newData.ends_at = ends_at

            // await modelsBanners.create(newData)
            return res.status(201).json({
                message: "Create Banners Successful!!",
                data: newData
            })
        } catch (error) {
            console.log("Message Error:", error);
            return res.status(500).json({
                message: "Server Error",
            });
        }
    }
}

module.exports = controllerProductsBanners