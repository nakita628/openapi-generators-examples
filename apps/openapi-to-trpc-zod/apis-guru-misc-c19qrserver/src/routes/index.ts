import { initTRPC } from '@trpc/server'
import { changePasswordRouter } from './change-password'
import { loginRouter } from './login'
import { logoutRouter } from './logout'
import { requestPasswordResetRouter } from './request-password-reset'
import { signinRouter } from './signin'
import { signinsRouter } from './signins'
import { userRouter } from './user'
import { usersRouter } from './users'
import { verifyPasswordChangeRouter } from './verify-password-change'

const t = initTRPC.create()

export const appRouter = t.router({
  changePassword: changePasswordRouter,
  login: loginRouter,
  logout: logoutRouter,
  requestPasswordReset: requestPasswordResetRouter,
  signin: signinRouter,
  signins: signinsRouter,
  user: userRouter,
  users: usersRouter,
  verifyPasswordChange: verifyPasswordChangeRouter,
})
