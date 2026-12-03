import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeAggregationAuthorizationsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDescribeAggregationAuthorizationsRouter = t.router({
  postXAmzTargetStarlingDoveServiceDescribeAggregationAuthorizations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Limit: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeAggregationAuthorizationsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
