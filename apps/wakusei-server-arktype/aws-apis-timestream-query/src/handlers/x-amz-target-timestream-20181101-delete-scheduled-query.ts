import { os } from '@orpc/server'
import { DeleteScheduledQueryRequestSchema } from '../components'

export const postXAmzTargetTimestream20181101DeleteScheduledQuery = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Timestream_20181101.DeleteScheduledQuery',
    description: 'Deletes a given scheduled query. This is an irreversible operation. ',
    successDescription: 'Success',
  })
  .input(DeleteScheduledQueryRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
