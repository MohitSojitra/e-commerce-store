import * as actionTypes from '../constants/productConstants'
import axios from 'axios'
import {Api} from '../../utils/Api'

// Add 'keyword' as a parameter (defaulting to an empty string)
export const getProducts = (keyword = '') => async dispatch => {
  try {
    dispatch({ type: actionTypes.GET_PRODUCTS_REQUEST })

    const path = keyword ? `/api/products?search=${keyword}` : '/api/products'
    
    const { data } = await Api.getRequest(path)

    // FIX: Check if data is already an object. 
    // If it's a string, we parse it. If it's an object, we use it directly.
    const finalData = typeof data === 'string' ? JSON.parse(data) : data;

    dispatch({
      type: actionTypes.GET_PRODUCTS_SUCCESS,
      payload: finalData,
    })
  } catch (error) {
    dispatch({
      type: actionTypes.GET_PRODUCTS_FAIL,
      payload:
        error.response && error.response.data.message
          ? error.response.data.message
          : error.message,
    })
  }
}

export const getProductDetails = id => async dispatch => {
  try {
    dispatch({type: actionTypes.GET_PRODUCT_DETAILS_REQUEST})

    const {data} = await Api.getRequest(`/api/products/${id}`)
    const p = JSON.parse(data)
    dispatch({
      type: actionTypes.GET_PRODUCT_DETAILS_SUCCESS,
      payload: {
        ...p,
      },
    })
  } catch (error) {
    dispatch({
      type: actionTypes.GET_PRODUCT_DETAILS_FAIL,
      payload:
        error.response && error.response.data.message
          ? error.response.data.message
          : error.message,
    })
  }
}

export const removeProductDetails = () => dispatch => {
  dispatch({type: actionTypes.GET_PRODUCT_DETAILS_RESET})
}
