import { os } from '@orpc/server'
import {
  DeleteResourcesByExternalIdInputSchema,
  DeleteResourcesByExternalIdOutputSchema,
} from '../components'

export const postXAmzTargetCodeDeploy20141006DeleteResourcesByExternalId = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeDeploy_20141006.DeleteResourcesByExternalId',
    description: 'Deletes resources linked to an external ID.',
    successDescription: 'Success',
  })
  .input(DeleteResourcesByExternalIdInputSchema)
  .output(DeleteResourcesByExternalIdOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
