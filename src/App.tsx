import React, { useState } from 'react';
import RequestForm from './components/RequestForm';
import ResponseView from './components/ResponseView';
import { useHttpClient } from './hooks/useHttpClient';
import './App.css';
import type { HttpRequest, HttpResponse } from './types/http';

const App: React.FC = () => {
  const [response, setResponse] = useState<HttpResponse | null>(null);
  const { sendRequest, loading, error } = useHttpClient();

  const handleSubmit = async (request: HttpRequest) => {
    try {
      const result = await sendRequest(request);
      setResponse(result);
    } catch (err) {
      console.error('Error en la petición:', err);
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>HTTP Client - Postman Clone</h1>
      </header>

      <div className="app-content">
        <div className="request-panel">
          <RequestForm onSubmit={handleSubmit} loading={loading} />
        </div>

        <div className="response-panel">
          {error && <div className="error-message">Error: {error}</div>}
          <ResponseView response={response} />
        </div>
      </div>
    </div>
  );
};

export default App;