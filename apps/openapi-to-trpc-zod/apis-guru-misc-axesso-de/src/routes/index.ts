import { initTRPC } from '@trpc/server'
import { amzRouter } from './amz'

const t = initTRPC.create()

export const appRouter = t.router({ amz: amzRouter })
