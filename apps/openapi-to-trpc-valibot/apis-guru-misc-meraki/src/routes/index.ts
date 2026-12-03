import { initTRPC } from '@trpc/server'
import { devicesRouter } from './devices'
import { networksRouter } from './networks'
import { organizationsRouter } from './organizations'

const t = initTRPC.create()

export const appRouter = t.router({
  devices: devicesRouter,
  networks: networksRouter,
  organizations: organizationsRouter,
})
