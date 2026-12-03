import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'TableName?': type(TableNameSchema).and(type('unknown').describe('The name of the table.')),
    }),
  )
  .output(ListContributorInsightsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
