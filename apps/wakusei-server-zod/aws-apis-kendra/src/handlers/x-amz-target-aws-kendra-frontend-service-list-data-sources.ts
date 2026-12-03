import { os } from '@orpc/server'
import * as z from 'zod'
import { IndexIdSchema, ListDataSourcesResponseSchema } from '../components'

export const postXAmzTargetAWSKendraFrontendServiceListDataSources = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSKendraFrontendService.ListDataSources',
    description: 'Lists the data source connectors that you have created.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      IndexId: z.intersection(
        IndexIdSchema,
        z
          .any()
          .meta({
            description:
              'The identifier of the index used with one or more data source connectors.',
          }),
      ),
    }),
  )
  .output(ListDataSourcesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
