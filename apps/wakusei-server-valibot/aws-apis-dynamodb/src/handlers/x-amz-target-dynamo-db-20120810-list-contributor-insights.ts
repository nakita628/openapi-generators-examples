import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListContributorInsightsOutputSchema, TableNameSchema } from '../components'

export const postXAmzTargetDynamoDB20120810ListContributorInsights = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DynamoDB_20120810.ListContributorInsights',
    description:
      'Returns a list of ContributorInsightsSummary for a table and all its global secondary indexes.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      TableName: v.optional(
        v.intersect([TableNameSchema, v.pipe(v.any(), v.description('The name of the table.'))]),
      ),
    }),
  )
  .output(ListContributorInsightsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
