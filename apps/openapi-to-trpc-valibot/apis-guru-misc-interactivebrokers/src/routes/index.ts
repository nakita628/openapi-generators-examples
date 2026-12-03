import { initTRPC } from '@trpc/server'
import { accountsRouter } from './accounts'
import { marketdataRouter } from './marketdata'
import { oauthRouter } from './oauth'
import { secdefRouter } from './secdef'

const t = initTRPC.create()

export const appRouter = t.router({
  accounts: accountsRouter,
  marketdata: marketdataRouter,
  oauth: oauthRouter,
  secdef: secdefRouter,
})
