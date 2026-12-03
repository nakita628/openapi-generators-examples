import { initTRPC } from '@trpc/server'
import { administeredRouter } from './administered'
import { devicesRouter } from './devices'
import { networksRouter } from './networks'
import { organizationsRouter } from './organizations'

const t = initTRPC.create()

export const appRouter = t.router({
  administered: administeredRouter,
  devices: devicesRouter,
  networks: networksRouter,
  organizations: organizationsRouter,
})
