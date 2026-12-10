import { Router } from 'express'
import { rateLimit } from 'express-rate-limit'


import validate from '../../middleware/validate.middleware.js'
import { loginSchema, registerSchema } from './auth.validation.js'
import { login, logout, register } from './auth.controller.js'
import authenticate from '../../middleware/authenticate.middleware.js'
import authorize from '../../middleware/authorize.middleware.js'

const authRoutes = Router()


const registrationLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    message: {
        success: false,
        message: "Too Many registration attempts"
    }
})

const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 20,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    skipSuccessfulRequests: true,
    message: {
        success: false,
        message: "Too many login attempts"

    }
})


authRoutes.post('/login', loginLimiter, validate(loginSchema), login)

authRoutes.post('/register', registrationLimiter, validate(registerSchema), register)

authRoutes.post('/logout', logout)


authRoutes.get('/test-auth', authenticate, (req, res) => {
    res.json({
        success: true,
        message: "Authentication successfull",
        data: req.user
    })
})





authRoutes.get('/test-admin', authenticate, authorize('admin'), (req, res) => {
    res.json({
        success: true,
        message: "admin access granted",
    })
})


export default authRoutes