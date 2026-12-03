import { initTRPC } from '@trpc/server'
import { apiRouter } from './api'
import { loginRouter } from './login'
import { resetPasswordRouter } from './reset-password'
import { logoutRouter } from './logout'
import { feedRouter } from './feed'
import { pingRouter } from './ping'
import { loggedoutRouter } from './loggedout'
import { contentRouter } from './content'
import { rootRouter } from './root'

const t = initTRPC.create()

export const appRouter = t.router({
  api: apiRouter,
  login: loginRouter,
  resetPassword: resetPasswordRouter,
  logout: logoutRouter,
  feed: feedRouter,
  ping: pingRouter,
  loggedout: loggedoutRouter,
  content: contentRouter,
  root: rootRouter,
})
