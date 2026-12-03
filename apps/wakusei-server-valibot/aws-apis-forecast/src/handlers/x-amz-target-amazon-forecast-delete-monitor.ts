import { os } from '@orpc/server'
import { DeleteMonitorRequestSchema } from '../components'

export const postXAmzTargetAmazonForecastDeleteMonitor = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonForecast.DeleteMonitor',
    description:
      'Deletes a monitor resource. You can only delete a monitor resource with a status of <code>ACTIVE</code>, <code>ACTIVE_STOPPED</code>, <code>CREATE_FAILED</code>, or <code>CREATE_STOPPED</code>.',
    successDescription: 'Success',
  })
  .input(DeleteMonitorRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
