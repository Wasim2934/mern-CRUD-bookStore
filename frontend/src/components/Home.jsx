import React from 'react'

// BookName > BookTitle > AuthorName > SellingPrice > PublishDate > Action

const Home = () => {
  return (
    <div className='w-full px-5 min-h-[calc(100vh - 60px)]'>

        {/* Form */}
        <div className='w-full grid grid-cols-5 gap-4 my-5'>
            <div className='w-full flex flex-col gap-2'>
                <label htmlFor="">Book Name</label>
                <input type="text" placeholder='Bookname' className='w-full border-2 border-gray-300 rounded-sm outline-none text-sm px-2 h-8'/>
            </div>
            <div className='w-full flex flex-col gap-2'>
                <label htmlFor="">Book Title</label>
                <input type="text" placeholder='Book Title' className='w-full border-2 border-gray-300 rounded-sm outline-none text-sm px-2 h-8'/>
            </div>
            <div className='w-full flex flex-col gap-2'>
                <label htmlFor="">Author Name</label>
                <input type="text" placeholder='Author Name' className='w-full border-2 border-gray-300 rounded-sm outline-none text-sm px-2 h-8'/>
            </div>
            <div className='w-full flex flex-col gap-2'>
                <label htmlFor="">Selling Price</label>
                <input type="number" placeholder='Selling Price' className='w-full border-2 border-gray-300 rounded-sm outline-none text-sm px-2 h-8'/>
            </div>
            <div className='w-full flex flex-col gap-2'>
                <label htmlFor="">Publish Date</label>
                <input type="date" placeholder='Publish Date' className='w-full border-2 border-gray-300 rounded-sm outline-none text-sm px-2 h-8'/>
            </div>
        </div>

        {/* Submit */}
        <div className='w-full flex justify-end'>
            <button className='bg-gray-500 text-white px-5 py-1 rounded-sm text-[15px] font-medium hover:bg-amber-500 transition-all cursor-pointer'>SUBMIT</button>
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
                        <tr className='hover:bg-gray-200 transition-all'>
                            <td className='px-6 py-3 whitespace-nowrap'>Name</td>
                            <td className='px-6 py-3 whitespace-nowrap'>Name</td>
                            <td className='px-6 py-3 whitespace-nowrap'>Name</td>
                            <td className='px-6 py-3 whitespace-nowrap'>Name</td>
                            <td className='px-6 py-3 whitespace-nowrap'>Name</td>
                            <td className='px-6 py-3 whitespace-nowrap'>Name</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>

    </div>
  )
}

export default Home