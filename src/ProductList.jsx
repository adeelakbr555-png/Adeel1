// ProductList.jsx
import React, { useEffect, useState } from 'react';
import axios from "axios";
import { Link } from 'react-router-dom';
import "./App.css";

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [category, setCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [price, setPrice] = useState("all");

  useEffect(() => {
    const getAllProducts = async () => {
      try {
        const response = await axios.get("https://fakestoreapi.com/products");
        setProducts(response.data)
        setFilteredProducts(response.data)
      } catch (error) {
        console.log(error);
      }
    }

    getAllProducts()
  }, [])

  useEffect(() => {
    let result = [...products]

    if (category !== "all") {
      result = result.filter(product => product.category === category)
    }

    if (search !== "") {
      result = result.filter(product => product.title.toLowerCase().includes(search))
    }

    if (price === "1-50") {
      result = result.filter(product => product.price >= 1 && product.price <= 50)
    } else if (price === "50-100") {
      result = result.filter(product => product.price >= 51 && product.price <= 100)
    } else if (price === "100+") {
      result = result.filter(product => product.price >= 101)
    }

    setFilteredProducts(result)
  }, [category, search, price])

  return (
    <div className="container">
      {/* Filter Buttons */}
      <div className="filters mt-5 mb-5 d-flex justify-content-between">
        <div className="btn-container">
          <button className='btn btn-primary me-3' onClick={() => setCategory("all")}>All</button>
          <button className='btn btn-primary me-3' onClick={() => setCategory("men's clothing")}>Men's Clothing</button>
          <button className='btn btn-primary me-3' onClick={() => setCategory("women's clothing")}>Women's clothing</button>
          <button className='btn btn-primary me-3' onClick={() => setCategory("electronics")}>Electronics</button>
          <button className='btn btn-primary me-3' onClick={() => setCategory("jewelery")}>Jewelery</button>
        </div>

        <div className="search-bar">
          <input type="search" placeholder='Search here...' value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
      </div>

      {/* Price Filters */}
      <div className="btn-container mb-4">
        <button className='btn btn-primary me-3' onClick={() => setPrice("all")}>All</button>
        <button className='btn btn-primary me-3' onClick={() => setPrice("1-50")}>$1-$50</button>
        <button className='btn btn-primary me-3' onClick={() => setPrice("50-100")}>$50-$100</button>
        <button className='btn btn-primary me-3' onClick={() => setPrice("100+")}>$100+</button>
      </div>

      {/* Product Cards */}
      <h1 className="text-center mt-4 mb-4">Products</h1>
      <div className="row">
        {
          filteredProducts.map((product) => (
            <div className="col-lg-3 col-sm-6 col-12 product" key={product.id}>
              <Link to={`/product/${product.id}`} style={{ textDecoration: "none", color: "inherit" }}>
                <img src={product.image} alt={product.title} />
                <p>${product.price}</p>
                <h4>{product.title}</h4>
                <p>{product.category}</p>
              </Link>
            </div>
          ))
        }
      </div>
    </div>
  )
}

export default ProductList;
