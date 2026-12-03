import { os } from '@orpc/server'
import { type } from 'arktype'
import { IndexIdSchema, ListDataSourcesResponseSchema } from '../components'

export const postXAmzTargetAWSKendraFrontendServiceListDataSources = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSKendraFrontendService.ListDataSources',
    description: 'Lists the data source connectors that you have created.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      IndexId: type(IndexIdSchema).and(
        type('unknown').describe(
          'The identifier of the index used with one or more data source connectors.',
        ),
      ),
    }),
  )
  .output(ListDataSourcesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
