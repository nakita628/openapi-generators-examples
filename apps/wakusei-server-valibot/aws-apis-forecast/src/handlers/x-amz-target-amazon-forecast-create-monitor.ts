import { os } from '@orpc/server'
import { CreateMonitorRequestSchema, CreateMonitorResponseSchema } from '../components'

export const postXAmzTargetAmazonForecastCreateMonitor = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonForecast.CreateMonitor',
    description:
      'Creates a predictor monitor resource for an existing auto predictor. Predictor monitoring allows you to see how your predictor\'s performance changes over time. For more information, see <a href="https://docs.aws.amazon.com/forecast/latest/dg/predictor-monitoring.html">Predictor Monitoring</a>. ',
    successDescription: 'Success',
  })
  .input(CreateMonitorRequestSchema)
  .output(CreateMonitorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
