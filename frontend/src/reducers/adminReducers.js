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

export const userListReducer = (state = { users: [] }, action) => {
  switch (action.type) {
    case USER_LIST_REQUEST:
      return { loading: true, users: [] };
    case USER_LIST_SUCCESS:
      return { loading: false, users: action.payload };
    case USER_LIST_FAIL:
      return { loading: false, error: action.payload, users: [] };
    default:
      return state;
  }
};

export const userDeleteReducer = (state = {}, action) => {
  switch (action.type) {
    case USER_DELETE_REQUEST:
      return { loading: true };
    case USER_DELETE_SUCCESS:
      return { loading: false, success: true };
    case USER_DELETE_FAIL:
      return { loading: false, error: action.payload };
    default:
      return state;
  }
};

export const applicationListReducer = (state = { applications: [] }, action) => {
  switch (action.type) {
    case APPLICATION_LIST_REQUEST:
      return { loading: true, applications: [] };
    case APPLICATION_LIST_SUCCESS:
      return { loading: false, applications: action.payload };
    case APPLICATION_LIST_FAIL:
      return { loading: false, error: action.payload, applications: [] };
    default:
      return state;
  }
};

export const applicationApproveReducer = (state = {}, action) => {
  switch (action.type) {
    case APPLICATION_APPROVE_REQUEST:
      return { loading: true };
    case APPLICATION_APPROVE_SUCCESS:
      return { loading: false, success: true };
    case APPLICATION_APPROVE_FAIL:
      return { loading: false, error: action.payload };
    default:
      return state;
  }
};

export const applicationDeclineReducer = (state = {}, action) => {
  switch (action.type) {
    case APPLICATION_DECLINE_REQUEST:
      return { loading: true };
    case APPLICATION_DECLINE_SUCCESS:
      return { loading: false, success: true };
    case APPLICATION_DECLINE_FAIL:
      return { loading: false, error: action.payload };
    default:
      return state;
  }
};
