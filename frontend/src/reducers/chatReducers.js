import { CHAT_SEND_REQUEST, CHAT_SEND_SUCCESS, CHAT_SEND_FAIL } from '../constants/chatConstants';

export const chatReducer = (state = {}, action) => {
  switch (action.type) {
    case CHAT_SEND_REQUEST:
      return { loading: true };
    case CHAT_SEND_SUCCESS:
      return { loading: false, reply: action.payload };
    case CHAT_SEND_FAIL:
      return { loading: false, error: action.payload };
    default:
      return state;
  }
};
