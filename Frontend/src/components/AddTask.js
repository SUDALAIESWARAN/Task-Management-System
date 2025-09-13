import React, { useState } from "react";
import { addTaskToServer } from "../slices/tasksSlice";
import { useDispatch } from 'react-redux';

const AddTask = () => {
  const dispatch = useDispatch();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const addTask = async (e) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) {
      return;
    }
    
    setIsSubmitting(true);
    try {
      await dispatch(addTaskToServer({ title, description })).unwrap();
      setTitle('');
      setDescription('');
    } catch (error) {
      console.error('Error adding task:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="form-section">
      <div className="section-title">
        <i className="fas fa-plus-circle"></i>
        Add New Task
      </div>
      
      <form onSubmit={addTask}>
        <div className="form-group-modern">
          <label className="form-label-modern">
            <i className="fas fa-heading"></i>
            Task Title
          </label>
          <input
            type="text"
            className="form-control-modern"
            placeholder="Enter task title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div className="form-group-modern">
          <label className="form-label-modern">
            <i className="fas fa-align-left"></i>
            Task Description
          </label>
          <textarea
            className="form-control-modern"
            placeholder="Enter task description..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows="3"
            required
          />
        </div>
        
        <div className="form-actions">
          <button
            type="submit"
            className={`btn-primary-modern ${isSubmitting ? 'loading' : ''}`}
            disabled={isSubmitting || !title.trim() || !description.trim()}
          >
            {isSubmitting ? (
              <>
                <span className="loading-spinner"></span>
                Adding Task...
              </>
            ) : (
              <>
                <i className="fas fa-plus"></i>
                Add Task
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddTask;
