import React, { useState, useEffect } from "react";
import MyVerticallyCenteredModal from './UpdateTask';
import { useSelector, useDispatch } from 'react-redux';
import { setSelectedTask, removeTaskFromList, deleteTaskFromServer } from "../slices/tasksSlice";
import { getTasksFromServer } from './../slices/tasksSlice';

const TasksList = () => {
  const { tasksList, loading } = useSelector((state) => state.tasks);
  const dispatch = useDispatch();
  const [modalShow, setModalShow] = useState(false);
  const [deletingTask, setDeletingTask] = useState(null);

  useEffect(() => {
    dispatch(getTasksFromServer());
  }, [dispatch]);

  const updateTask = (task) => {
    setModalShow(true);
    dispatch(setSelectedTask(task));
  };

  const deleteTask = async (task) => {
    setDeletingTask(task._id);
    try {
      await dispatch(deleteTaskFromServer(task)).unwrap();
      dispatch(removeTaskFromList(task));
    } catch (error) {
      console.error('Error deleting task:', error);
    } finally {
      setDeletingTask(null);
    }
  };

  if (loading) {
    return (
      <div className="section-card">
        <div className="section-title">
          <i className="fas fa-list"></i>
          Tasks List
        </div>
        <div className="loading-state">
          <div className="loading-spinner"></div>
          <p>Loading tasks...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="section-card">
        <div className="section-title">
          <i className="fas fa-list"></i>
          Tasks List
        </div>
        
        {tasksList.length === 0 ? (
          <div className="empty-state">
            <i className="fas fa-clipboard-list"></i>
            <h3>No tasks yet</h3>
            <p>Add your first task to get started!</p>
          </div>
        ) : (
          <div className="table-container">
            <table className="table-modern">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Title</th>
                  <th>Description</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {tasksList.map((task, index) => (
                  <tr key={task._id} className="task-row">
                    <td className="task-index">{index + 1}</td>
                    <td>
                      <div className="task-title">{task.title}</div>
                    </td>
                    <td>
                      <div className="task-description">{task.description}</div>
                    </td>
                    <td>
                      <div className="action-buttons">
                        <button
                          className="btn-success-modern"
                          onClick={() => updateTask(task)}
                          title="Edit Task"
                        >
                          <i className="fas fa-edit"></i>
                          Edit
                        </button>
                        <button
                          className="btn-danger-modern"
                          onClick={() => deleteTask(task)}
                          disabled={deletingTask === task._id}
                          title="Delete Task"
                        >
                          {deletingTask === task._id ? (
                            <>
                              <span className="loading-spinner"></span>
                              Deleting...
                            </>
                          ) : (
                            <>
                              <i className="fas fa-trash"></i>
                              Delete
                            </>
                          )}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <MyVerticallyCenteredModal
        show={modalShow}
        onHide={() => setModalShow(false)}
      />
    </>
  );
};

export default TasksList;
