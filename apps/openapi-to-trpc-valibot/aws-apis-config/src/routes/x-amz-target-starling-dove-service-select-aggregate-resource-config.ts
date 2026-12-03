import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ConfigurationAggregatorNameSchema,
  ExpressionSchema,
  LimitSchema,
  SelectAggregateResourceConfigResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceSelectAggregateResourceConfigRouter = t.router({
  postXAmzTargetStarlingDoveServiceSelectAggregateResourceConfig: t.procedure
    .input(
      v.object({
        Limit: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Expression: v.intersect([
          ExpressionSchema,
          v.pipe(v.any(), v.description('The SQL query SELECT command. ')),
        ]),
        ConfigurationAggregatorName: v.intersect([
          ConfigurationAggregatorNameSchema,
          v.pipe(v.any(), v.description('The name of the configuration aggregator.')),
        ]),
        MaxResults: v.optional(
          v.intersect([
            LimitSchema,
            v.pipe(
              v.any(),
              v.description(
                'The maximum number of query results returned on each page. Config also allows the Limit request parameter.',
              ),
            ),
          ]),
        ),
      }),
    )
    .output(SelectAggregateResourceConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
