import { os } from '@orpc/server'
import { UpdateScheduledQueryRequestSchema } from '../components'

export const postXAmzTargetTimestream20181101UpdateScheduledQuery = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Timestream_20181101.UpdateScheduledQuery',
    description: 'Update a scheduled query.',
    successDescription: 'Success',
  })
  .input(UpdateScheduledQueryRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
