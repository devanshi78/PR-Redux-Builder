import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { createUser } from '../features/user/userSlice';

const AddEmployee = () => {

  const [user, setUser] = useState({});
  const dispatch = useDispatch();
  const [error, setError] = useState({});
  const navigator = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser({ ...user, [name]: value });
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(createUser(user));
    setUser({});
  }

  return (
    <div className="container">
      <div className="row justify-content-center my-4">
        <div className="col-md-8">
          <form method='post' action='' onSubmit={handleSubmit}>
            <h2 className='text-center mb-4'>
              Add User
            </h2>
            <div className='border p-5 rounded-4'>
              <div className='row justify-content-center'>
                <div className="mb-3 col-6">
                  <label htmlFor="fname" className="form-label">First Name</label>
                  <input type="text" className="form-control" id="fname" value={user.fname || ''} onChange={handleChange} name='fname' />
                  <span className='text-danger'>{error.fname || ''}</span>
                </div>
                <div className="mb-3 col-6">
                  <label htmlFor="lname" className="form-label">Last Name</label>
                  <input type="text" className="form-control" id="lname" value={user.lname || ''} onChange={handleChange} name='lname' />
                  <span className='text-danger'>{error.lname || ''}</span>
                </div>
              </div>
              <div className='row justify-content-center'>
                <div className="mb-3">
                  <label htmlFor="email" className="form-label">Email address</label>
                  <input type="email" className="form-control" id="email" value={user.email || ''} onChange={handleChange} name='email' />
                  <span className='text-danger'>{error.email || ''}</span>
                </div>
              </div>
              <div className='row justify-content-center'>
                <div className="mb-3 col-6">
                  <label htmlFor="salary" className="form-label">Salary</label>
                  <input type="number" className="form-control" id="salary" value={user.salary || ''} onChange={handleChange} name='salary' />
                  <span className='text-danger'>{error.salary || ''}</span>
                </div>
                <div className="mb-3 col-6">
                  <label htmlFor="password" className="form-label">Password</label>
                  <input type="password" className="form-control" id="password" value={user.password || ''} onChange={handleChange} name='password' />
                  <span className='text-danger'>{error.password || ''}</span>
                </div>
              </div>
              <div className='row justify-content-center'>
                <div className="mb-3 col-6">
                  <label htmlFor="department" className="form-label">Department</label>
                  <input type="text" className="form-control" id="department" value={user.department || ''} onChange={handleChange} name='department' />
                  <span className='text-danger'>{error.department || ''}</span>
                </div>
                {/* <div className="mb-3 col-6">
                  <label htmlFor="manager" className="form-label">Manager</label>
                  <select
                    className="form-select"
                    name="manager"
                    id="manager"
                    value={employee.manager || ''}
                    onChange={handleChange}
                  >
                    <option value="" disabled>--Select manager--</option>
                    {managers.map((manager, index) => (
                      <option key={index} value={manager}>{manager}</option>
                    ))}
                  </select>
                  <span className='text-danger'>{error.manager || ''}</span>
                </div> */}
              </div> 
              <div className="mb-3">
                <label htmlFor="address" className="form-label">Address</label>
                <textarea type="text" className="form-control" id="address" value={user.address || ''} onChange={handleChange} name='address' />
                <span className='text-danger'>{error.address || ''}</span>
              </div>
              <button type="submit" className="btn btn-primary">
                Add data
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default AddEmployee
