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

export const serviceListReducer = (state = { services: [] }, action) => {
  switch (action.type) {
    case SERVICE_LIST_REQUEST:
      return { loading: true, services: [] };
    case SERVICE_LIST_SUCCESS:
      return { loading: false, services: action.payload };
    case SERVICE_LIST_FAIL:
      return { loading: false, error: action.payload, services: [] };
    default:
      return state;
  }
};

export const serviceDetailReducer = (state = { service: {} }, action) => {
  switch (action.type) {
    case SERVICE_DETAIL_REQUEST:
      return { loading: true, ...state };
    case SERVICE_DETAIL_SUCCESS:
      return { loading: false, service: action.payload };
    case SERVICE_DETAIL_FAIL:
      return { loading: false, error: action.payload };
    default:
      return state;
  }
};

export const sellerServiceListReducer = (state = { services: [] }, action) => {
  switch (action.type) {
    case SELLER_SERVICE_LIST_REQUEST:
      return { loading: true, services: [] };
    case SELLER_SERVICE_LIST_SUCCESS:
      return { loading: false, services: action.payload };
    case SELLER_SERVICE_LIST_FAIL:
      return { loading: false, error: action.payload, services: [] };
    default:
      return state;
  }
};

export const serviceCreateReducer = (state = {}, action) => {
  switch (action.type) {
    case SERVICE_CREATE_REQUEST:
      return { loading: true };
    case SERVICE_CREATE_SUCCESS:
      return { loading: false, success: true };
    case SERVICE_CREATE_FAIL:
      return { loading: false, error: action.payload };
    default:
      return state;
  }
};

export const serviceUpdateReducer = (state = {}, action) => {
  switch (action.type) {
    case SERVICE_UPDATE_REQUEST:
      return { loading: true };
    case SERVICE_UPDATE_SUCCESS:
      return { loading: false, success: true };
    case SERVICE_UPDATE_FAIL:
      return { loading: false, error: action.payload };
    default:
      return state;
  }
};

export const serviceDeleteReducer = (state = {}, action) => {
  switch (action.type) {
    case SERVICE_DELETE_REQUEST:
      return { loading: true };
    case SERVICE_DELETE_SUCCESS:
      return { loading: false, success: true };
    case SERVICE_DELETE_FAIL:
      return { loading: false, error: action.payload };
    default:
      return state;
  }
};
