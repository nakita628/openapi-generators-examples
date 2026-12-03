import { os } from '@orpc/server'
import {
  ListLoggingConfigurationsRequestSchema,
  ListLoggingConfigurationsResponseSchema,
} from '../components'

export const postXAmzTargetAWSWAF20190729ListLoggingConfigurations = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSWAF_20190729.ListLoggingConfigurations',
    description: 'Retrieves an array of your <a>LoggingConfiguration</a> objects.',
    successDescription: 'Success',
  })
  .input(ListLoggingConfigurationsRequestSchema)
  .output(ListLoggingConfigurationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
