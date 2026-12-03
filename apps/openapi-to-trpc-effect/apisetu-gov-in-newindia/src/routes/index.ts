import { initTRPC } from '@trpc/server'
import { cripcRouter } from './cripc'
import { cvipcRouter } from './cvipc'
import { egipcRouter } from './egipc'
import { hlipcRouter } from './hlipc'
import { miipcRouter } from './miipc'
import { tripcRouter } from './tripc'
import { twipcRouter } from './twipc'

const t = initTRPC.create()

export const appRouter = t.router({
  cripc: cripcRouter,
  cvipc: cvipcRouter,
  egipc: egipcRouter,
  hlipc: hlipcRouter,
  miipc: miipcRouter,
  tripc: tripcRouter,
  twipc: twipcRouter,
})
