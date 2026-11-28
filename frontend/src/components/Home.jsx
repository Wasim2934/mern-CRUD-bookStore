import React from 'react'
import { useState } from 'react';
import bookBaseUrl from '../utils/axiosInstance';
import { useEffect } from 'react';
import { MdDelete } from "react-icons/md";
import { FaPen } from "react-icons/fa";

// BookName > BookTitle > AuthorName > SellingPrice > PublishDate > Action

const formatPublishDate = (publishDate) => {
    if (!publishDate) return "";

    const dateString = String(publishDate);
    const isoDate = /^(\d{4,})-(\d{2})-(\d{2})/.exec(dateString);
    if (isoDate) return `${isoDate[1]}-${isoDate[2]}-${isoDate[3]}`;

    const date = new Date(dateString);
    if (Number.isNaN(date.getTime())) return dateString;

    const year = String(date.getFullYear()).padStart(4, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
};

const Home = () => {

const [bookForm, setBookForm] = useState({
    BookName: "",
    BookTitle: "",
    Author: "",
    SellingPrice: "",
    PublishDate: ""  
})

const [bookList, setBookList] = useState([])

const onChangeHandler = (e) => {
    const {name, value} = e.target;
    setBookForm({
        ...bookForm,
        [name]: value
    })
} 

const onSubmitHandler = async (e) => {
    e.preventDefault();
    try {

        const { BookName, BookTitle, Author, SellingPrice, PublishDate } = bookForm;

        if (!BookName || !BookTitle || !Author || !SellingPrice) {
            alert("All fields are required !!")
            return;
        }
        

        const response = await bookBaseUrl.post("/addbook", bookForm)
        if (response.data.success) {
            alert(response.data.message)
            await getBookLists()
        }
        setBookForm({
            BookName: "",
            BookTitle: "",
            Author: "",
            SellingPrice: "",
            PublishDate: "" 
        })

        console.log(response.data)
    } catch (error) {
        console.log("Error in onSUbmitHandler", error)
    }
}

const getBookLists = async () => {

    try { 
        const response = await bookBaseUrl.get("/getBooks")
        setBookList(response.data.bookList);
        console.log(response.data.bookList);
        
    } catch (error) {
        console.log(error);
        
    }
}



useEffect(() => {
    getBookLists()
}, [])


  return (
    <div className='w-full px-5 min-h-[calc(100vh - 60px)]'>



        {/* Form */}
        <div className='w-full grid grid-cols-5 gap-4 my-5'>
            <div className='w-full flex flex-col gap-2'>
                <label htmlFor="">Book Name</label>
                <input name="BookName" value={bookForm.BookName} onChange={onChangeHandler} type="text" placeholder='Bookname' className='w-full border-2 border-gray-300 rounded-sm outline-none text-sm px-2 h-8'/>
            </div>
            <div className='w-full flex flex-col gap-2'>
                <label htmlFor="">Book Title</label>
                <input name="BookTitle" value={bookForm.BookTitle} onChange={onChangeHandler} type="text" placeholder='Book Title' className='w-full border-2 border-gray-300 rounded-sm outline-none text-sm px-2 h-8'/>
            </div>
            <div className='w-full flex flex-col gap-2'>
                <label htmlFor="">Author Name</label>
                <input name="Author" value={bookForm.Author} onChange={onChangeHandler} type="text" placeholder='Author Name' className='w-full border-2 border-gray-300 rounded-sm outline-none text-sm px-2 h-8'/>
            </div>
            <div className='w-full flex flex-col gap-2'>
                <label htmlFor="">Selling Price</label>
                <input name="SellingPrice" value={bookForm.SellingPrice} onChange={onChangeHandler} type="number" placeholder='Selling Price' className='w-full border-2 border-gray-300 rounded-sm outline-none text-sm px-2 h-8'/>
            </div>
            <div className='w-full flex flex-col gap-2'>
                <label htmlFor="">Publish Date</label>
                <input name="PublishDate" value={bookForm.PublishDate} onChange={onChangeHandler} type="date" placeholder='Publish Date' className='w-full border-2 border-gray-300 rounded-sm outline-none text-sm px-2 h-8'/>
            </div>
        </div>


 

        {/* Submit */}
        <div className='w-full flex justify-end'>
            <button className='bg-gray-500 text-white px-5 py-1 rounded-sm text-[15px] font-medium hover:bg-amber-500 transition-all cursor-pointer' onClick={onSubmitHandler}>SUBMIT</button>
        </div>

        {/* Table */}
        <div className='w-full mt-10'>
            <div className='w-full'>
                <table className='w-full bg-white divide-y divide-gray-200'>
                    <thead className='bg-gray-50'>
                        <tr>
                            <th className='tracking-wider px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase'>Book Name</th>
                            <th className='tracking-wider px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase'>Book Title</th>
                            <th className='tracking-wider px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase'>Book Author</th>
                            <th className='tracking-wider px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase'>Selling Price</th>
                            <th className='tracking-wider px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase'>Publish Date</th>
                            <th className='tracking-wider px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase'>Action</th>
                        </tr>
                    </thead>

                    <tbody className='bg-white divide-y divide-gray-200'>

                        {bookList.map((book, index) => {
                            return (
                        <tr className='hover:bg-gray-200 transition-all' key={index}>
                            <td className='px-6 py-3 whitespace-nowrap'>{book.BookName}</td>
                            <td className='px-6 py-3 whitespace-nowrap'>{book.BookTitle}</td>
                            <td className='px-6 py-3 whitespace-nowrap'>{book.Author}</td>
                            <td className='px-6 py-3 whitespace-nowrap'>{book.SellingPrice}</td>
                            <td className='px-6 py-3 whitespace-nowrap'>{formatPublishDate(book.PublishDate)}</td>

                            <td className='px-6 py-3 whitespace-nowrap'>

                         <div className="w-20 flex justify-center gap-5">

                            <div className="h-8 w-8 flex justify-center items-center bg-red-100 text-red-600 rounded text-lg cursor-pointer"
                             onClick={() => handleDelete(book._id)}>
                              <span><MdDelete /></span>
                            </div>

                            <div className="h-8 w-8 flex justify-center items-center bg-green-100 text-green-600 rounded text-lg cursor-pointer"
                            // onClick={() => handleUpdate(book)}
                            >
                            <span><FaPen /></span>
                            </div>

                        </div>

                            </td>
                        </tr>
                            )
                        })}
                    </tbody>
                </table>
            </div>
        </div>

    </div>
  )
}

export default Home