import { initTRPC } from '@trpc/server'
import { tokenRouter } from './token'
import { logoutRouter } from './logout'
import { verifyRouter } from './verify'
import { authorizeRouter } from './authorize'
import { signupRouter } from './signup'
import { recoverRouter } from './recover'
import { resendRouter } from './resend'
import { magiclinkRouter } from './magiclink'
import { otpRouter } from './otp'
import { userRouter } from './user'
import { reauthenticateRouter } from './reauthenticate'
import { factorsRouter } from './factors'
import { callbackRouter } from './callback'
import { ssoRouter } from './sso'
import { samlRouter } from './saml'
import { inviteRouter } from './invite'
import { adminRouter } from './admin'
import { oauthRouter } from './oauth'
import { healthRouter } from './health'
import { settingsRouter } from './settings'

const t = initTRPC.create()

export const appRouter = t.router({
  token: tokenRouter,
  logout: logoutRouter,
  verify: verifyRouter,
  authorize: authorizeRouter,
  signup: signupRouter,
  recover: recoverRouter,
  resend: resendRouter,
  magiclink: magiclinkRouter,
  otp: otpRouter,
  user: userRouter,
  reauthenticate: reauthenticateRouter,
  factors: factorsRouter,
  callback: callbackRouter,
  sso: ssoRouter,
  saml: samlRouter,
  invite: inviteRouter,
  admin: adminRouter,
  oauth: oauthRouter,
  health: healthRouter,
  settings: settingsRouter,
})
