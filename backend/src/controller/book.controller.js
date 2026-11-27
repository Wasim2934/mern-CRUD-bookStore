import Book from "../models/book.model.js"

const addBookController = async (req, res) => {
    const { BookName, BookTitle, Author, SellingPrice, PublishDate } = req.body

    try {
        
        if (!BookName || !BookTitle || !Author || !SellingPrice) {
            return res.status(400).json({ message: "All fields are required" })
        }

        const newBook = await new Book({
            BookName,
            BookTitle, 
            Author,
            SellingPrice,
            PublishDate 
        }) 

        await newBook.save()
        res.status(201).json({
            success: true,
            message: "Book added successfully",
            newBook
        })
 
    } catch (error) {
        console.log("Error in addBookController", error)
        res.status(500).json({
            success: false,
            message: "Error in addBookController",
            error: error.message
        })
    }
}

export {addBookController}