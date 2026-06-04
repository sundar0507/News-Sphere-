import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import axios from 'axios'

import {
  FaEnvelope,
  FaLock,
  FaUser,
  FaPhone
} from 'react-icons/fa'

import './LoginModal.css'

function LoginModal({ close }) {

  const navigate = useNavigate()

  const [isSignup, setIsSignup] = useState(true)

  const [message, setMessage] = useState('')

  const [formData, setFormData] = useState({

    username:'',
    email:'',
    password:'',
    phone:''

  })

  const handleChange = (e) => {

    setFormData({

      ...formData,

      [e.target.name]: e.target.value

    })

  }

  /* SUBMIT */

  const handleSubmit = async (e) => {

    e.preventDefault()

    try{

      /* SIGNUP */

      if(isSignup){

        const res = await axios.post(

          'http://localhost:5000/api/users/signup',

          formData

        )

        setMessage(res.data.message)

        alert('Signup Success')

        setIsSignup(false)

      }

      /* LOGIN */

      else{

        const res = await axios.post(

          'http://localhost:5000/api/users/login',

          {

            email: formData.email,
            password: formData.password

          }

        )

        alert('Login Success')

        navigate('/profile', {

          state: res.data.user

        })

        close()

      }

    }

    catch(error){

      setMessage(

        error.response?.data?.message
        || 'Something went wrong'

      )

    }

  }

  return (

    <div className='modal-overlay'>

      <div className='login-container'>

        {/* LEFT */}

        <div className='login-left'>

          <h1>NEWS SPHERE</h1>

          <p>
            Breaking News • Live TV • Weather • Sports
          </p>

        </div>

        {/* RIGHT */}

        <div className='login-right'>

          <button
            className='close-modal'
            onClick={close}
          >
            ✕
          </button>

          <h2>

            {
              isSignup
              ? 'Create Account'
              : 'Welcome Back'
            }

          </h2>

          <p className='login-subtitle'>

            {
              isSignup
              ? 'Signup for modern news experience'
              : 'Login with your account'
            }

          </p>

          {/* ERROR MESSAGE */}

          {
            message && (

              <div className='message-box'>

                {message}

              </div>

            )
          }

          <form onSubmit={handleSubmit}>

            {/* USERNAME */}

            {
              isSignup && (

                <div className='input-box'>

                  <FaUser />

                  <input
                    type='text'
                    name='username'
                    placeholder='User Name'
                    onChange={handleChange}
                    required
                  />

                </div>

              )
            }

            {/* EMAIL */}

            <div className='input-box'>

              <FaEnvelope />

              <input
                type='email'
                name='email'
                placeholder='Email Address'
                onChange={handleChange}
                required
              />

            </div>

            {/* PHONE */}

            {
              isSignup && (

                <div className='input-box'>

                  <FaPhone />

                  <input
                    type='text'
                    name='phone'
                    placeholder='Phone Number'
                    onChange={handleChange}
                    required
                  />

                </div>

              )
            }

            {/* PASSWORD */}

            <div className='input-box'>

              <FaLock />

              <input
                type='password'
                name='password'
                placeholder='Password'
                onChange={handleChange}
                required
              />

            </div>

            {/* BUTTON */}

            <button
              type='submit'
              className='submit-btn'
            >

              {
                isSignup
                ? 'Sign Up'
                : 'Login'
              }

            </button>

          </form>

          {/* SWITCH */}

          <div className='switch-auth'>

            {
              isSignup
              ? 'Already have account?'
              : "Don't have account?"
            }

            <span
              onClick={() =>
                setIsSignup(!isSignup)
              }
            >

              {
                isSignup
                ? ' Login'
                : ' Sign Up'
              }

            </span>

          </div>

        </div>

      </div>

    </div>
  )
}

export default LoginModal