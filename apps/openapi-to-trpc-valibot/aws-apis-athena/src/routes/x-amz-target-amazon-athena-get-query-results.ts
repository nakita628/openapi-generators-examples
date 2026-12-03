import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetQueryResultsOutputSchema, QueryExecutionIdSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaGetQueryResultsRouter = t.router({
  postXAmzTargetAmazonAthenaGetQueryResults: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        QueryExecutionId: v.intersect([
          QueryExecutionIdSchema,
          v.pipe(v.any(), v.description('The unique ID of the query execution.')),
        ]),
      }),
    )
    .output(GetQueryResultsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
