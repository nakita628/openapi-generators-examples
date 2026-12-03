import { initTRPC } from '@trpc/server'
import { helloRouter } from './hello'
import { readyRouter } from './ready'
import { tykRouter } from './tyk'
import { rootRouter } from './root'

const t = initTRPC.create()

export const appRouter = t.router({
  hello: helloRouter,
  ready: readyRouter,
  tyk: tykRouter,
  root: rootRouter,
})
