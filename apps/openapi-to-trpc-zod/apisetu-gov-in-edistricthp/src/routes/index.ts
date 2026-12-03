import { initTRPC } from '@trpc/server'
import { aecmwRouter } from './aecmw'
import { aemtwRouter } from './aemtw'
import { agcerRouter } from './agcer'
import { alimwRouter } from './alimw'
import { arcmwRouter } from './arcmw'
import { armtwRouter } from './armtw'
import { bacerRouter } from './bacer'
import { bhcerRouter } from './bhcer'
import { bpcrdRouter } from './bpcrd'
import { btcerRouter } from './btcer'
import { cecerRouter } from './cecer'
import { chcerRouter } from './chcer'
import { clcerRouter } from './clcer'
import { coprgRouter } from './coprg'
import { dccerRouter } from './dccer'
import { dmcerRouter } from './dmcer'
import { dpicrRouter } from './dpicr'
import { dtcerRouter } from './dtcer'
import { ercerRouter } from './ercer'
import { ffcerRouter } from './ffcer'
import { igcerRouter } from './igcer'
import { incerRouter } from './incer'
import { lhcerRouter } from './lhcer'
import { mncerRouter } from './mncer'
import { mnrgaRouter } from './mnrga'
import { obcerRouter } from './obcer'
import { racerRouter } from './racer'
import { rmcerRouter } from './rmcer'
import { secerRouter } from './secer'
import { shcerRouter } from './shcer'
import { sicrdRouter } from './sicrd'
import { srcerRouter } from './srcer'

const t = initTRPC.create()

export const appRouter = t.router({
  aecmw: aecmwRouter,
  aemtw: aemtwRouter,
  agcer: agcerRouter,
  alimw: alimwRouter,
  arcmw: arcmwRouter,
  armtw: armtwRouter,
  bacer: bacerRouter,
  bhcer: bhcerRouter,
  bpcrd: bpcrdRouter,
  btcer: btcerRouter,
  cecer: cecerRouter,
  chcer: chcerRouter,
  clcer: clcerRouter,
  coprg: coprgRouter,
  dccer: dccerRouter,
  dmcer: dmcerRouter,
  dpicr: dpicrRouter,
  dtcer: dtcerRouter,
  ercer: ercerRouter,
  ffcer: ffcerRouter,
  igcer: igcerRouter,
  incer: incerRouter,
  lhcer: lhcerRouter,
  mncer: mncerRouter,
  mnrga: mnrgaRouter,
  obcer: obcerRouter,
  racer: racerRouter,
  rmcer: rmcerRouter,
  secer: secerRouter,
  shcer: shcerRouter,
  sicrd: sicrdRouter,
  srcer: srcerRouter,
})
