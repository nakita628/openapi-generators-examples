import { os } from '@orpc/server'
import {
  NotifyTerminateProvisionedProductEngineWorkflowResultInputSchema,
  NotifyTerminateProvisionedProductEngineWorkflowResultOutputSchema,
} from '../components'

export const postXAmzTargetAWS242ServiceCatalogServiceNotifyTerminateProvisionedProductEngineWorkflowResult =
  os
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.NotifyTerminateProvisionedProductEngineWorkflowResult',
      description: ' Notifies the result of the terminate engine execution. ',
      successDescription: 'Success',
    })
    .input(NotifyTerminateProvisionedProductEngineWorkflowResultInputSchema)
    .output(NotifyTerminateProvisionedProductEngineWorkflowResultOutputSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })
