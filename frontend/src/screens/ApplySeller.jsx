import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { submitApplication } from '../actions/applicationActions';

const ApplySeller = () => {
  const dispatch = useDispatch();
  const applicationSubmit = useSelector((state) => state.applicationSubmit);
  const { loading, error, success } = applicationSubmit;

  const handleApply = () => {
    dispatch(submitApplication());
  };

  return (
    <section className="page auth-wrap fade-in-up">
      <div className="page-head">
        <h2 className="page-title">Apply to Become a Seller</h2>
        <p className="page-subtitle">Offer your expertise and receive payments directly through the platform.</p>
      </div>
      {error && <p className="status-error">{error}</p>}
      {success ? (
        <p className="status-success">Application submitted! Please wait for admin approval.</p>
      ) : (
        <button className="btn btn-primary" onClick={handleApply} disabled={loading}>
          {loading ? 'Submitting...' : 'Submit Application'}
        </button>
      )}
    </section>
  );
};

export default ApplySeller;
