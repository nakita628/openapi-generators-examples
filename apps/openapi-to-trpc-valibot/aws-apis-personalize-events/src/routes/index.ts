import { initTRPC } from '@trpc/server'
import { eventsRouter } from './events'
import { itemsRouter } from './items'
import { usersRouter } from './users'

const t = initTRPC.create()

export const appRouter = t.router({ events: eventsRouter, items: itemsRouter, users: usersRouter })
