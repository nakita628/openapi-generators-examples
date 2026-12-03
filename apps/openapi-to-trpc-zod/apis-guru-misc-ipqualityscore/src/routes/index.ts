import { initTRPC } from '@trpc/server'
import { jsonRouter } from './json'

const t = initTRPC.create()

export const appRouter = t.router({ json: jsonRouter })
