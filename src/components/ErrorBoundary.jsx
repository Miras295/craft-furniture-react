import { Component } from 'react';
import { Button } from './Button';

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      message: error?.message || 'Непредвиденная ошибка интерфейса',
    };
  }

  componentDidCatch(error, info) {
    console.error('ErrorBoundary caught:', error, info);
  }

  handleReset = () => {
    this.setState({ hasError: false, message: '' });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="cf-error" role="alert" style={{ margin: 24 }}>
          <h3 style={{ marginTop: 0 }}>Что-то пошло не так</h3>
          <p>{this.state.message}</p>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <Button text="Попробовать снова" variant="primary" onClick={this.handleReset} />
            <Button
              text="Перезагрузить страницу"
              variant="outline"
              onClick={() => window.location.reload()}
            />
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}