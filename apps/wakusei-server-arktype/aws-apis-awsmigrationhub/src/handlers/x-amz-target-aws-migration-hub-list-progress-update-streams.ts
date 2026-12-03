import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListProgressUpdateStreamsResultSchema } from '../components'

export const postXAmzTargetAWSMigrationHubListProgressUpdateStreams = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSMigrationHub.ListProgressUpdateStreams',
    description: 'Lists progress update streams associated with the user account making this call.',
    successDescription: 'Success',
  })
  .input(type({ 'MaxResults?': type('string'), 'NextToken?': type('string') }))
  .output(ListProgressUpdateStreamsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
