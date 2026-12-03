import { initTRPC } from '@trpc/server'
import { apiRouter } from './api'
import { loginRouter } from './login'
import { logoutRouter } from './logout'
import { rootRouter } from './root'
import { pingRouter } from './ping'
import { contentRouter } from './content'

const t = initTRPC.create()

export const appRouter = t.router({
  api: apiRouter,
  login: loginRouter,
  logout: logoutRouter,
  root: rootRouter,
  ping: pingRouter,
  content: contentRouter,
})
