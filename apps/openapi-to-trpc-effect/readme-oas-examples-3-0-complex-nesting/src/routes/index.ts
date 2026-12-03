import { initTRPC } from '@trpc/server'
import { anythingRouter } from './anything'
import { topLevelObjectRouter } from './top-level-object'
import { multischemaRouter } from './multischema'

const t = initTRPC.create()

export const appRouter = t.router({
  anything: anythingRouter,
  topLevelObject: topLevelObjectRouter,
  multischema: multischemaRouter,
})
