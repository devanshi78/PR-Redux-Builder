import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { createTask, getAllTask } from '../features/task/taskSlice';
import { getAllUser } from '../features/user/userSlice';

const AddTask = () => {

    const [task, setTask] = useState({});
    const dispatch = useDispatch();
    const { loading, error, taskData } = useSelector(state => state.task);
    const { users } = useSelector(state => state.user)

    const handleChange = (e) => {
        const { name, value } = e.target;
        setTask({ ...task, [name]: value });
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        dispatch(createTask(task));
        setTask({});
    }

    useEffect(() => {
        dispatch(getAllTask());
        dispatch(getAllUser());
    }, [])

    return (
        <div>
            <div className="container">
                <div className="row justify-content-center mt-4">
                    <div className="col-md-6">
                        <h2 className='text-center'>Task Form</h2>
                        <form action="" method="post" onSubmit={handleSubmit}>
                            <div className='mb-2'>
                                <label htmlFor="name" className='form-label'>Task Name</label>
                                <input type="text" name="name" id="name" onChange={handleChange} value={task.name || ''} className='form-control' placeholder='enter task name' />
                            </div>
                            <div className='mb-2'>
                                <label htmlFor="name" className='form-label'>Employee Name</label>

                                <select name="user" id="user" className='form-select' onChange={handleChange} value={task.user || ""}>
                                    <option value="" selected disabled>---select User---</option>
                                    {
                                        users.map((user) => {
                                            return (
                                                <option value={user.fname + " " + user.lname}>{user.fname + " " + user.lname}</option>
                                            )
                                        })
                                    }
                                </select>
                            </div>
                            <button className='btn btn-primary' type='submit'>Add</button>
                        </form>
                    </div>
                </div>
                <hr />
                <div className='row justify-content-center mt-4'>
                    <div className='col-md-6'>
                        <table className='table table-bordered table-striped caption-top'>
                            <caption>
                                <h2 className='text-center'>Task List</h2>
                            </caption>
                            <thead>
                                <tr>
                                    <th>Sr.No</th>
                                    <th>Task Name</th>
                                    <th>Employee Name</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {
                                    loading
                                        ?
                                        <tr>
                                            <td colSpan={3} className='text-center'>Loading</td>
                                        </tr>
                                        :
                                        taskData.length > 0
                                            ?
                                            taskData.map((value, index) => {
                                                return (
                                                    <tr key={value.id}>
                                                        <td>{index + 1}</td>
                                                        <td>{value.name}</td>
                                                        <td>{value.user}</td>
                                                        <td><button className='btn btn-danger'>Delete</button></td>
                                                    </tr>
                                                )
                                            })
                                            :
                                            <tr>
                                                <td>Data Not found</td>
                                            </tr>
                                }
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default AddTask