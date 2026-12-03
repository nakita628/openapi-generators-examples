import { initTRPC } from '@trpc/server'
import { petRouter } from './pet'

const t = initTRPC.create()

export const appRouter = t.router({ pet: petRouter })
