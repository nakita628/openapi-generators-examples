import { initTRPC } from '@trpc/server'
import { instancesRouter } from './instances'
import { orgStackRegionsRouter } from './org-stack-regions'
import { orgsRouter } from './orgs'
import { pluginsMarketplaceRouter } from './plugins-marketplace'
import { pluginsRouter } from './plugins'
import { stackRegionsRouter } from './stack-regions'
import { v1Router } from './v1'

const t = initTRPC.create()

export const appRouter = t.router({
  instances: instancesRouter,
  orgStackRegions: orgStackRegionsRouter,
  orgs: orgsRouter,
  pluginsMarketplace: pluginsMarketplaceRouter,
  plugins: pluginsRouter,
  stackRegions: stackRegionsRouter,
  v1: v1Router,
})
