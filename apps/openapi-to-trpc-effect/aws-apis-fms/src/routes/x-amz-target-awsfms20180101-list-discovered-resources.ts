import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ListDiscoveredResourcesRequestSchema,
  ListDiscoveredResourcesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSFMS20180101ListDiscoveredResourcesRouter = t.router({
  postXAmzTargetAWSFMS20180101ListDiscoveredResources: t.procedure
    .input(Schema.toStandardSchemaV1(ListDiscoveredResourcesRequestSchema))
    .output(Schema.toStandardSchemaV1(ListDiscoveredResourcesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
