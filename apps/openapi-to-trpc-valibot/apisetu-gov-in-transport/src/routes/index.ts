import { initTRPC } from '@trpc/server'
import { drvlcRouter } from './drvlc'
import { fitcerRouter } from './fitcer'
import { rvcerRouter } from './rvcer'
import { vhinscRouter } from './vhinsc'
import { vhtaxRouter } from './vhtax'

const t = initTRPC.create()

export const appRouter = t.router({
  drvlc: drvlcRouter,
  fitcer: fitcerRouter,
  rvcer: rvcerRouter,
  vhinsc: vhinscRouter,
  vhtax: vhtaxRouter,
})
