import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListContributorInsightsOutputSchema, TableNameSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810ListContributorInsightsRouter = t.router({
  postXAmzTargetDynamoDB20120810ListContributorInsights: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        TableName: z
          .intersection(TableNameSchema, z.any().meta({ description: 'The name of the table.' }))
          .exactOptional(),
      }),
    )
    .output(ListContributorInsightsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
