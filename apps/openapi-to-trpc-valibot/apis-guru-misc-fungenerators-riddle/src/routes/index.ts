import { initTRPC } from '@trpc/server'
import { riddleRouter } from './riddle'

const t = initTRPC.create()

export const appRouter = t.router({ riddle: riddleRouter })
