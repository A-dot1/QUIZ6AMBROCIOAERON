import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchOrderHistory } from '../actions/orderActions';

const UserProfile = () => {
  const dispatch = useDispatch();
  const { userInfo } = useSelector((state) => state.userLogin);
  const { loading, error, orders } = useSelector((state) => state.orderHistory);

  useEffect(() => {
    dispatch(fetchOrderHistory());
  }, [dispatch]);

  return (
    <section className="page fade-in-up">
      <div className="page-head">
        <h2 className="page-title">User Profile</h2>
        <p className="page-subtitle">Your account details and purchase history.</p>
      </div>

      <div className="card-grid" style={{ marginBottom: '16px' }}>
        <article className="card"><strong>Username</strong><p>{userInfo?.username}</p></article>
        <article className="card"><strong>Email</strong><p>{userInfo?.email}</p></article>
        <article className="card"><strong>Role</strong><p>{userInfo?.role}</p></article>
      </div>

      <h3>Order History</h3>
      {loading && <p className="badge">Loading...</p>}
      {error && <p className="status-error">{error}</p>}
      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th>Service</th>
              <th>Price</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {(orders || []).map((order) => (
              <tr key={order.id}>
                <td>{order.service_detail?.service_name || order.service}</td>
                <td>${order.price_paid}</td>
                <td>{new Date(order.date_purchased).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default UserProfile;
