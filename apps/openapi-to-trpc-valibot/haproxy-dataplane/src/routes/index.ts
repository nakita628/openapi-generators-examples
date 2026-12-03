import { initTRPC } from '@trpc/server'
import { rootRouter } from './root'
import { healthRouter } from './health'
import { infoRouter } from './info'
import { serviceDiscoveryRouter } from './service-discovery'
import { servicesRouter } from './services'
import { specificationRouter } from './specification'
import { specificationOpenapiv3Router } from './specification-openapiv3'

const t = initTRPC.create()

export const appRouter = t.router({
  root: rootRouter,
  health: healthRouter,
  info: infoRouter,
  serviceDiscovery: serviceDiscoveryRouter,
  services: servicesRouter,
  specification: specificationRouter,
  specificationOpenapiv3: specificationOpenapiv3Router,
})
