import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { sendChatMessage } from '../actions/chatActions';

const Chatbot = () => {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [history, setHistory] = useState([]);
  const dispatch = useDispatch();
  const { userInfo } = useSelector((state) => state.userLogin);

  const sendMessage = async () => {
    if (!message.trim()) return;
    const userMsg = message.trim();
    setHistory((prev) => [...prev, { role: 'user', text: userMsg }]);
    setMessage('');
    try {
      const reply = await dispatch(sendChatMessage(userMsg));
      setHistory((prev) => [...prev, { role: 'ai', text: reply }]);
    } catch {
      setHistory((prev) => [...prev, { role: 'ai', text: 'Unable to get a response right now.' }]);
    }
  };

  if (!userInfo) return null;

  return (
    <div className="chatbot-shell">
      <button className="btn btn-primary" onClick={() => setOpen(!open)}>{open ? 'Close Chat' : 'Open Chat'}</button>
      {open && (
        <div className="chatbot-panel fade-in-up">
          <div className="chatbot-head">
            <strong>Service Assistant</strong>
            <span className="badge">AI</span>
          </div>
          <div className="chatbot-history">
            {history.map((item, index) => (
              <div key={index} className={item.role === 'user' ? 'chat-bubble chat-user' : 'chat-bubble chat-ai'}>
                <strong>{item.role === 'user' ? 'You' : 'AI'}:</strong> {item.text}
              </div>
            ))}
          </div>
          <div className="chatbot-input-row">
            <input
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="field"
              placeholder="Ask about platform services"
            />
            <button className="btn" onClick={sendMessage}>Send</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Chatbot;
