import { initTRPC } from '@trpc/server'
import { appsRouter } from './apps'
import { changepasswordRouter } from './changepassword'
import { loginRouter } from './login'
import { logoutRouter } from './logout'
import { meRouter } from './me'
import { pingRouter } from './ping'
import { refreshRouter } from './refresh'
import { registerRouter } from './register'
import { sendpasswordRouter } from './sendpassword'
import { servicesRouter } from './services'

const t = initTRPC.create()

export const appRouter = t.router({
  apps: appsRouter,
  changepassword: changepasswordRouter,
  login: loginRouter,
  logout: logoutRouter,
  me: meRouter,
  ping: pingRouter,
  refresh: refreshRouter,
  register: registerRouter,
  sendpassword: sendpasswordRouter,
  services: servicesRouter,
})
