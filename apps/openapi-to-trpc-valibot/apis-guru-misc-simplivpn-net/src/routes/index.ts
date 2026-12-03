import { initTRPC } from '@trpc/server'
import { disableUserRouter } from './disable-user'
import { enableUserRouter } from './enable-user'
import { loginRouter } from './login'
import { registerRouter } from './register'
import { serverSummariesRouter } from './server-summaries'
import { serversRouter } from './servers'
import { usernameAvailableRouter } from './username-available'

const t = initTRPC.create()

export const appRouter = t.router({
  disableUser: disableUserRouter,
  enableUser: enableUserRouter,
  login: loginRouter,
  register: registerRouter,
  serverSummaries: serverSummariesRouter,
  servers: serversRouter,
  usernameAvailable: usernameAvailableRouter,
})
