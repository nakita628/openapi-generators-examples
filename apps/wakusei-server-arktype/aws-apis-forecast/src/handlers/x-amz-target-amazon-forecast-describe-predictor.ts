import { os } from '@orpc/server'
import { DescribePredictorRequestSchema, DescribePredictorResponseSchema } from '../components'

export const postXAmzTargetAmazonForecastDescribePredictor = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonForecast.DescribePredictor',
    description:
      '<note> <p> This operation is only valid for legacy predictors created with CreatePredictor. If you are not using a legacy predictor, use <a>DescribeAutoPredictor</a>.</p> </note> <p>Describes a predictor created using the <a>CreatePredictor</a> operation.</p> <p>In addition to listing the properties provided in the <code>CreatePredictor</code> request, this operation lists the following properties:</p> <ul> <li> <p> <code>DatasetImportJobArns</code> - The dataset import jobs used to import training data.</p> </li> <li> <p> <code>AutoMLAlgorithmArns</code> - If AutoML is performed, the algorithms that were evaluated.</p> </li> <li> <p> <code>CreationTime</code> </p> </li> <li> <p> <code>LastModificationTime</code> </p> </li> <li> <p> <code>Status</code> </p> </li> <li> <p> <code>Message</code> - If an error occurred, information about the error.</p> </li> </ul>',
    successDescription: 'Success',
  })
  .input(DescribePredictorRequestSchema)
  .output(DescribePredictorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
