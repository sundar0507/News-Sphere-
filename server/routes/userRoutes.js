import express from 'express'
import bcrypt from 'bcryptjs'

import User from '../models/User.js'

const router = express.Router()

/* SIGNUP */

router.post('/signup', async (req, res) => {

  try{

    const {
      username,
      email,
      password,
      phone
    } = req.body

    /* CHECK EMAIL */

    const existingUser =
      await User.findOne({ email })

    if(existingUser){

      return res.status(400).json({
        message:'Email already exists'
      })
    }

    /* HASH PASSWORD */

    const hashedPassword =
      await bcrypt.hash(password, 10)

    /* SAVE USER */

    const newUser = new User({

      username,
      email,
      password: hashedPassword,
      phone

    })

    await newUser.save()

    res.status(201).json({
      message:'Signup Successful'
    })

  }

  catch(error){

    res.status(500).json({
      message:'Server Error'
    })

  }

})

/* LOGIN */

router.post('/login', async (req, res) => {

  try{

    const { email, password } = req.body

    const user =
      await User.findOne({ email })

    if(!user){

      return res.status(400).json({
        message:'Incorrect Email'
      })
    }

    const isMatch =
      await bcrypt.compare(
        password,
        user.password
      )

    if(!isMatch){

      return res.status(400).json({
        message:'Incorrect Password'
      })
    }

    res.status(200).json({

      message:'Login Success',

      user:{

        username:user.username,
        email:user.email,
        phone:user.phone

      }

    })

  }

  catch(error){

    res.status(500).json({
      message:'Server Error'
    })

  }

})

export default router