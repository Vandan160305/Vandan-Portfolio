import { Component } from 'react';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Portfolio Error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          background: '#0a0a0f',
          color: '#ff0044',
          padding: '2rem',
          fontFamily: 'monospace',
          minHeight: '100vh',
          whiteSpace: 'pre-wrap',
        }}>
          <h1 style={{ color: '#ff0044', marginBottom: '1rem' }}>ERROR_0x01</h1>
          <p style={{ color: '#00fff0', marginBottom: '0.5rem' }}>{this.state.error?.message}</p>
          <p style={{ color: '#555', fontSize: '12px' }}>{this.state.error?.stack?.substring(0, 500)}</p>
        </div>
      );
    }
    return this.props.children;
  }
}
