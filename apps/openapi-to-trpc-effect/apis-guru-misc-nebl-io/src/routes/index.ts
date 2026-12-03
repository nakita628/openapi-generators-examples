import { initTRPC } from '@trpc/server'
import { rootRouter } from './root'
import { insRouter } from './ins'
import { ntp1Router } from './ntp1'
import { testnetRouter } from './testnet'

const t = initTRPC.create()

export const appRouter = t.router({
  root: rootRouter,
  ins: insRouter,
  ntp1: ntp1Router,
  testnet: testnetRouter,
})
