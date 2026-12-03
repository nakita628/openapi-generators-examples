import { initTRPC } from '@trpc/server'
import { sqlRouter } from './sql'

const t = initTRPC.create()

export const appRouter = t.router({ sql: sqlRouter })
