import { initTRPC } from '@trpc/server'
import { cripcRouter } from './cripc'
import { cvipcRouter } from './cvipc'
import { egipcRouter } from './egipc'
import { hlipcRouter } from './hlipc'
import { hmipcRouter } from './hmipc'
import { mripcRouter } from './mripc'
import { podocRouter } from './podoc'
import { pripcRouter } from './pripc'
import { tripcRouter } from './tripc'
import { twipcRouter } from './twipc'

const t = initTRPC.create()

export const appRouter = t.router({
  cripc: cripcRouter,
  cvipc: cvipcRouter,
  egipc: egipcRouter,
  hlipc: hlipcRouter,
  hmipc: hmipcRouter,
  mripc: mripcRouter,
  podoc: podocRouter,
  pripc: pripcRouter,
  tripc: tripcRouter,
  twipc: twipcRouter,
})
