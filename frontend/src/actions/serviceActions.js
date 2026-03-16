import axiosInstance from '../axiosInstance';
import {
  SERVICE_LIST_REQUEST,
  SERVICE_LIST_SUCCESS,
  SERVICE_LIST_FAIL,
  SERVICE_DETAIL_REQUEST,
  SERVICE_DETAIL_SUCCESS,
  SERVICE_DETAIL_FAIL,
  SELLER_SERVICE_LIST_REQUEST,
  SELLER_SERVICE_LIST_SUCCESS,
  SELLER_SERVICE_LIST_FAIL,
  SERVICE_CREATE_REQUEST,
  SERVICE_CREATE_SUCCESS,
  SERVICE_CREATE_FAIL,
  SERVICE_UPDATE_REQUEST,
  SERVICE_UPDATE_SUCCESS,
  SERVICE_UPDATE_FAIL,
  SERVICE_DELETE_REQUEST,
  SERVICE_DELETE_SUCCESS,
  SERVICE_DELETE_FAIL,
} from '../constants/serviceConstants';

export const listServices = () => async (dispatch) => {
  try {
    dispatch({ type: SERVICE_LIST_REQUEST });
    const { data } = await axiosInstance.get('/api/v1/services/list/');
    dispatch({ type: SERVICE_LIST_SUCCESS, payload: data });
  } catch (error) {
    dispatch({
      type: SERVICE_LIST_FAIL,
      payload: error.response && error.response.data.detail ? error.response.data.detail : error.message,
    });
  }
};

export const getServiceDetail = (id) => async (dispatch) => {
  try {
    dispatch({ type: SERVICE_DETAIL_REQUEST });
    const { data } = await axiosInstance.get(`/api/v1/services/${id}/`);
    dispatch({ type: SERVICE_DETAIL_SUCCESS, payload: data });
  } catch (error) {
    dispatch({
      type: SERVICE_DETAIL_FAIL,
      payload: error.response && error.response.data.detail ? error.response.data.detail : error.message,
    });
  }
};

export const listSellerServices = () => async (dispatch) => {
  try {
    dispatch({ type: SELLER_SERVICE_LIST_REQUEST });
    const { data } = await axiosInstance.get('/api/v1/services/manage/');
    dispatch({ type: SELLER_SERVICE_LIST_SUCCESS, payload: data });
  } catch (error) {
    dispatch({
      type: SELLER_SERVICE_LIST_FAIL,
      payload: error.response?.data?.detail || error.message,
    });
  }
};

export const createService = (formData) => async (dispatch) => {
  try {
    dispatch({ type: SERVICE_CREATE_REQUEST });
    await axiosInstance.post('/api/v1/services/manage/', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    dispatch({ type: SERVICE_CREATE_SUCCESS });
    dispatch(listSellerServices());
  } catch (error) {
    dispatch({
      type: SERVICE_CREATE_FAIL,
      payload: error.response?.data?.detail || error.message,
    });
  }
};

export const updateService = (id, formData) => async (dispatch) => {
  try {
    dispatch({ type: SERVICE_UPDATE_REQUEST });
    await axiosInstance.put(`/api/v1/services/manage/${id}/`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    dispatch({ type: SERVICE_UPDATE_SUCCESS });
    dispatch(listSellerServices());
  } catch (error) {
    dispatch({
      type: SERVICE_UPDATE_FAIL,
      payload: error.response?.data?.detail || error.message,
    });
  }
};

export const deleteService = (id) => async (dispatch) => {
  try {
    dispatch({ type: SERVICE_DELETE_REQUEST });
    await axiosInstance.delete(`/api/v1/services/manage/${id}/`);
    dispatch({ type: SERVICE_DELETE_SUCCESS });
    dispatch(listSellerServices());
  } catch (error) {
    dispatch({
      type: SERVICE_DELETE_FAIL,
      payload: error.response?.data?.detail || error.message,
    });
  }
};
