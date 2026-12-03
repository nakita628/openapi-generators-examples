import { os } from '@orpc/server'
import {
  PutEmailMonitoringConfigurationRequestSchema,
  PutEmailMonitoringConfigurationResponseSchema,
} from '../components'

export const postXAmzTargetWorkMailServicePutEmailMonitoringConfiguration = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkMailService.PutEmailMonitoringConfiguration',
    description:
      'Creates or updates the email monitoring configuration for a specified organization.',
    successDescription: 'Success',
  })
  .input(PutEmailMonitoringConfigurationRequestSchema)
  .output(PutEmailMonitoringConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
