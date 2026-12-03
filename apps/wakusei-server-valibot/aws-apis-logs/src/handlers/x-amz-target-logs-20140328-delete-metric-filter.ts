import { os } from '@orpc/server'
import { DeleteMetricFilterRequestSchema } from '../components'

export const postXAmzTargetLogs20140328DeleteMetricFilter = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Logs_20140328.DeleteMetricFilter',
    description: 'Deletes the specified metric filter.',
    successDescription: 'Success',
  })
  .input(DeleteMetricFilterRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
