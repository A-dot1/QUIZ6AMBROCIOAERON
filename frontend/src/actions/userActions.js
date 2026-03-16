import axiosInstance from '../axiosInstance';
import {
  USER_LOGIN_REQUEST,
  USER_LOGIN_SUCCESS,
  USER_LOGIN_FAIL,
  USER_LOGOUT,
  USER_REGISTER_REQUEST,
  USER_REGISTER_SUCCESS,
  USER_REGISTER_FAIL,
} from '../constants/userConstants';

const parseApiError = (error) => {
  const data = error.response?.data;
  if (!data) {
    return error.message;
  }

  if (typeof data === 'string') {
    return data;
  }

  if (data.detail) {
    return data.detail;
  }

  // Flatten DRF field errors like {"email": ["..."]}
  const fieldErrors = Object.entries(data)
    .map(([field, messages]) => {
      if (Array.isArray(messages)) {
        return `${field}: ${messages.join(', ')}`;
      }
      return `${field}: ${messages}`;
    })
    .join(' | ');

  return fieldErrors || error.message;
};

export const login = (email, password) => async (dispatch) => {
  try {
    dispatch({ type: USER_LOGIN_REQUEST });
    const { data } = await axiosInstance.post('/api/v1/users/login/', { email, password });
    const normalized = {
      token: data.access,
      refreshToken: data.refresh,
      id: data.id,
      username: data.username,
      email: data.email,
      role: data.role,
      merchant_id: data.merchant_id,
    };
    dispatch({ type: USER_LOGIN_SUCCESS, payload: normalized });
    localStorage.setItem('userInfo', JSON.stringify(normalized));
  } catch (error) {
    dispatch({
      type: USER_LOGIN_FAIL,
      payload: parseApiError(error),
    });
  }
};

export const logout = () => async (dispatch, getState) => {
  const stateRefresh = getState()?.userLogin?.userInfo?.refreshToken;
  const storageRefresh = JSON.parse(localStorage.getItem('userInfo') || 'null')?.refreshToken;
  const refresh = stateRefresh || storageRefresh;

  if (refresh) {
    try {
      await axiosInstance.post('/api/v1/users/logout/', { refresh });
    } catch (error) {
      // Continue clearing local session even if server-side blacklist fails.
    }
  }

  localStorage.removeItem('userInfo');
  dispatch({ type: USER_LOGOUT });
};

export const register = (userData) => async (dispatch) => {
  try {
    dispatch({ type: USER_REGISTER_REQUEST });
    const { data } = await axiosInstance.post('/api/v1/users/register/', userData);
    dispatch({ type: USER_REGISTER_SUCCESS, payload: data });
  } catch (error) {
    dispatch({
      type: USER_REGISTER_FAIL,
      payload: parseApiError(error),
    });
  }
};
