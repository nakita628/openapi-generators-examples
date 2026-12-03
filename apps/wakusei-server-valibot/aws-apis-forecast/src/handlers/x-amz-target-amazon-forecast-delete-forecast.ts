import { os } from '@orpc/server'
import { DeleteForecastRequestSchema } from '../components'

export const postXAmzTargetAmazonForecastDeleteForecast = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonForecast.DeleteForecast',
    description:
      "<p>Deletes a forecast created using the <a>CreateForecast</a> operation. You can delete only forecasts that have a status of <code>ACTIVE</code> or <code>CREATE_FAILED</code>. To get the status, use the <a>DescribeForecast</a> operation.</p> <p>You can't delete a forecast while it is being exported. After a forecast is deleted, you can no longer query the forecast.</p>",
    successDescription: 'Success',
  })
  .input(DeleteForecastRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
