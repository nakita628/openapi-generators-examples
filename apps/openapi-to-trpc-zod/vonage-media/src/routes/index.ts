import { initTRPC } from '@trpc/server'
import { rootRouter } from './root'
import { idRouter } from './id'

const t = initTRPC.create()

export const appRouter = t.router({ root: rootRouter, id: idRouter })
