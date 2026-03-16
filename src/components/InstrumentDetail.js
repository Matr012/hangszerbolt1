import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

const API_URL = 'http://localhost:3001';

function InstrumentDetail() {
  const { id } = useParams();
  const [instrument, setInstrument] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`${API_URL}/instruments/${id}`)
      .then(response => {
        setInstrument(response.data);
        setLoading(false);
      })
      .catch(error => {
        console.error('Hiba a hangszer lekérdezésekor:', error);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return <div className="text-center mt-5"><div className="spinner-border" role="status"></div></div>;
  }

  if (!instrument) {
    return <div className="alert alert-danger">Hangszer nem található!</div>;
  }

  return (
    <div className="row justify-content-center">
      <div className="col-md-8">
        <div className="card shadow">
          <div className="row g-0">
            <div className="col-md-5">
              <img
                src={instrument.imageURL}
                className="img-fluid rounded-start p-3"
                alt={instrument.name}
                style={{ objectFit: 'contain', width: '100%' }}
              />
            </div>
            <div className="col-md-7">
              <div className="card-body">
                <h3 className="card-title">{instrument.name}</h3>
                <p className="card-text">
                  <strong>Márka:</strong> {instrument.brand}
                </p>
                <p className="card-text">
                  <strong>Ár:</strong> {instrument.price.toLocaleString('hu-HU')} Ft
                </p>
                <p className="card-text">
                  <strong>Darabszám:</strong> {instrument.quantity}
                </p>
                <p className="card-text">
                  <strong>Azonosító:</strong> {instrument.id}
                </p>
                <div className="d-flex gap-2 mt-3">
                  <Link to="/" className="btn btn-secondary">
                    <i className="bi bi-arrow-left me-1"></i>Vissza
                  </Link>
                  <button className="btn btn-primary">
                    <i className="bi bi-pencil-square me-1"></i>Módosítás
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default InstrumentDetail;
