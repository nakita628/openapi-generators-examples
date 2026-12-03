import { initTRPC } from '@trpc/server'
import { circuitsRouter } from './circuits'
import { dcimRouter } from './dcim'
import { extrasRouter } from './extras'
import { ipamRouter } from './ipam'
import { secretsRouter } from './secrets'
import { tenancyRouter } from './tenancy'
import { virtualizationRouter } from './virtualization'

const t = initTRPC.create()

export const appRouter = t.router({
  circuits: circuitsRouter,
  dcim: dcimRouter,
  extras: extrasRouter,
  ipam: ipamRouter,
  secrets: secretsRouter,
  tenancy: tenancyRouter,
  virtualization: virtualizationRouter,
})
