import React from "react";
import Navbar from "./Navbar";
import AddTask from "./AddTask";
import TasksList from "./TasksList";

const Home = ({ user, onLogout }) => {
  return (
    <div className="App">
      <div className="container-modern">
        <div className="main-content fade-in">
          <Navbar user={user} onLogout={onLogout} />
          <div className="section-card">
            <AddTask />
          </div>
          <div className="section-card">
            <TasksList />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home; 