import { initTRPC } from '@trpc/server'
import { namesRouter } from './names'

const t = initTRPC.create()

export const appRouter = t.router({ names: namesRouter })
