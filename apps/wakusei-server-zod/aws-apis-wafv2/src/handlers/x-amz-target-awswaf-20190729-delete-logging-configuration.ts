import { os } from '@orpc/server'
import {
  DeleteLoggingConfigurationRequestSchema,
  DeleteLoggingConfigurationResponseSchema,
} from '../components'

export const postXAmzTargetAWSWAF20190729DeleteLoggingConfiguration = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSWAF_20190729.DeleteLoggingConfiguration',
    description: 'Deletes the <a>LoggingConfiguration</a> from the specified web ACL.',
    successDescription: 'Success',
  })
  .input(DeleteLoggingConfigurationRequestSchema)
  .output(DeleteLoggingConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
