import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getAllTask } from '../features/task/taskSlice';

const Home = () => {

  const users = useSelector(state => state.user.users);
  const tasks = useSelector(state => state.task.taskData);

  const dispatch = useDispatch();

  const totaltask = tasks.length;
  const pendingTask = tasks.filter(task => task.status === 'pending').length;
  const completeTask = tasks.filter(task => task.status === 'complete').length;

  useEffect(() => {
    dispatch(getAllTask())
  },[])

  return (
    <div className='container'>
      <div className='row justify-content-center mt-5'>
        <div className='col-md-4'>
          <div className="card">
            <div className="card-body">
              <h5 className="card-title fs-2">User</h5>
              <p className='fs-4'>{users.length}</p>
            </div>
          </div>
        </div>
        <div className='col-md-4'>
          <div className="card">
            <div className="card-body">
              <h5 className="card-title fs-2">Task</h5>
              <p className='fs-4'>{totaltask}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home
