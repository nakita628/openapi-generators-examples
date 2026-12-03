import { initTRPC } from '@trpc/server'
import { thingsRouter } from './things'

const t = initTRPC.create()

export const appRouter = t.router({ things: thingsRouter })
