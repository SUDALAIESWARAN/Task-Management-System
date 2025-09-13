import React from "react";
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

const Navbar = ({ onLogout, user }) => {
  const { tasksList, error } = useSelector((state) => state.tasks);
  const navigate = useNavigate();

  return (
    <div className="navbar-modern slide-in">
      <div className="navbar-header">
        <div className="navbar-brand">
          <i className="fas fa-tasks"></i>
          <h1>Task Management</h1>
        </div>
        <div className="navbar-stats">
          <div className="stat-card">
            <i className="fas fa-list-check"></i>
            <div className="stat-content">
              <span className="stat-number">{tasksList.length}</span>
              <span className="stat-label">Tasks Pending</span>
            </div>
          </div>
          {user && (
            <div className="user-info">
              <span className="user-name">Welcome, {user.name}</span>
              <button className="logout-btn" onClick={onLogout}>
                <i className="fas fa-sign-out-alt"></i>
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
      
      {error && (
        <div className="message error">
          <i className="fas fa-exclamation-triangle"></i>
          {error}
        </div>
      )}
    </div>
  );
};

export default Navbar;
