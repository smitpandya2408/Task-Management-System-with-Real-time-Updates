import { Link } from 'react-router-dom';
import { useAuth } from '../utils/hooks';
import '../styles/home.css';

export const Home = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="home-container">
      <div className="home-content">
        <div className="home-hero">
          <h1 className="hero-title">Task Manager</h1>
          <p className="hero-subtitle">Organize, prioritize, and accomplish your tasks</p>

          <div className="hero-features">
            <div className="feature">
              <span className="feature-icon">✓</span>
              <h3>Easy Task Management</h3>
              <p>Create, edit, and organize tasks effortlessly</p>
            </div>

            <div className="feature">
              <span className="feature-icon">📊</span>
              <h3>Track Progress</h3>
              <p>Monitor task completion and statistics</p>
            </div>

            <div className="feature">
              <span className="feature-icon">🏷️</span>
              <h3>Smart Organization</h3>
              <p>Filter by priority, status, and tags</p>
            </div>
          </div>

          {isAuthenticated ? (
            <Link to="/dashboard" className="btn btn-primary btn-large">
              Go to Dashboard
            </Link>
          ) : (
            <div className="cta-buttons">
              <Link to="/login" className="btn btn-primary btn-large">
                Sign In
              </Link>
              <Link to="/register" className="btn btn-secondary btn-large">
                Create Account
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
