import { os } from '@orpc/server'
import { DeleteWhatIfForecastExportRequestSchema } from '../components'

export const postXAmzTargetAmazonForecastDeleteWhatIfForecastExport = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonForecast.DeleteWhatIfForecastExport',
    description:
      'Deletes a what-if forecast export created using the <a>CreateWhatIfForecastExport</a> operation. You can delete only what-if forecast exports that have a status of <code>ACTIVE</code> or <code>CREATE_FAILED</code>. To get the status, use the <a>DescribeWhatIfForecastExport</a> operation. ',
    successDescription: 'Success',
  })
  .input(DeleteWhatIfForecastExportRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
