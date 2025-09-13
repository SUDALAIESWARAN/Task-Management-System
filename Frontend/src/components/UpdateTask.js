import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { updateTaskInServer } from './../slices/tasksSlice';

const MyVerticallyCenteredModal = (props) => {
  const { selectedTask } = useSelector((state) => state.tasks);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [id, setId] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const dispatch = useDispatch();

  const updateTask = async () => {
    if (!title.trim() || !description.trim()) {
      return;
    }
    
    setIsSubmitting(true);
    try {
      await dispatch(updateTaskInServer({ _id: id, title, description })).unwrap();
      props.onHide();
    } catch (error) {
      console.error('Error updating task:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    if (Object.keys(selectedTask).length !== 0) {
      setTitle(selectedTask.title);
      setDescription(selectedTask.description);
      setId(selectedTask._id);
    }
  }, [selectedTask]);

  return (
    <div className={`modal-overlay ${props.show ? 'show' : ''}`} onClick={props.onHide}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-title">
            <i className="fas fa-edit"></i>
            Update Task
          </div>
          <button className="modal-close" onClick={props.onHide}>
            <i className="fas fa-times"></i>
          </button>
        </div>
        
        <div className="modal-body">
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
              rows="4"
              required
            />
          </div>
        </div>
        
        <div className="modal-footer">
          <button
            className="btn-primary-modern"
            onClick={updateTask}
            disabled={isSubmitting || !title.trim() || !description.trim()}
          >
            {isSubmitting ? (
              <>
                <span className="loading-spinner"></span>
                Updating Task...
              </>
            ) : (
              <>
                <i className="fas fa-save"></i>
                Update Task
              </>
            )}
          </button>
          <button
            className="btn-secondary-modern"
            onClick={props.onHide}
            disabled={isSubmitting}
          >
            <i className="fas fa-times"></i>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default MyVerticallyCenteredModal;
