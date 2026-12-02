import jwt from 'jsonwebtoken'

export default function AuthUser(req, res, next) {
    console.log('inside auth')
    const authToken = req.headers.authorization || req.headers
    if (!authToken) {
        return res.json({ message: 'user not Authenticated or Logged In to perform Action.' })
    }

    try {
        const tokenVerify = jwt.verify(authToken, 'lovey')
        req.body.userId = tokenVerify.user._id
        next()
    } catch (error) {
        res.json({ message: error.message, success: false })
        console.log(error)
    }

}  