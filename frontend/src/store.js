import { configureStore } from '@reduxjs/toolkit';
import { userLoginReducer, userRegisterReducer } from './reducers/userReducers';
import {
  serviceListReducer,
  serviceDetailReducer,
  sellerServiceListReducer,
  serviceCreateReducer,
  serviceUpdateReducer,
  serviceDeleteReducer,
} from './reducers/serviceReducers';
import { applicationSubmitReducer } from './reducers/applicationReducers';
import { orderCreateReducer, orderHistoryReducer } from './reducers/orderReducers';
import { chatReducer } from './reducers/chatReducers';
import {
  userListReducer,
  userDeleteReducer,
  applicationListReducer,
  applicationApproveReducer,
  applicationDeclineReducer,
} from './reducers/adminReducers';

const userInfoFromStorage = localStorage.getItem('userInfo')
  ? JSON.parse(localStorage.getItem('userInfo'))
  : null;

const preloadedState = {
  userLogin: { userInfo: userInfoFromStorage },
};

const store = configureStore({
  reducer: {
    userLogin: userLoginReducer,
    userRegister: userRegisterReducer,
    serviceList: serviceListReducer,
    serviceDetail: serviceDetailReducer,
    sellerServiceList: sellerServiceListReducer,
    serviceCreate: serviceCreateReducer,
    serviceUpdate: serviceUpdateReducer,
    serviceDelete: serviceDeleteReducer,
    applicationSubmit: applicationSubmitReducer,
    orderCreate: orderCreateReducer,
    orderHistory: orderHistoryReducer,
    chat: chatReducer,
    userList: userListReducer,
    userDelete: userDeleteReducer,
    applicationList: applicationListReducer,
    applicationApprove: applicationApproveReducer,
    applicationDecline: applicationDeclineReducer,
  },
  preloadedState,
});

export default store;
