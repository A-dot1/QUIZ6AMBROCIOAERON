import axiosInstance from '../axiosInstance';
import {
  USER_LIST_REQUEST,
  USER_LIST_SUCCESS,
  USER_LIST_FAIL,
  USER_DELETE_REQUEST,
  USER_DELETE_SUCCESS,
  USER_DELETE_FAIL,
  APPLICATION_LIST_REQUEST,
  APPLICATION_LIST_SUCCESS,
  APPLICATION_LIST_FAIL,
  APPLICATION_APPROVE_REQUEST,
  APPLICATION_APPROVE_SUCCESS,
  APPLICATION_APPROVE_FAIL,
  APPLICATION_DECLINE_REQUEST,
  APPLICATION_DECLINE_SUCCESS,
  APPLICATION_DECLINE_FAIL,
} from '../constants/adminConstants';

export const listAllUsers = () => async (dispatch) => {
  try {
    dispatch({ type: USER_LIST_REQUEST });
    const { data } = await axiosInstance.get('/api/v1/users/admin/users/');
    dispatch({ type: USER_LIST_SUCCESS, payload: data });
  } catch (error) {
    dispatch({ type: USER_LIST_FAIL, payload: error.response?.data?.detail || error.message });
  }
};

export const deleteUser = (id) => async (dispatch) => {
  try {
    dispatch({ type: USER_DELETE_REQUEST });
    await axiosInstance.delete(`/api/v1/users/admin/users/${id}/`);
    dispatch({ type: USER_DELETE_SUCCESS });
    dispatch(listAllUsers());
  } catch (error) {
    dispatch({ type: USER_DELETE_FAIL, payload: error.response?.data?.detail || error.message });
  }
};

export const listApplications = () => async (dispatch) => {
  try {
    dispatch({ type: APPLICATION_LIST_REQUEST });
    const { data } = await axiosInstance.get('/api/v1/applications/list/');
    dispatch({ type: APPLICATION_LIST_SUCCESS, payload: data });
  } catch (error) {
    dispatch({ type: APPLICATION_LIST_FAIL, payload: error.response?.data?.detail || error.message });
  }
};

export const approveApplication = (id) => async (dispatch) => {
  try {
    dispatch({ type: APPLICATION_APPROVE_REQUEST });
    await axiosInstance.post(`/api/v1/applications/${id}/approve/`);
    dispatch({ type: APPLICATION_APPROVE_SUCCESS });
    dispatch(listApplications());
  } catch (error) {
    dispatch({ type: APPLICATION_APPROVE_FAIL, payload: error.response?.data?.detail || error.message });
  }
};

export const declineApplication = (id, decline_reason) => async (dispatch) => {
  try {
    dispatch({ type: APPLICATION_DECLINE_REQUEST });
    await axiosInstance.post(`/api/v1/applications/${id}/decline/`, { decline_reason });
    dispatch({ type: APPLICATION_DECLINE_SUCCESS });
    dispatch(listApplications());
  } catch (error) {
    dispatch({ type: APPLICATION_DECLINE_FAIL, payload: error.response?.data?.detail || error.message });
  }
};
