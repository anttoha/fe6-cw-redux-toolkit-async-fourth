import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { selectFilteredProducts, selectIds, selectLoading, selectSearch } from '../redux/selectors';

const ProductList = () => {
    const dispatch = useDispatch();
    const products = useSelector(selectFilteredProducts);
    const loading = useSelector(selectLoading);
    const search = useSelector(selectSearch);
    const cartIds = useSelector(selectIds);

    if (loading) return <p>Завантаження...</p>

  return (
    <div className='flex-1'>ProductList</div>
  )
}

export default ProductList