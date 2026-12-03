import { os } from '@orpc/server'
import {
  GetLoggingConfigurationRequestSchema,
  GetLoggingConfigurationResponseSchema,
} from '../components'

export const postXAmzTargetAWSWAF20190729GetLoggingConfiguration = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSWAF_20190729.GetLoggingConfiguration',
    description: 'Returns the <a>LoggingConfiguration</a> for the specified web ACL.',
    successDescription: 'Success',
  })
  .input(GetLoggingConfigurationRequestSchema)
  .output(GetLoggingConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
