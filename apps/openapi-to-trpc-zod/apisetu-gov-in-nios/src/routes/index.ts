import { initTRPC } from '@trpc/server'
import { hscerRouter } from './hscer'
import { hsmgrRouter } from './hsmgr'
import { hvcerRouter } from './hvcer'
import { sscerRouter } from './sscer'
import { ssmgrRouter } from './ssmgr'
import { svcerRouter } from './svcer'

const t = initTRPC.create()

export const appRouter = t.router({
  hscer: hscerRouter,
  hsmgr: hsmgrRouter,
  hvcer: hvcerRouter,
  sscer: sscerRouter,
  ssmgr: ssmgrRouter,
  svcer: svcerRouter,
})
