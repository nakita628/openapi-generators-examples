import { os } from '@orpc/server'
import { DeleteWhatIfForecastRequestSchema } from '../components'

export const postXAmzTargetAmazonForecastDeleteWhatIfForecast = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonForecast.DeleteWhatIfForecast',
    description:
      "<p>Deletes a what-if forecast created using the <a>CreateWhatIfForecast</a> operation. You can delete only what-if forecasts that have a status of <code>ACTIVE</code> or <code>CREATE_FAILED</code>. To get the status, use the <a>DescribeWhatIfForecast</a> operation. </p> <p>You can't delete a what-if forecast while it is being exported. After a what-if forecast is deleted, you can no longer query the what-if analysis.</p>",
    successDescription: 'Success',
  })
  .input(DeleteWhatIfForecastRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
