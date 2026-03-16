import React, { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { getServiceDetail } from '../actions/serviceActions';
import { PayPalScriptProvider, PayPalButtons } from '@paypal/react-paypal-js';
import { createOrder } from '../actions/orderActions';

const DetailScreen = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const serviceDetail = useSelector((state) => state.serviceDetail);
  const userLogin = useSelector((state) => state.userLogin);
  const { loading, error, service } = serviceDetail;
  const { userInfo } = userLogin;
  const [paypalError, setPaypalError] = useState('');

  const paypalClientId = useMemo(() => process.env.REACT_APP_PAYPAL_CLIENT_ID || '', []);
  const hasValidPayPalClientId = Boolean(paypalClientId.trim());

  const merchantId = (service?.seller_merchant_id || '').trim();
  // PayPal merchant IDs are typically 13 uppercase alphanumeric characters.
  const hasValidMerchantId = /^[A-Z0-9]{13}$/.test(merchantId);

  useEffect(() => {
    dispatch(getServiceDetail(id));
  }, [dispatch, id]);

  return (
    <section className="page fade-in-up">
      {loading ? (
        <div className="badge">Loading service details...</div>
      ) : error ? (
        <p className="status-error">{error}</p>
      ) : (
        <div className="section-split">
          <article className="card">
            <h2 className="page-title">{service.service_name}</h2>
            {service.sample_image && <img src={service.sample_image} alt={service.service_name} className="card-image" />}
            <p>{service.description}</p>
            <div className="meta-row">
              <span>Price ${service.price}</span>
              <span>Duration {service.duration_of_service}</span>
            </div>
            <div className="meta-row" style={{ marginTop: '8px' }}>
              <span>Seller {service.seller_name}</span>
              <span>Rating {service.rating}</span>
            </div>
          </article>

          <aside className="card">
            <h3 style={{ marginTop: 0 }}>Checkout</h3>
            <p className="page-subtitle">Secure payment handled by PayPal.</p>
            {!userInfo && <p className="status-error">Sign in to avail this service.</p>}
            {userInfo && !hasValidPayPalClientId && (
              <p className="status-error">PayPal is not configured. Add a valid `REACT_APP_PAYPAL_CLIENT_ID`.</p>
            )}
            {paypalError && <p className="status-error">{paypalError}</p>}
            {userInfo && hasValidPayPalClientId && (
              <PayPalScriptProvider options={{ 'client-id': paypalClientId, currency: 'USD', intent: 'capture' }}>
                <PayPalButtons
                  style={{ layout: 'vertical' }}
                  createOrder={(data, actions) => {
                    if (!actions?.order) {
                      setPaypalError('PayPal failed to initialize order actions. Please refresh and try again.');
                      return Promise.reject(new Error('PayPal actions.order is unavailable'));
                    }

                    const purchaseUnit = {
                      amount: { value: String(service.price || '0.00') },
                      description: service.service_name,
                    };

                    // Add payee only for valid merchant IDs to avoid SDK runtime failures.
                    if (hasValidMerchantId) {
                      purchaseUnit.payee = { merchant_id: merchantId };
                    }

                    return actions.order.create({ purchase_units: [purchaseUnit] });
                  }}
                  onApprove={async (data, actions) => {
                    try {
                      const details = await actions.order.capture();
                      await dispatch(
                        createOrder({
                          service: service.id,
                          paypal_transaction_id: details.id || data.orderID,
                          price_paid: service.price,
                        })
                      );
                      setPaypalError('');
                    } catch (approveError) {
                      setPaypalError('Payment capture failed. Please try again.');
                    }
                  }}
                  onError={(sdkError) => {
                    setPaypalError('PayPal encountered an error while loading or processing payment.');
                  }}
                />
              </PayPalScriptProvider>
            )}
          </aside>
        </div>
      )}
    </section>
  );
};

export default DetailScreen;
