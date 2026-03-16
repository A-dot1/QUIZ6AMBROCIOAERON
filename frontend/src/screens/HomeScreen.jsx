import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { listServices } from '../actions/serviceActions';
import { useNavigate } from 'react-router-dom';

const HomeScreen = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const serviceList = useSelector((state) => state.serviceList);
  const { loading, error, services } = serviceList;

  useEffect(() => {
    dispatch(listServices());
  }, [dispatch]);

  return (
    <section className="page fade-in-up">
      <div className="page-head">
        <h2 className="page-title">Available Services</h2>
        <p className="page-subtitle">Book trusted appliance professionals in minutes.</p>
      </div>

      {loading && <div className="badge">Loading services...</div>}
      {error && <p className="status-error">{error}</p>}

      <div className="card-grid">
        {services && services.map((service, index) => (
          <article
            key={service.id}
            className="card card-interactive fade-in-up"
            style={{ animationDelay: `${Math.min(index * 45, 240)}ms` }}
            onClick={() => navigate(`/services/${service.id}`)}
          >
            {service.sample_image && (
              <img
                src={service.sample_image}
                alt={service.service_name}
                className="card-image"
              />
            )}
            <h3>{service.service_name}</h3>
            <p>{service.description}</p>
            <div className="meta-row">
              <span>Rating {service.rating}</span>
              <span>${service.price}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default HomeScreen;
