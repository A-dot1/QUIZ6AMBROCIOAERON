import {
  APPLICATION_SUBMIT_REQUEST,
  APPLICATION_SUBMIT_SUCCESS,
  APPLICATION_SUBMIT_FAIL,
} from '../constants/applicationConstants';

export const applicationSubmitReducer = (state = {}, action) => {
  switch (action.type) {
    case APPLICATION_SUBMIT_REQUEST:
      return { loading: true };
    case APPLICATION_SUBMIT_SUCCESS:
      return { loading: false, success: true };
    case APPLICATION_SUBMIT_FAIL:
      return { loading: false, error: action.payload };
    default:
      return state;
  }
};
