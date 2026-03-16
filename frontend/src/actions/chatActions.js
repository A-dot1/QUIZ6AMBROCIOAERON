import axiosInstance from '../axiosInstance';
import { CHAT_SEND_REQUEST, CHAT_SEND_SUCCESS, CHAT_SEND_FAIL } from '../constants/chatConstants';

export const sendChatMessage = (message) => async (dispatch) => {
  try {
    dispatch({ type: CHAT_SEND_REQUEST });
    const { data } = await axiosInstance.post('/api/v1/chat/ask/', { message });
    dispatch({ type: CHAT_SEND_SUCCESS, payload: data.reply });
    return data.reply;
  } catch (error) {
    const msg = error.response?.data?.detail || error.message;
    dispatch({ type: CHAT_SEND_FAIL, payload: msg });
    throw new Error(msg);
  }
};
