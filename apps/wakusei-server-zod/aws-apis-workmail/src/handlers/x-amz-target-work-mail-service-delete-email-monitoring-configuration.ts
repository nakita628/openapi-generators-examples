import { os } from '@orpc/server'
import {
  DeleteEmailMonitoringConfigurationRequestSchema,
  DeleteEmailMonitoringConfigurationResponseSchema,
} from '../components'

export const postXAmzTargetWorkMailServiceDeleteEmailMonitoringConfiguration = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkMailService.DeleteEmailMonitoringConfiguration',
    description: 'Deletes the email monitoring configuration for a specified organization.',
    successDescription: 'Success',
  })
  .input(DeleteEmailMonitoringConfigurationRequestSchema)
  .output(DeleteEmailMonitoringConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
