import { initTRPC } from '@trpc/server'
import { hpcerRouter } from './hpcer'
import { hscerRouter } from './hscer'
import { hsmgrRouter } from './hsmgr'
import { spcerRouter } from './spcer'
import { sscerRouter } from './sscer'

const t = initTRPC.create()

export const appRouter = t.router({
  hpcer: hpcerRouter,
  hscer: hscerRouter,
  hsmgr: hsmgrRouter,
  spcer: spcerRouter,
  sscer: sscerRouter,
})
