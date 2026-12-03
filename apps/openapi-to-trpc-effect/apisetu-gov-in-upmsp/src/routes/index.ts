import { initTRPC } from '@trpc/server'
import { hscerRouter } from './hscer'
import { sscerRouter } from './sscer'

const t = initTRPC.create()

export const appRouter = t.router({ hscer: hscerRouter, sscer: sscerRouter })
