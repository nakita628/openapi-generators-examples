import { initTRPC } from '@trpc/server'
import { agcerRouter } from './agcer'
import { bacerRouter } from './bacer'
import { bhcerRouter } from './bhcer'
import { chcerRouter } from './chcer'
import { dccerRouter } from './dccer'
import { ffcerRouter } from './ffcer'
import { incerRouter } from './incer'
import { lhcerRouter } from './lhcer'
import { mncerRouter } from './mncer'
import { obcerRouter } from './obcer'
import { psprtRouter } from './psprt'
import { racerRouter } from './racer'
import { rmcerRouter } from './rmcer'
import { shcerRouter } from './shcer'

const t = initTRPC.create()

export const appRouter = t.router({
  agcer: agcerRouter,
  bacer: bacerRouter,
  bhcer: bhcerRouter,
  chcer: chcerRouter,
  dccer: dccerRouter,
  ffcer: ffcerRouter,
  incer: incerRouter,
  lhcer: lhcerRouter,
  mncer: mncerRouter,
  obcer: obcerRouter,
  psprt: psprtRouter,
  racer: racerRouter,
  rmcer: rmcerRouter,
  shcer: shcerRouter,
})
