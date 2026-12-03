import { initTRPC } from '@trpc/server'
import { petsRouter } from './pets'
import { anythingRouter } from './anything'
import { anyOfWithTypeRouter } from './any-of-with-type'
import { oneOfComplexRouter } from './one-of-complex'
import { oneOfWithTypeRouter } from './one-of-with-type'

const t = initTRPC.create()

export const appRouter = t.router({
  pets: petsRouter,
  anything: anythingRouter,
  anyOfWithType: anyOfWithTypeRouter,
  oneOfComplex: oneOfComplexRouter,
  oneOfWithType: oneOfWithTypeRouter,
})
