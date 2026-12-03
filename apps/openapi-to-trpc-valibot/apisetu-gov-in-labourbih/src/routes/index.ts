import { initTRPC } from '@trpc/server'
import { alimwRouter } from './alimw'
import { alsblRouter } from './alsbl'
import { alsfcRouter } from './alsfc'
import { apptuRouter } from './apptu'
import { clcerRouter } from './clcer'
import { nooclRouter } from './noocl'
import { srcerRouter } from './srcer'

const t = initTRPC.create()

export const appRouter = t.router({
  alimw: alimwRouter,
  alsbl: alsblRouter,
  alsfc: alsfcRouter,
  apptu: apptuRouter,
  clcer: clcerRouter,
  noocl: nooclRouter,
  srcer: srcerRouter,
})
