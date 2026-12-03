import { initTRPC, TRPCError } from '@trpc/server'
import {
  ListDiscoveredResourcesRequestSchema,
  ListDiscoveredResourcesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSFMS20180101ListDiscoveredResourcesRouter = t.router({
  postXAmzTargetAWSFMS20180101ListDiscoveredResources: t.procedure
    .input(ListDiscoveredResourcesRequestSchema)
    .output(ListDiscoveredResourcesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
