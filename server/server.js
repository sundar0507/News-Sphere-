import express from 'express'
import mongoose from 'mongoose'
import cors from 'cors'
import dotenv from 'dotenv'

import userRoutes from './routes/userRoutes.js'

dotenv.config()

const app = express()

app.use(cors())

app.use(express.json())

/* ROUTES */

app.use('/api/users', userRoutes)

/* MONGODB */

mongoose.connect(
  'mongodb://127.0.0.1:27017/newsSphereDB'
)

.then(() => {

  console.log('MongoDB Connected')

})

.catch((error) => {

  console.log(error)

})

/* SERVER */

app.listen(5000, () => {

  console.log(
    'Server Running on Port 5000'
  )

})