import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  PutConfigurationAggregatorRequestSchema,
  PutConfigurationAggregatorResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServicePutConfigurationAggregatorRouter = t.router({
  postXAmzTargetStarlingDoveServicePutConfigurationAggregator: t.procedure
    .input(Schema.toStandardSchemaV1(PutConfigurationAggregatorRequestSchema))
    .output(Schema.toStandardSchemaV1(PutConfigurationAggregatorResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
