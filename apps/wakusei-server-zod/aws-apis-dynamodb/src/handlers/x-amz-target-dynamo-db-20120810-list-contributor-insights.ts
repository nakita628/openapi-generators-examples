import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      TableName: z
        .intersection(TableNameSchema, z.any().meta({ description: 'The name of the table.' }))
        .exactOptional(),
    }),
  )
  .output(ListContributorInsightsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
