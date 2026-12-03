import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListCustomEntityTypesResponseSchema, TagsMapSchema } from '../components'

export const postXAmzTargetAWSGlueListCustomEntityTypes = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.ListCustomEntityTypes',
    description: 'Lists all the custom patterns that have been created.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'Tags?': type(TagsMapSchema).and(type('unknown').describe('A list of key-value pair tags.')),
    }),
  )
  .output(ListCustomEntityTypesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
