import { initTRPC } from '@trpc/server'
import { hscerRouter } from './hscer'
import { hsmgrRouter } from './hsmgr'
import { sscerRouter } from './sscer'

const t = initTRPC.create()

export const appRouter = t.router({ hscer: hscerRouter, hsmgr: hsmgrRouter, sscer: sscerRouter })
