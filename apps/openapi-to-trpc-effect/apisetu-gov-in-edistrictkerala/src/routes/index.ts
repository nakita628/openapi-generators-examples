import { initTRPC } from '@trpc/server'
import { cmcerRouter } from './cmcer'
import { cncerRouter } from './cncer'
import { ctcerRouter } from './ctcer'
import { dmcerRouter } from './dmcer'
import { dpcerRouter } from './dpcer'
import { dscerRouter } from './dscer'
import { fmcerRouter } from './fmcer'
import { idcerRouter } from './idcer'
import { imcerRouter } from './imcer'
import { incerRouter } from './incer'
import { lfcerRouter } from './lfcer'
import { lhcerRouter } from './lhcer'
import { locerRouter } from './locer'
import { mncerRouter } from './mncer'
import { nrcerRouter } from './nrcer'
import { ntcerRouter } from './ntcer'
import { oscerRouter } from './oscer'
import { pncerRouter } from './pncer'
import { pscerRouter } from './pscer'
import { rlcerRouter } from './rlcer'
import { rscerRouter } from './rscer'
import { slcerRouter } from './slcer'
import { vlcerRouter } from './vlcer'
import { wwcerRouter } from './wwcer'

const t = initTRPC.create()

export const appRouter = t.router({
  cmcer: cmcerRouter,
  cncer: cncerRouter,
  ctcer: ctcerRouter,
  dmcer: dmcerRouter,
  dpcer: dpcerRouter,
  dscer: dscerRouter,
  fmcer: fmcerRouter,
  idcer: idcerRouter,
  imcer: imcerRouter,
  incer: incerRouter,
  lfcer: lfcerRouter,
  lhcer: lhcerRouter,
  locer: locerRouter,
  mncer: mncerRouter,
  nrcer: nrcerRouter,
  ntcer: ntcerRouter,
  oscer: oscerRouter,
  pncer: pncerRouter,
  pscer: pscerRouter,
  rlcer: rlcerRouter,
  rscer: rscerRouter,
  slcer: slcerRouter,
  vlcer: vlcerRouter,
  wwcer: wwcerRouter,
})
