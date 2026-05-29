

import React, { useEffect, useState } from 'react'
import { Link } from "react-router";

function HomePage() {
  const [productsData, setProductsData] = useState([])
// https://fakestoreapi.com/products
  const fetchProducts = async () => {
    const response = await fetch("https://fakestoreapi.com/products");
    const data = await response.json()
    setProductsData(data)
  }

  useEffect(() => {
    fetchProducts()
  }, [])

  return (
    <div className="bg-white pt-20"> 
      {/* 👆 pt-20 adds padding-top so content starts below navbar */}
      <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-24 lg:max-w-7xl lg:px-8">
        <h2 className="text-2xl font-bold tracking-tight text-gray-900">
          Customers also purchased
        </h2>

        <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8">
          {productsData.map((product) => (
            <Link key={product.id} to="/login">
              <div className="group relative">
                <img
                  alt={product.title}
                  src={product.image}
                  className="aspect-square w-full rounded-md bg-gray-200 object-contain group-hover:opacity-75 lg:aspect-auto lg:h-80"
                />
                <div className="mt-4 flex justify-between">
                  <div>
                    <h3 className="text-sm text-gray-700">
                      <span aria-hidden="true" className="absolute inset-0" />
                      {product.title}
                    </h3>
                  </div>
                  <p className="text-sm font-medium text-gray-900">
                    ${product.price}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export default HomePage;
