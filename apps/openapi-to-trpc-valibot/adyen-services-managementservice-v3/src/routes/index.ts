import { initTRPC } from '@trpc/server'
import { companiesRouter } from './companies'
import { meRouter } from './me'
import { merchantsRouter } from './merchants'
import { storesRouter } from './stores'
import { terminalsRouter } from './terminals'

const t = initTRPC.create()

export const appRouter = t.router({
  companies: companiesRouter,
  me: meRouter,
  merchants: merchantsRouter,
  stores: storesRouter,
  terminals: terminalsRouter,
})
