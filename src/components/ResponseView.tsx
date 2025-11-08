import React from 'react';
import type { HttpResponse } from '../types/http';

interface ResponseViewProps {
  response: HttpResponse | null;
}

const ResponseView: React.FC<ResponseViewProps> = ({ response }) => {
  if (!response) {
    return <div className="response-view">Enviar una petición para ver la respuesta</div>;
  }

  const isSuccess = response.status >= 200 && response.status < 300;

  return (
    <div className={`response-view ${isSuccess ? 'success' : 'error'}`}>
      <div className="response-status">
        <strong>Status:</strong> {response.status} {response.statusText}
      </div>
      <div className="response-meta">
        <span><strong>Tiempo:</strong> {response.time}ms</span>
        <span><strong>Tamaño:</strong> {response.size} bytes</span>
      </div>

      <div className="response-section">
        <h3>Headers:</h3>
        <pre>{JSON.stringify(response.headers, null, 2)}</pre>
      </div>

      <div className="response-section">
        <h3>Body:</h3>
        <pre>{JSON.stringify(response.data, null, 2)}</pre>
      </div>
    </div>
  );
};

export default ResponseView;