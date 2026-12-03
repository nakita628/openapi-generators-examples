import { initTRPC } from '@trpc/server'
import { info0JsonRouter } from './info0-json'
import { rootRouter } from './root'

const t = initTRPC.create()

export const appRouter = t.router({ info0Json: info0JsonRouter, root: rootRouter })
