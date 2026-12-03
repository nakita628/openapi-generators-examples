import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListProgressUpdateStreamsResultSchema } from '../components'

export const postXAmzTargetAWSMigrationHubListProgressUpdateStreams = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSMigrationHub.ListProgressUpdateStreams',
    description: 'Lists progress update streams associated with the user account making this call.',
    successDescription: 'Success',
  })
  .input(v.object({ MaxResults: v.optional(v.string()), NextToken: v.optional(v.string()) }))
  .output(ListProgressUpdateStreamsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
