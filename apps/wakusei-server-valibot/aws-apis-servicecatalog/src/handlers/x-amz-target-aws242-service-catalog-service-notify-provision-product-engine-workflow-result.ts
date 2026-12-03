import { os } from '@orpc/server'
import {
  NotifyProvisionProductEngineWorkflowResultInputSchema,
  NotifyProvisionProductEngineWorkflowResultOutputSchema,
} from '../components'

export const postXAmzTargetAWS242ServiceCatalogServiceNotifyProvisionProductEngineWorkflowResult =
  os
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.NotifyProvisionProductEngineWorkflowResult',
      description: ' Notifies the result of the provisioning engine execution. ',
      successDescription: 'Success',
    })
    .input(NotifyProvisionProductEngineWorkflowResultInputSchema)
    .output(NotifyProvisionProductEngineWorkflowResultOutputSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })
