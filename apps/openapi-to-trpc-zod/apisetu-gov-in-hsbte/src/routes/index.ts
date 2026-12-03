import { initTRPC } from '@trpc/server'
import { dgmstRouter } from './dgmst'

const t = initTRPC.create()

export const appRouter = t.router({ dgmst: dgmstRouter })
