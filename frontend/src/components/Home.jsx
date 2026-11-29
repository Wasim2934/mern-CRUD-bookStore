import React from "react";
import { useState } from "react";
import bookBaseUrl from "../utils/axiosInstance";
import { useEffect } from "react";
import { MdDelete } from "react-icons/md";
import { FaPen } from "react-icons/fa";
import toast, { Toaster } from "react-hot-toast";
import Navbar from "./Navbar";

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
    PublishDate: "",
  });

  const [bookList, setBookList] = useState([]);
  const [isUpdating, setIsUpdating] = useState(false);

  const onChangeHandler = (e) => {
    const { name, value } = e.target;
    setBookForm({
      ...bookForm,
      [name]: value,
    });
  };

  const onSubmitHandler = async (e) => {
    e.preventDefault();

    if (isUpdating) {
      try {
        const response = await bookBaseUrl.put("/updatebook", bookForm);
        if (response.data.success) {
          toast.success(response.data.message);
          await getBookLists();
        }

        setBookForm({
          BookName: "",
          BookTitle: "",
          Author: "",
          SellingPrice: "",
          PublishDate: "",
        });
      } catch (error) {
        console.log("Error in onSUbmitHandler", error);
      }
    } else {
      try {
        const { BookName, BookTitle, Author, SellingPrice } = bookForm;

        if (!BookName || !BookTitle || !Author || !SellingPrice) {
          toast.error("All fields are required !!");

          return;
        }

        const response = await bookBaseUrl.post("/addbook", bookForm);
        if (response.data.success) {
          toast.success(response.data.message);
          await getBookLists();
        }
        setBookForm({
          BookName: "",
          BookTitle: "",
          Author: "",
          SellingPrice: "",
          PublishDate: "",
        });

      } catch (error) {
        console.log("Error in onSUbmitHandler", error);
      }
    }
  };

  const getBookLists = async () => {
    try {
      const response = await bookBaseUrl.get("/getBooks");
      setBookList(response.data.bookList);
    } catch (error) {
      console.log(error);
    }
  };

  const handleDelete = async (id) => {
    try {
      const response = await bookBaseUrl.delete("/deletebook", {
        data: { id },
      });

      if (response.data.success) {
        toast.success(response.data.message);
        getBookLists();
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleUpdate = async (book) => {
    try {
      setBookForm({
        BookName: book?.BookName,
        BookTitle: book?.BookTitle,
        Author: book?.Author,
        SellingPrice: book?.SellingPrice,
        PublishDate: book?.PublishDate,
        id: book?._id,
      });
      setIsUpdating(true);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getBookLists();
  }, []);

  return (
    <>
      <Navbar />
      <div className="min-h-[calc(100vh-60px)] w-full px-4 py-5 sm:px-6 lg:px-8">
        <Toaster />

        {/* Form */}
        <div className="my-5 grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          <div className="w-full flex flex-col gap-2">
            <label htmlFor="book-name" className="text-sm font-medium text-gray-700">Book Name</label>
            <input
              id="book-name"
              name="BookName"
              value={bookForm.BookName}
              onChange={onChangeHandler}
              type="text"
              placeholder="Bookname"
              className="h-10 w-full min-w-0 rounded-md border border-gray-300 bg-white px-3 text-sm text-gray-900 outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-200"
            />
          </div>
          <div className="w-full flex flex-col gap-2">
            <label htmlFor="book-title" className="text-sm font-medium text-gray-700">Book Title</label>
            <input
              id="book-title"
              name="BookTitle"
              value={bookForm.BookTitle}
              onChange={onChangeHandler}
              type="text"
              placeholder="Book Title"
              className="h-10 w-full min-w-0 rounded-md border border-gray-300 bg-white px-3 text-sm text-gray-900 outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-200"
            />
          </div>
          <div className="w-full flex flex-col gap-2">
            <label htmlFor="author-name" className="text-sm font-medium text-gray-700">Author Name</label>
            <input
              id="author-name"
              name="Author"
              value={bookForm.Author}
              onChange={onChangeHandler}
              type="text"
              placeholder="Author Name"
              className="h-10 w-full min-w-0 rounded-md border border-gray-300 bg-white px-3 text-sm text-gray-900 outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-200"
            />
          </div>
          <div className="w-full flex flex-col gap-2">
            <label htmlFor="selling-price" className="text-sm font-medium text-gray-700">Selling Price</label>
            <input
              id="selling-price"
              name="SellingPrice"
              value={bookForm.SellingPrice}
              onChange={onChangeHandler}
              type="number"
              placeholder="Selling Price"
              className="h-10 w-full min-w-0 rounded-md border border-gray-300 bg-white px-3 text-sm text-gray-900 outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-200"
            />
          </div>
          <div className="w-full flex flex-col gap-2">
            <label htmlFor="publish-date" className="text-sm font-medium text-gray-700">Publish Date</label>
            <input
              id="publish-date"
              name="PublishDate"
              value={bookForm.PublishDate}
              onChange={onChangeHandler}
              type="date"
              placeholder="Publish Date"
              className="h-10 w-full min-w-0 rounded-md border border-gray-300 bg-white px-3 text-sm text-gray-900 outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-200"
            />
          </div>
        </div>

        {/* Submit */}
        <div className="flex w-full justify-stretch sm:justify-end">
          <button
            className="w-full cursor-pointer rounded-md bg-amber-500 px-5 py-2 text-sm font-semibold text-white transition-colors duration-200 hover:bg-amber-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 active:bg-amber-700 sm:w-auto"
            onClick={onSubmitHandler}
          >
            SUBMIT
          </button>
        </div>

        {/* Table */}
        <div className="mt-8 w-full overflow-x-auto rounded-lg border border-gray-200">
          <div className="w-full">
            <table className="w-full min-w-190 divide-y divide-gray-200 bg-white">
              <thead className="bg-gray-50">
                <tr>
                  <th className="tracking-wider px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Book Name
                  </th>
                  <th className="tracking-wider px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Book Title
                  </th>
                  <th className="tracking-wider px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Book Author
                  </th>
                  <th className="tracking-wider px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Selling Price
                  </th>
                  <th className="tracking-wider px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Publish Date
                  </th>
                  <th className="tracking-wider px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Action
                  </th>
                </tr>
              </thead>

              <tbody className="bg-white divide-y divide-gray-200">
                {bookList.map((book, index) => {
                  return (
                    <tr
                      className="transition-colors hover:bg-gray-50"
                      key={index}
                    >
                      <td className="px-6 py-3 whitespace-nowrap">
                        {book.BookName}
                      </td>
                      <td className="px-6 py-3 whitespace-nowrap">
                        {book.BookTitle}
                      </td>
                      <td className="px-6 py-3 whitespace-nowrap">
                        {book.Author}
                      </td>
                      <td className="px-6 py-3 whitespace-nowrap">
                        {book.SellingPrice}
                      </td>
                      <td className="px-6 py-3 whitespace-nowrap">
                        {formatPublishDate(book.PublishDate)}
                      </td>

                      <td className="px-6 py-3 whitespace-nowrap">
                        <div className="flex w-20 justify-center gap-3">
                          <button
                            type="button"
                            aria-label={`Delete ${book.BookName}`}
                            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded bg-red-100 text-lg text-red-600 transition-colors hover:bg-red-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
                            onClick={() => handleDelete(book._id)}
                          >
                            <MdDelete />
                          </button>

                          <button
                            type="button"
                            aria-label={`Edit ${book.BookName}`}
                            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded bg-green-100 text-lg text-green-600 transition-colors hover:bg-green-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-400"
                            onClick={() => handleUpdate(book)}
                          >
                            <FaPen />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
