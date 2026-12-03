import { initTRPC } from '@trpc/server'
import { accountRouter } from './account'
import { apiRouter } from './api'
import { goRouter } from './go'
import { loginRouter } from './login'
import { whoisRouter } from './whois'

const t = initTRPC.create()

export const appRouter = t.router({
  account: accountRouter,
  api: apiRouter,
  go: goRouter,
  login: loginRouter,
  whois: whoisRouter,
})
