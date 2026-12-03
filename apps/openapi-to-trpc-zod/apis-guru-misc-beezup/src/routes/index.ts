import { initTRPC } from '@trpc/server'
import { ordersRouter } from './orders'
import { v2Router } from './v2'

const t = initTRPC.create()

export const appRouter = t.router({ orders: ordersRouter, v2: v2Router })
