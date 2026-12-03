import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListContributorInsightsOutputSchema, TableNameSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810ListContributorInsightsRouter = t.router({
  postXAmzTargetDynamoDB20120810ListContributorInsights: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          TableName: v.intersect([
            TableNameSchema,
            v.pipe(v.any(), v.description('The name of the table.')),
          ]),
        }),
      ),
    )
    .output(ListContributorInsightsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
