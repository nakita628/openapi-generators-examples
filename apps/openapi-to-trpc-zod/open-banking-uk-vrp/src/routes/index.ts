import { initTRPC } from '@trpc/server'
import { domesticVrpConsentsRouter } from './domestic-vrp-consents'
import { domesticVrpsRouter } from './domestic-vrps'

const t = initTRPC.create()

export const appRouter = t.router({
  domesticVrpConsents: domesticVrpConsentsRouter,
  domesticVrps: domesticVrpsRouter,
})
