import { initTRPC } from '@trpc/server'
import { chcerRouter } from './chcer'
import { dncerRouter } from './dncer'
import { dpcerRouter } from './dpcer'
import { fslcsRouter } from './fslcs'
import { grredRouter } from './grred'
import { incerRouter } from './incer'
import { isoalRouter } from './isoal'
import { lvcerRouter } from './lvcer'
import { malcsRouter } from './malcs'
import { mpkbyRouter } from './mpkby'
import { obcerRouter } from './obcer'
import { ritinRouter } from './ritin'
import { rmcerRouter } from './rmcer'
import { rscerRouter } from './rscer'
import { shcerRouter } from './shcer'
import { smcerRouter } from './smcer'
import { sslcsRouter } from './sslcs'
import { vrwmiRouter } from './vrwmi'

const t = initTRPC.create()

export const appRouter = t.router({
  chcer: chcerRouter,
  dncer: dncerRouter,
  dpcer: dpcerRouter,
  fslcs: fslcsRouter,
  grred: grredRouter,
  incer: incerRouter,
  isoal: isoalRouter,
  lvcer: lvcerRouter,
  malcs: malcsRouter,
  mpkby: mpkbyRouter,
  obcer: obcerRouter,
  ritin: ritinRouter,
  rmcer: rmcerRouter,
  rscer: rscerRouter,
  shcer: shcerRouter,
  smcer: smcerRouter,
  sslcs: sslcsRouter,
  vrwmi: vrwmiRouter,
})
