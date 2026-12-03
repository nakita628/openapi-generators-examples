import { initTRPC } from '@trpc/server'
import { appkeyRouter } from './appkey'
import { authenticationRouter } from './authentication'
import { authkeyRouter } from './authkey'
import { kkidRouter } from './kkid'

const t = initTRPC.create()

export const appRouter = t.router({
  appkey: appkeyRouter,
  authentication: authenticationRouter,
  authkey: authkeyRouter,
  kkid: kkidRouter,
})
