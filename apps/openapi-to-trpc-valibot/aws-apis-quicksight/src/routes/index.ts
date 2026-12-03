import { initTRPC } from '@trpc/server'
import { accountsRouter } from './accounts'
import { accountRouter } from './account'
import { resourcesRouter } from './resources'

const t = initTRPC.create()

export const appRouter = t.router({
  accounts: accountsRouter,
  account: accountRouter,
  resources: resourcesRouter,
})
