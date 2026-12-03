import { initTRPC } from '@trpc/server'
import { circuitsRouter } from './circuits'
import { dcimRouter } from './dcim'
import { extrasRouter } from './extras'
import { ipamRouter } from './ipam'
import { statusRouter } from './status'
import { tenancyRouter } from './tenancy'
import { usersRouter } from './users'
import { virtualizationRouter } from './virtualization'
import { wirelessRouter } from './wireless'

const t = initTRPC.create()

export const appRouter = t.router({
  circuits: circuitsRouter,
  dcim: dcimRouter,
  extras: extrasRouter,
  ipam: ipamRouter,
  status: statusRouter,
  tenancy: tenancyRouter,
  users: usersRouter,
  virtualization: virtualizationRouter,
  wireless: wirelessRouter,
})
