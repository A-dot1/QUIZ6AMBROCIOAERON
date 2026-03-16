import axiosInstance from '../axiosInstance';
import {
  ORDER_CREATE_REQUEST,
  ORDER_CREATE_SUCCESS,
  ORDER_CREATE_FAIL,
  ORDER_HISTORY_REQUEST,
  ORDER_HISTORY_SUCCESS,
  ORDER_HISTORY_FAIL,
} from '../constants/orderConstants';

export const createOrder = (payload) => async (dispatch) => {
  try {
    dispatch({ type: ORDER_CREATE_REQUEST });
    const { data } = await axiosInstance.post('/api/v1/orders/create/', payload);
    dispatch({ type: ORDER_CREATE_SUCCESS, payload: data });
  } catch (error) {
    dispatch({
      type: ORDER_CREATE_FAIL,
      payload: error.response?.data?.detail || error.message,
    });
  }
};

export const fetchOrderHistory = () => async (dispatch) => {
  try {
    dispatch({ type: ORDER_HISTORY_REQUEST });
    const { data } = await axiosInstance.get('/api/v1/orders/history/');
    dispatch({ type: ORDER_HISTORY_SUCCESS, payload: data });
  } catch (error) {
    dispatch({
      type: ORDER_HISTORY_FAIL,
      payload: error.response?.data?.detail || error.message,
    });
  }
};
