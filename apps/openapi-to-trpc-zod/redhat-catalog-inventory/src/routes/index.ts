import { initTRPC } from '@trpc/server'
import { graphqlRouter } from './graphql'
import { openapiJsonRouter } from './openapi-json'
import { serviceCredentialTypesRouter } from './service-credential-types'
import { serviceCredentialsRouter } from './service-credentials'
import { serviceInstancesRouter } from './service-instances'
import { serviceInventoriesRouter } from './service-inventories'
import { serviceOfferingNodesRouter } from './service-offering-nodes'
import { serviceOfferingsRouter } from './service-offerings'
import { servicePlansRouter } from './service-plans'
import { sourcesRouter } from './sources'
import { tagsRouter } from './tags'
import { tasksRouter } from './tasks'

const t = initTRPC.create()

export const appRouter = t.router({
  graphql: graphqlRouter,
  openapiJson: openapiJsonRouter,
  serviceCredentialTypes: serviceCredentialTypesRouter,
  serviceCredentials: serviceCredentialsRouter,
  serviceInstances: serviceInstancesRouter,
  serviceInventories: serviceInventoriesRouter,
  serviceOfferingNodes: serviceOfferingNodesRouter,
  serviceOfferings: serviceOfferingsRouter,
  servicePlans: servicePlansRouter,
  sources: sourcesRouter,
  tags: tagsRouter,
  tasks: tasksRouter,
})
