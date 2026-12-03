import { os } from '@orpc/server'
import { DeletePredictorBacktestExportJobRequestSchema } from '../components'

export const postXAmzTargetAmazonForecastDeletePredictorBacktestExportJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonForecast.DeletePredictorBacktestExportJob',
    description: 'Deletes a predictor backtest export job.',
    successDescription: 'Success',
  })
  .input(DeletePredictorBacktestExportJobRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
