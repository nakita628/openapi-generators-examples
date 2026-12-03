import { os } from '@orpc/server'
import { DeleteForecastExportJobRequestSchema } from '../components'

export const postXAmzTargetAmazonForecastDeleteForecastExportJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonForecast.DeleteForecastExportJob',
    description:
      'Deletes a forecast export job created using the <a>CreateForecastExportJob</a> operation. You can delete only export jobs that have a status of <code>ACTIVE</code> or <code>CREATE_FAILED</code>. To get the status, use the <a>DescribeForecastExportJob</a> operation.',
    successDescription: 'Success',
  })
  .input(DeleteForecastExportJobRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
