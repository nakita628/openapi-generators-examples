import { initTRPC } from '@trpc/server'
import { vochseRouter } from './vochse'

const t = initTRPC.create()

export const appRouter = t.router({ vochse: vochseRouter })
