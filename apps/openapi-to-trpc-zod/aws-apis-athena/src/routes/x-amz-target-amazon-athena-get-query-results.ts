import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetQueryResultsOutputSchema, QueryExecutionIdSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaGetQueryResultsRouter = t.router({
  postXAmzTargetAmazonAthenaGetQueryResults: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        QueryExecutionId: z.intersection(
          QueryExecutionIdSchema,
          z.any().meta({ description: 'The unique ID of the query execution.' }),
        ),
      }),
    )
    .output(GetQueryResultsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
