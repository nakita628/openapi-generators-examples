import { initTRPC } from '@trpc/server'
import { alarmsRouter } from './alarms'
import { detectorsRouter } from './detectors'
import { inputsRouter } from './inputs'

const t = initTRPC.create()

export const appRouter = t.router({
  alarms: alarmsRouter,
  detectors: detectorsRouter,
  inputs: inputsRouter,
})
