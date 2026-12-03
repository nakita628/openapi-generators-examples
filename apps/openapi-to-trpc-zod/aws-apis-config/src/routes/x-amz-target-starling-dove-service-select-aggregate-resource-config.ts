import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        Limit: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Expression: z.intersection(
          ExpressionSchema,
          z.any().meta({ description: 'The SQL query SELECT command. ' }),
        ),
        ConfigurationAggregatorName: z.intersection(
          ConfigurationAggregatorNameSchema,
          z.any().meta({ description: 'The name of the configuration aggregator.' }),
        ),
        MaxResults: z
          .intersection(
            LimitSchema,
            z
              .any()
              .meta({
                description:
                  'The maximum number of query results returned on each page. Config also allows the Limit request parameter.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(SelectAggregateResourceConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
