import React, { useState } from 'react';
import type { HttpRequest } from '../types/http';

interface RequestFormProps {
  onSubmit: (request: HttpRequest) => void;
  loading: boolean;
}

const RequestForm: React.FC<RequestFormProps> = ({ onSubmit, loading }) => {
  const [request, setRequest] = useState<HttpRequest>({
    id: Date.now().toString(),
    name: 'Nueva Petición',
    method: 'GET',
    url: '',
    headers: { 'Content-Type': 'application/json' },
    body: '',
    queryParams: {},
  });

  const [headerKey, setHeaderKey] = useState('');
  const [headerValue, setHeaderValue] = useState('');
  const [queryKey, setQueryKey] = useState('');
  const [queryValue, setQueryValue] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(request);
  };

  const addHeader = () => {
    if (headerKey && headerValue) {
      setRequest(prev => ({
        ...prev,
        headers: { ...prev.headers, [headerKey]: headerValue }
      }));
      setHeaderKey('');
      setHeaderValue('');
    }
  };

  const removeHeader = (key: string) => {
    setRequest(prev => {
      const newHeaders = { ...prev.headers };
      delete newHeaders[key];
      return { ...prev, headers: newHeaders };
    });
  };

  const addQueryParam = () => {
    if (queryKey && queryValue) {
      setRequest(prev => ({
        ...prev,
        queryParams: { ...prev.queryParams, [queryKey]: queryValue }
      }));
      setQueryKey('');
      setQueryValue('');
    }
  };

  const removeQueryParam = (key: string) => {
    setRequest(prev => {
      const newParams = { ...prev.queryParams };
      delete newParams[key];
      return { ...prev, queryParams: newParams };
    });
  };

  return (
    <div className="request-form">
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Método HTTP:</label>
          <select 
            value={request.method} 
            onChange={(e) => setRequest(prev => ({ ...prev, method: e.target.value as any }))}
          >
            <option value="GET">GET</option>
            <option value="POST">POST</option>
            <option value="PUT">PUT</option>
            <option value="DELETE">DELETE</option>
            <option value="PATCH">PATCH</option>
          </select>
        </div>

        <div className="form-group">
          <label>URL:</label>
          <input
            type="text"
            value={request.url}
            onChange={(e) => setRequest(prev => ({ ...prev, url: e.target.value }))}
            placeholder="https://api.ejemplo.com/endpoint"
            required
          />
        </div>

        <div className="form-section">
          <h3>Headers</h3>
          <div className="key-value-pair">
            <input
              type="text"
              value={headerKey}
              onChange={(e) => setHeaderKey(e.target.value)}
              placeholder="Header key"
            />
            <input
              type="text"
              value={headerValue}
              onChange={(e) => setHeaderValue(e.target.value)}
              placeholder="Header value"
            />
            <button type="button" onClick={addHeader}>Agregar</button>
          </div>
          <div className="headers-list">
            {Object.entries(request.headers).map(([key, value]) => (
              <div key={key} className="header-item">
                <span>{key}: {value}</span>
                <button type="button" onClick={() => removeHeader(key)}>×</button>
              </div>
            ))}
          </div>
        </div>

        <div className="form-section">
          <h3>Query Parameters</h3>
          <div className="key-value-pair">
            <input
              type="text"
              value={queryKey}
              onChange={(e) => setQueryKey(e.target.value)}
              placeholder="Parameter key"
            />
            <input
              type="text"
              value={queryValue}
              onChange={(e) => setQueryValue(e.target.value)}
              placeholder="Parameter value"
            />
            <button type="button" onClick={addQueryParam}>Agregar</button>
          </div>
          <div className="query-params-list">
            {Object.entries(request.queryParams).map(([key, value]) => (
              <div key={key} className="query-param-item">
                <span>{key}: {value}</span>
                <button type="button" onClick={() => removeQueryParam(key)}>×</button>
              </div>
            ))}
          </div>
        </div>

        {(request.method === 'POST' || request.method === 'PUT' || request.method === 'PATCH') && (
          <div className="form-group">
            <label>Body:</label>
            <textarea
              value={request.body}
              onChange={(e) => setRequest(prev => ({ ...prev, body: e.target.value }))}
              placeholder='{"key": "value"}'
              rows={6}
            />
          </div>
        )}

        <button type="submit" disabled={loading}>
          {loading ? 'Enviando...' : 'Enviar Petición'}
        </button>
      </form>
    </div>
  );
};

export default RequestForm;