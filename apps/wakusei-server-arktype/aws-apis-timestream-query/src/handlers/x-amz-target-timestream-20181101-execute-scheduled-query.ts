import { os } from '@orpc/server'
import { ExecuteScheduledQueryRequestSchema } from '../components'

export const postXAmzTargetTimestream20181101ExecuteScheduledQuery = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Timestream_20181101.ExecuteScheduledQuery',
    description: ' You can use this API to run a scheduled query manually. ',
    successDescription: 'Success',
  })
  .input(ExecuteScheduledQueryRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
