import { initTRPC } from '@trpc/server'
import { ordersRouter } from './orders'
import { outpostsRouter } from './outposts'
import { sitesRouter } from './sites'
import { catalogRouter } from './catalog'
import { connectionsRouter } from './connections'
import { listOrdersRouter } from './list-orders'
import { tagsRouter } from './tags'

const t = initTRPC.create()

export const appRouter = t.router({
  orders: ordersRouter,
  outposts: outpostsRouter,
  sites: sitesRouter,
  catalog: catalogRouter,
  connections: connectionsRouter,
  listOrders: listOrdersRouter,
  tags: tagsRouter,
})
