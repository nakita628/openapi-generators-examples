import { initTRPC } from '@trpc/server'
import { kecerRouter } from './kecer'
import { tapcnRouter } from './tapcn'
import { tdlcsRouter } from './tdlcs'
import { ugdcnRouter } from './ugdcn'

const t = initTRPC.create()

export const appRouter = t.router({
  kecer: kecerRouter,
  tapcn: tapcnRouter,
  tdlcs: tdlcsRouter,
  ugdcn: ugdcnRouter,
})
