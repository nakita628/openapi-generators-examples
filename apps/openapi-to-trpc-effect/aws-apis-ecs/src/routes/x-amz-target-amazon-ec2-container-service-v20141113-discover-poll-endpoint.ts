import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DiscoverPollEndpointRequestSchema,
  DiscoverPollEndpointResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113DiscoverPollEndpointRouter = t.router({
  postXAmzTargetAmazonEC2ContainerServiceV20141113DiscoverPollEndpoint: t.procedure
    .input(Schema.toStandardSchemaV1(DiscoverPollEndpointRequestSchema))
    .output(Schema.toStandardSchemaV1(DiscoverPollEndpointResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
