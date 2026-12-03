import { os } from '@orpc/server'
import {
  DescribePredictorBacktestExportJobRequestSchema,
  DescribePredictorBacktestExportJobResponseSchema,
} from '../components'

export const postXAmzTargetAmazonForecastDescribePredictorBacktestExportJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonForecast.DescribePredictorBacktestExportJob',
    description:
      '<p>Describes a predictor backtest export job created using the <a>CreatePredictorBacktestExportJob</a> operation.</p> <p>In addition to listing the properties provided by the user in the <code>CreatePredictorBacktestExportJob</code> request, this operation lists the following properties:</p> <ul> <li> <p> <code>CreationTime</code> </p> </li> <li> <p> <code>LastModificationTime</code> </p> </li> <li> <p> <code>Status</code> </p> </li> <li> <p> <code>Message</code> (if an error occurred)</p> </li> </ul>',
    successDescription: 'Success',
  })
  .input(DescribePredictorBacktestExportJobRequestSchema)
  .output(DescribePredictorBacktestExportJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
