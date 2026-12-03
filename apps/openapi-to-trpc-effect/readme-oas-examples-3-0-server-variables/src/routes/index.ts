import { initTRPC } from '@trpc/server'
import { globalRouter } from './global'
import { operationRouter } from './operation'
import { pathRouter } from './path'
import { comboRouter } from './combo'

const t = initTRPC.create()

export const appRouter = t.router({
  global: globalRouter,
  operation: operationRouter,
  path: pathRouter,
  combo: comboRouter,
})
