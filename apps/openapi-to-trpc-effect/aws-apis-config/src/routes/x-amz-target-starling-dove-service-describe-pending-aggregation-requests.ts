import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribePendingAggregationRequestsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDescribePendingAggregationRequestsRouter = t.router({
  postXAmzTargetStarlingDoveServiceDescribePendingAggregationRequests: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Limit: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribePendingAggregationRequestsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
