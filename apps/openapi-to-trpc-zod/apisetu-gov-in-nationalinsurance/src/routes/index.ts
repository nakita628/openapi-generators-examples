import { initTRPC } from '@trpc/server'
import { cripcRouter } from './cripc'
import { cvipcRouter } from './cvipc'
import { egipcRouter } from './egipc'
import { gicerRouter } from './gicer'
import { hlipcRouter } from './hlipc'
import { hmipcRouter } from './hmipc'
import { miipcRouter } from './miipc'
import { mripcRouter } from './mripc'
import { pripcRouter } from './pripc'
import { twipcRouter } from './twipc'

const t = initTRPC.create()

export const appRouter = t.router({
  cripc: cripcRouter,
  cvipc: cvipcRouter,
  egipc: egipcRouter,
  gicer: gicerRouter,
  hlipc: hlipcRouter,
  hmipc: hmipcRouter,
  miipc: miipcRouter,
  mripc: mripcRouter,
  pripc: pripcRouter,
  twipc: twipcRouter,
})
