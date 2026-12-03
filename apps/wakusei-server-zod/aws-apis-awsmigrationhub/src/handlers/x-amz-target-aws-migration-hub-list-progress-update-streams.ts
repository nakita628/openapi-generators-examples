import { os } from '@orpc/server'
import * as z from 'zod'
import { ListProgressUpdateStreamsResultSchema } from '../components'

export const postXAmzTargetAWSMigrationHubListProgressUpdateStreams = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSMigrationHub.ListProgressUpdateStreams',
    description: 'Lists progress update streams associated with the user account making this call.',
    successDescription: 'Success',
  })
  .input(
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  )
  .output(ListProgressUpdateStreamsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
