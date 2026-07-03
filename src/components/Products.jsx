import React, { useEffect, useState } from 'react'
import axios from "axios"

const Products = () => {

    const [productDetails, setproductDetails] = useState([])
    const [loading, setloading] = useState(true)

    let getData = async ()=>{
       try{
         const data = await fetch("https://fakestoreapi.com/products")
        const productData = await data.json()
        console.log(productData);
        setproductDetails(productData)

       }
       catch(error){
        console.log("Api not working")
       }
       finally{
        setloading(false)
       }
    }

    useEffect(() => {
        getData()
    }, [])

    if(loading){
        return <div className='flex justify-center items-center h-screen'>
            <p className='text-gray-400 text-xl'>Loading......</p>
        </div>
    }


    getData()
  return (

    <div className='max-w-7xl mx-auto px-5 py-10'>
        <h1 className='text-4xl font-bold text-center mb-10'>
            Fake Store Products
        </h1>

        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6'>
            {productDetails.map((product) => (
                <div
                key = {product.id}
                className='bg-gray-700 rounded-xl shadow-md hover:shadow-xl transition duration-300 p-5 flex flex-col'
                >

                <img
                    src={product.image}
                    alt={product.title}
                    className='h-48 object-contain mb-5'
                />

                <h2 className='font-semibold text-lg line-clamp-2'>
                    {product.title}
                </h2>

                <p className='text-gray-500 capitalize mt-2'>
                    {product.category}
                </p>

                <p className='text-2xl font-bold text-green-300 mt-3'>
                    ${product.price}
                </p>

                <button className='mt-auto bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition'>
                    view product
                </button>

                </div>
            ))}
        </div>
    </div>




    
  )
}

export default Products