import { os } from '@orpc/server'
import {
  NotifyUpdateProvisionedProductEngineWorkflowResultInputSchema,
  NotifyUpdateProvisionedProductEngineWorkflowResultOutputSchema,
} from '../components'

export const postXAmzTargetAWS242ServiceCatalogServiceNotifyUpdateProvisionedProductEngineWorkflowResult =
  os
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.NotifyUpdateProvisionedProductEngineWorkflowResult',
      description: ' Notifies the result of the update engine execution. ',
      successDescription: 'Success',
    })
    .input(NotifyUpdateProvisionedProductEngineWorkflowResultInputSchema)
    .output(NotifyUpdateProvisionedProductEngineWorkflowResultOutputSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })
