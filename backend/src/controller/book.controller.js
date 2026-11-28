import Book from "../models/book.model.js"

const addBookController = async (req, res) => {
    const { BookName, BookTitle, Author, SellingPrice, PublishDate } = req.body

    try {
        
        if (!BookName || !BookTitle || !Author || !SellingPrice) {
            return res.status(400).json({ message: "All fields are required" })
        }

        const newBook = await Book.create({
            BookName,
            BookTitle, 
            Author,
            SellingPrice,
            PublishDate 
        }) 

        await newBook.save()
        res.status(201).json({
            success: true,
            message: "Book added successfully.",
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

const getBooksController = async (req, res) => {
    
    try {
        const bookList = await Book.find() 

        return res.status(200).json({
            success: true,
            message: "Book list fetched successfully.",
            totalCount: bookList.length,
            bookList
        })

    } catch (error) {
        res.status(400).json({
            success: false,
            message: "Error in getBooksController",
            error: error.message
        })
    }


}

const deleteBookController = async (req, res) => {
    const { id } = req.body
  
    if (!id) {
        return res.status(400).json({
            success: false,
            message: "A book ID is required."
        })
    }
    
    try {
        const deletedBook = await Book.findByIdAndDelete(id)

        if (!deletedBook) {
            return res.status(404).json({
                success: false,
                message: "Book not found."
            })
        }

        return res.status(200).json({
            success: true,
            message: "Book deleted successfully.",
            deletedBook
        })

    } catch (error) {
        console.log("Error in deleteBookController", error)
        
        return res.status(500).json({
            success: false,
            message: "Error in deleteBookController",
            error: error.message
        })
    } 
}

const updateBookController = async (req, res) => {
    const {id, BookName, BookTitle, Author, SellingPrice, PublishDate} = req.body

    if (!id) {
        return res.status(400).json({
            success: false,
            message: "A book ID is required."
        })
    }

    try {
        
        const updateBook = await Book.findByIdAndUpdate(id, 
        { 
            BookName,
            BookTitle,
            Author,
            SellingPrice,
            PublishDate
        },
        {
            returnDocument: "after",
            runValidators: true
        }
    )

     if (!updateBook) {
            return res.status(404).json({
                success: false,
                message: "Book not found."
            })
        }

        return res.status(200).json({
            success: true,
            message: "Book updated successfully.",
            updateBook
        })

    } catch (error) {
        console.log("Error in updateBookController", error)

        return res.status(500).json({
            success: false,
            message: "Error in updateBookController",
            error: error.message
        })
    }

}

export {addBookController, getBooksController, deleteBookController, updateBookController}