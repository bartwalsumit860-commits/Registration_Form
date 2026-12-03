import express from 'express'
import { submitForm } from '../controller/userController.js'

const router = express.Router()

router.route('/submit').post(submitForm)

export default router