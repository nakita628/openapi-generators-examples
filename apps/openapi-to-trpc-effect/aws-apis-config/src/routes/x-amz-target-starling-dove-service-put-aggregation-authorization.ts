import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  PutAggregationAuthorizationRequestSchema,
  PutAggregationAuthorizationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServicePutAggregationAuthorizationRouter = t.router({
  postXAmzTargetStarlingDoveServicePutAggregationAuthorization: t.procedure
    .input(Schema.toStandardSchemaV1(PutAggregationAuthorizationRequestSchema))
    .output(Schema.toStandardSchemaV1(PutAggregationAuthorizationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
