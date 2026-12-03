import { os } from '@orpc/server'
import { type } from 'arktype'
import { GetClassifiersResponseSchema } from '../components'

export const postXAmzTargetAWSGlueGetClassifiers = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.GetClassifiers',
    description: 'Lists all classifier objects in the Data Catalog.',
    successDescription: 'Success',
  })
  .input(type({ 'MaxResults?': type('string'), 'NextToken?': type('string') }))
  .output(GetClassifiersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
