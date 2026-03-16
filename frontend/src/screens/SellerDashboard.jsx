import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  listSellerServices,
  createService,
  updateService,
  deleteService,
} from '../actions/serviceActions';

const initialForm = {
  service_name: '',
  description: '',
  price: '',
  duration_of_service: '',
  sample_image: null,
};

const SellerDashboard = () => {
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [validationError, setValidationError] = useState('');
  const dispatch = useDispatch();
  const sellerServiceList = useSelector((state) => state.sellerServiceList);
  const { loading, error, services } = sellerServiceList;

  useEffect(() => {
    dispatch(listSellerServices());
  }, [dispatch]);

  const submitHandler = (e) => {
    e.preventDefault();
    if (!form.service_name.trim()) {
      setValidationError('Service name is required.');
      return;
    }
    if (!form.price || Number(form.price) <= 0) {
      setValidationError('Price must be greater than 0.');
      return;
    }
    setValidationError('');

    const data = new FormData();
    data.append('service_name', form.service_name);
    data.append('description', form.description);
    data.append('price', form.price);
    data.append('duration_of_service', form.duration_of_service);
    if (form.sample_image) {
      data.append('sample_image', form.sample_image);
    }

    if (editingId) {
      dispatch(updateService(editingId, data));
      setEditingId(null);
    } else {
      dispatch(createService(data));
    }
    setForm(initialForm);
  };

  const editService = (service) => {
    setEditingId(service.id);
    setForm({
      service_name: service.service_name,
      description: service.description,
      price: service.price,
      duration_of_service: service.duration_of_service,
      sample_image: null,
    });
  };

  return (
    <section className="page fade-in-up">
      <div className="page-head">
        <h2 className="page-title">Seller Dashboard</h2>
        <p className="page-subtitle">Create and manage your services from one workspace.</p>
      </div>
      <form onSubmit={submitHandler} className="auth-grid">
        <input className="field" placeholder="Service Name" value={form.service_name} onChange={(e) => setForm({ ...form, service_name: e.target.value })} />
        <input className="field" placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
        <input className="field" type="number" placeholder="Price" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
        <input className="field" placeholder="Duration" value={form.duration_of_service} onChange={(e) => setForm({ ...form, duration_of_service: e.target.value })} />
        <input className="field full" type="file" onChange={(e) => setForm({ ...form, sample_image: e.target.files[0] })} />
        <button className="btn btn-primary full" type="submit">{editingId ? 'Update Service' : 'Create Service'}</button>
      </form>
      {validationError && <p className="status-error">{validationError}</p>}
      {loading && <p className="badge">Loading...</p>}
      {error && <p className="status-error">{error}</p>}
      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Price</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {(services || []).map((service) => (
              <tr key={service.id}>
                <td>{service.service_name}</td>
                <td>${service.price}</td>
                <td>
                  <div className="table-actions">
                    <button className="btn btn-ghost" onClick={() => editService(service)}>Edit</button>
                    <button className="btn" onClick={() => dispatch(deleteService(service.id))}>Delete</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default SellerDashboard;
