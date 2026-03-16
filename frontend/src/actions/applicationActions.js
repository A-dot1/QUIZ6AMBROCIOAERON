import axiosInstance from '../axiosInstance';
import {
  APPLICATION_SUBMIT_REQUEST,
  APPLICATION_SUBMIT_SUCCESS,
  APPLICATION_SUBMIT_FAIL,
} from '../constants/applicationConstants';

export const submitApplication = () => async (dispatch) => {
  try {
    dispatch({ type: APPLICATION_SUBMIT_REQUEST });
    await axiosInstance.post('/api/v1/applications/apply/');
    dispatch({ type: APPLICATION_SUBMIT_SUCCESS });
  } catch (error) {
    dispatch({
      type: APPLICATION_SUBMIT_FAIL,
      payload: error.response && error.response.data.detail ? error.response.data.detail : error.message,
    });
  }
};
