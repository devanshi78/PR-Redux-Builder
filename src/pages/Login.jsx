import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { getAllUser, userLogin } from '../features/user/userSlice';

const Login = () => {

  const [user, setUser] = useState({});
  const users = useSelector((state) => state.user.users);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser({ ...user, [name]: value });
  }

  const handleSubmit = (e) => {
    e.preventDefault();

    let userData = verifyEmail(user);

    if (userData) {
      if (userData.password == user.password) {
        dispatch(userLogin(userData));
        localStorage.setItem("user", JSON.stringify(userData));
        navigate('/');
      } else {
        alert("wrong Password.")
      }
    } else {
      alert("User Not Found.")
    }
  };

  const verifyEmail = (user) => {
    let data = users.find((value) => value.email == user.email);
    if (data) {
      return data;
    } else {
      return false;
    }
  };

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user")) || {};
    if (user.id) {
      dispatch(userLogin(user));
    }
    dispatch(getAllUser());
  }, []);

  return (
    <div>
      <div className="container">
        <div className="row justify-content-center mt-5">
          <div className="col-md-4">
            <form action="" method="post" className='card p-5' onSubmit={handleSubmit}>
              <h2 className='text-center mb-4'>Login</h2>
              <div className='mb-2'>
                <label htmlFor="email" className='form-label'>Email :</label>
                <input type="email" name="email" id="email" value={user.email || ""} onChange={handleChange} className='form-control' />
              </div>
              <div className='mb-2'>
                <label htmlFor="password" className='form-label'>password :</label>
                <input type="password" name="password" id="password" value={user.password || ""} onChange={handleChange} className='form-control' />
              </div>
              <button className='btn btn-primary' type='submit'>Login</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login
