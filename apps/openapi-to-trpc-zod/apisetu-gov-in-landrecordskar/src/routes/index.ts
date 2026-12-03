import { initTRPC } from '@trpc/server'
import { cncerRouter } from './cncer'
import { mutanRouter } from './mutan'

const t = initTRPC.create()

export const appRouter = t.router({ cncer: cncerRouter, mutan: mutanRouter })
