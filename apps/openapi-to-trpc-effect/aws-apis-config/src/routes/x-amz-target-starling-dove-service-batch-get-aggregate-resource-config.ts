import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  BatchGetAggregateResourceConfigRequestSchema,
  BatchGetAggregateResourceConfigResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceBatchGetAggregateResourceConfigRouter = t.router({
  postXAmzTargetStarlingDoveServiceBatchGetAggregateResourceConfig: t.procedure
    .input(Schema.toStandardSchemaV1(BatchGetAggregateResourceConfigRequestSchema))
    .output(Schema.toStandardSchemaV1(BatchGetAggregateResourceConfigResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
