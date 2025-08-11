import React, { useState } from 'react';
import './App.css';

function App() {
  const [text, setText] = useState('');
  const [result, setResult] = useState(null); // Use null to better handle initial state
  const [isLoading, setIsLoading] = useState(false);

  const handlePredict = async () => {
    if (!text) return;

    setIsLoading(true);
    setResult(null); // Clear previous result

    try {
      const response = await fetch(`${process.env.REACT_APP_API_URL}/predict`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text }),
      });

      if (!response.ok) {
        // This will be caught by the catch block
        throw new Error('Network response was not ok');
      }

      const data = await response.json();
      setResult(data.prediction);
    } catch (error) {
      console.error('Error during prediction:', error);
      setResult('error'); // Set a specific error state
    } finally {
      setIsLoading(false);
    }
  };

  // Helper function to render the result with dynamic styles and icons
  const renderResult = () => {
    if (!result) return null;

    let icon = '';
    let resultClass = '';
    let resultText = '';

    if (result === 'positive') {
      icon = '😊';
      resultClass = 'positive';
      resultText = 'Positive';
    } else if (result === 'negative') {
      icon = '😠';
      resultClass = 'negative';
      resultText = 'Negative';
    } else { // Handle the error case
      icon = '⚠️';
      resultClass = 'error';
      resultText = 'An Error Occurred';
    }

    return (
      <div className={`result-container ${resultClass}`}>
        <div className="result-icon">{icon}</div>
        <div className="result-text">{resultText}</div>
      </div>
    );
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Sentiment Analysis</h1>
        <div className="card">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Enter text to analyze..."
            rows="8"
          />
          <button onClick={handlePredict} disabled={isLoading}>
            {isLoading ? <div className="spinner" /> : 'Predict'}
          </button>
        </div>
        {renderResult()}
      </header>
    </div>
  );
}

export default App;