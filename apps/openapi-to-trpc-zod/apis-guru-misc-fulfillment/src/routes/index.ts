import { initTRPC } from '@trpc/server'
import { accountingRouter } from './accounting'
import { inventoryRouter } from './inventory'
import { oauthRouter } from './oauth'
import { ordersRouter } from './orders'
import { returnsRouter } from './returns'
import { trackRouter } from './track'
import { usersRouter } from './users'

const t = initTRPC.create()

export const appRouter = t.router({
  accounting: accountingRouter,
  inventory: inventoryRouter,
  oauth: oauthRouter,
  orders: ordersRouter,
  returns: returnsRouter,
  track: trackRouter,
  users: usersRouter,
})
