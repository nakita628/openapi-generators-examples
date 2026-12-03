import { initTRPC } from '@trpc/server'
import { getstateabbreviationRouter } from './getstateabbreviation'

const t = initTRPC.create()

export const appRouter = t.router({ getstateabbreviation: getstateabbreviationRouter })
