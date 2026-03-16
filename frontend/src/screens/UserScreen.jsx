import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  listAllUsers,
  deleteUser,
  listApplications,
  approveApplication,
  declineApplication,
} from '../actions/adminActions';
import DeclineModal from '../components/DeclineModal';

const UserScreen = () => {
  const dispatch = useDispatch();
  const [tab, setTab] = useState('users');
  const [declineModalOpen, setDeclineModalOpen] = useState(false);
  const [selectedAppId, setSelectedAppId] = useState(null);

  const { users, loading: userLoading, error: userError } = useSelector((state) => state.userList);
  const { applications, loading: appLoading, error: appError } = useSelector((state) => state.applicationList);

  useEffect(() => {
    if (tab === 'users') {
      dispatch(listAllUsers());
    } else {
      dispatch(listApplications());
    }
  }, [dispatch, tab]);

  const openDecline = (id) => {
    setSelectedAppId(id);
    setDeclineModalOpen(true);
  };

  const handleDecline = (reason) => {
    dispatch(declineApplication(selectedAppId, reason));
  };

  return (
    <section className="page fade-in-up">
      <div className="page-head">
        <h2 className="page-title">Admin Panel</h2>
        <p className="page-subtitle">Manage users and review seller applications.</p>
      </div>
      <div className="table-actions" style={{ marginBottom: '12px' }}>
        <button className={tab === 'users' ? 'btn btn-primary' : 'btn'} onClick={() => setTab('users')}>Users</button>
        <button className={tab === 'applications' ? 'btn btn-primary' : 'btn'} onClick={() => setTab('applications')}>Seller Applications</button>
      </div>

      {tab === 'users' && (
        <div>
          {userLoading && <p className="badge">Loading...</p>}
          {userError && <p className="status-error">{userError}</p>}
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>First Name</th>
                  <th>Last Name</th>
                  <th>Email</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {(users || []).map((user) => (
                  <tr key={user.id}>
                    <td>{user.first_name}</td>
                    <td>{user.last_name}</td>
                    <td>{user.email}</td>
                    <td>
                      <div className="table-actions">
                        <button className="btn btn-ghost" disabled>Edit</button>
                        <button className="btn" onClick={() => dispatch(deleteUser(user.id))}>Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'applications' && (
        <div>
          {appLoading && <p className="badge">Loading...</p>}
          {appError && <p className="status-error">{appError}</p>}
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>Applicant</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {(applications || []).map((app) => (
                  <tr key={app.id}>
                    <td>{app.user?.email}</td>
                    <td><span className="badge">{app.status}</span></td>
                    <td>
                      <div className="table-actions">
                        <button className="btn btn-primary" onClick={() => dispatch(approveApplication(app.id))}>Approve</button>
                        <button className="btn" onClick={() => openDecline(app.id)}>Decline</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <DeclineModal
        isOpen={declineModalOpen}
        onClose={() => setDeclineModalOpen(false)}
        onConfirm={handleDecline}
      />
    </section>
  );
};

export default UserScreen;
