import React, { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { fetchProducts } from './redux/productsSlice';
import ProductList from './components/ProductList';
import Cart from './components/Cart';

const App = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch])

  return (
    <div className='min-h-screen bg-gray-100 p-6'>
      <h1 className="text-2xl font-bold mb-6">Міні-Магазин</h1>
      <div className="flex gap-6">
        <ProductList />
        <Cart />
      </div>
    </div>
  )
}

export default App