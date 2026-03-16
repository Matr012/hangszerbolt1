import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const API_URL = 'http://localhost:3001';

function InstrumentList() {
  const [instruments, setInstruments] = useState([]);

  useEffect(() => {
    axios.get(`${API_URL}/instruments`)
      .then(response => {
        setInstruments(response.data);
      })
      .catch(error => {
        console.error('Hiba a hangszerek lekérdezésekor:', error);
      });
  }, []);

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Hangszerek</h2>
        <Link to="/uj-hangszer" className="btn btn-success">
          <i className="bi bi-plus-circle me-2"></i>Új hangszer
        </Link>
      </div>
      <div className="row">
        {instruments.map(instrument => (
          <div className="col-md-4 mb-4" key={instrument.id}>
            <div className="card h-100 shadow-sm">
              <Link to={`/instruments/${instrument.id}`}>
                <img
                  src={instrument.imageURL}
                  className="card-img-top p-3"
                  alt={instrument.name}
                  style={{ height: '300px', objectFit: 'contain' }}
                />
              </Link>
              <div className="card-body">
                <h5 className="card-title">{instrument.name}</h5>
                <p className="card-text">
                  <strong>Márka:</strong> {instrument.brand}<br />
                  <strong>Ár:</strong> {instrument.price.toLocaleString('hu-HU')} Ft<br />
                  <strong>Darabszám:</strong> {instrument.quantity}
                </p>
              </div>
              <div className="card-footer d-flex justify-content-around">
                <Link to={`/instruments/${instrument.id}`} className="btn btn-primary btn-sm">
                  <i className="bi bi-pencil-square me-1"></i>Módosítás
                </Link>
                <button className="btn btn-danger btn-sm">
                  <i className="bi bi-trash me-1"></i>Törlés
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default InstrumentList;
