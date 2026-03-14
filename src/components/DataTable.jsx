import React, { useState, useEffect } from 'react';
import { Search, ChevronUp, ChevronDown, Loader2, AlertCircle } from 'lucide-react';

const DataTable = () => {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  // Simple state variables
  const [searchText, setSearchText] = useState('');
  const [sortBy, setSortBy] = useState('title');
  const [sortAscending, setSortAscending] = useState(true);
  const [page, setPage] = useState(1);
  const limit = 5;

  // 1. Fetch data from DummyJSON API (Very Simple API)
  useEffect(() => {
    fetch('https://dummyjson.com/products?limit=100')
      .then(response => {
        if (!response.ok) {
          throw new Error('Failed to fetch data');
        }
        return response.json();
      })
      .then(data => {
        setProducts(data.products);
        setIsLoading(false);
      })
      .catch(error => {
        setErrorMessage(error.message);
        setIsLoading(false);
      });
  }, []);

  // 2. Filter data
  let filteredProducts = products.filter(product => {
    const searchLower = searchText.toLowerCase();
    const titleLower = product.title.toLowerCase();
    const categoryLower = product.category.toLowerCase();
    
    return titleLower.includes(searchLower) || categoryLower.includes(searchLower);
  });

  // 3. Sort data
  let sortedProducts = filteredProducts.sort((a, b) => {
    const valueA = a[sortBy];
    const valueB = b[sortBy];

    if (valueA < valueB) {
      return sortAscending ? -1 : 1;
    }
    if (valueA > valueB) {
      return sortAscending ? 1 : -1;
    }
    return 0;
  });

  // 4. Paginate data
  const totalPages = Math.ceil(sortedProducts.length / limit);
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  // Slice takes exactly what we need
  let displayProducts = sortedProducts.slice(startIndex, endIndex);

  // Sorting header click handler
  const handleHeaderClick = (columnName) => {
    if (sortBy === columnName) {
      setSortAscending(!sortAscending); // Toggle order
    } else {
      setSortBy(columnName); // Change column
      setSortAscending(true); // Default to ascending
    }
  };

  // Render loading state
  if (isLoading) {
    return (
      <div className="flex justify-center p-10">
        <Loader2 className="w-8 h-8 animate-spin text-blue-500" />
      </div>
    );
  }

  // Render error state
  if (errorMessage) {
    return (
      <div className="flex justify-center p-10 text-red-500">
        <AlertCircle className="w-6 h-6 mr-2" /> Error: {errorMessage}
      </div>
    );
  }

  // Render UI
  return (
    <div className="w-full">
      {/* Search Input Area */}
      <div className="p-4 border-b">
        <div className="relative max-w-sm">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search products by title or category..."
            value={searchText}
            onChange={(e) => {
              setSearchText(e.target.value);
              setPage(1); // Reset page when searching
            }}
            className="pl-10 pr-4 py-2 w-full border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Data Table */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead className="bg-gray-100 border-b">
            <tr>
              <th 
                className="px-6 py-4 text-left font-semibold text-gray-700 cursor-pointer hover:bg-gray-200"
                onClick={() => handleHeaderClick('title')}
              >
                <div className="flex items-center">
                  Title
                  {sortBy === 'title' && (sortAscending ? <ChevronUp className="w-4 h-4 ml-1" /> : <ChevronDown className="w-4 h-4 ml-1" />)}
                </div>
              </th>
              <th 
                className="px-6 py-4 text-left font-semibold text-gray-700 cursor-pointer hover:bg-gray-200"
                onClick={() => handleHeaderClick('category')}
              >
                <div className="flex items-center">
                  Category
                  {sortBy === 'category' && (sortAscending ? <ChevronUp className="w-4 h-4 ml-1" /> : <ChevronDown className="w-4 h-4 ml-1" />)}
                </div>
              </th>
              <th 
                className="px-6 py-4 text-left font-semibold text-gray-700 cursor-pointer hover:bg-gray-200"
                onClick={() => handleHeaderClick('price')}
              >
                <div className="flex items-center">
                  Price ($)
                  {sortBy === 'price' && (sortAscending ? <ChevronUp className="w-4 h-4 ml-1" /> : <ChevronDown className="w-4 h-4 ml-1" />)}
                </div>
              </th>
            </tr>
          </thead>
          <tbody>
            {displayProducts.map(product => (
              <tr key={product.id} className="border-b hover:bg-gray-50">
                <td className="px-6 py-4 text-gray-800">{product.title}</td>
                <td className="px-6 py-4 text-gray-600 capitalize">{product.category}</td>
                <td className="px-6 py-4 text-gray-600">${product.price}</td>
              </tr>
            ))}
            
            {/* Show if no results */}
            {displayProducts.length === 0 && (
              <tr>
                <td colSpan="3" className="px-6 py-10 text-center text-gray-500">
                  No products found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Simple Pagination */}
      <div className="p-4 flex items-center justify-between border-t border-gray-200">
        <div className="text-gray-600">
          Showing page {page} of {totalPages === 0 ? 1 : totalPages}
        </div>
        
        <div className="space-x-2">
          <button
            onClick={() => setPage(page - 1)}
            disabled={page === 1}
            className="px-4 py-2 bg-white border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Previous
          </button>
          
          <button
            onClick={() => setPage(page + 1)}
            disabled={page >= totalPages}
            className="px-4 py-2 bg-white border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default DataTable;
