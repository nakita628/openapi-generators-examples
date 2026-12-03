import { os } from '@orpc/server'
import * as v from 'valibot'
import { IndexIdSchema, ListDataSourcesResponseSchema } from '../components'

export const postXAmzTargetAWSKendraFrontendServiceListDataSources = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSKendraFrontendService.ListDataSources',
    description: 'Lists the data source connectors that you have created.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      IndexId: v.intersect([
        IndexIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of the index used with one or more data source connectors.',
          ),
        ),
      ]),
    }),
  )
  .output(ListDataSourcesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
