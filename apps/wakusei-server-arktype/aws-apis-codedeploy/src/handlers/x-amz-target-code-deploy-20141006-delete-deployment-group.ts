import { os } from '@orpc/server'
import { DeleteDeploymentGroupInputSchema, DeleteDeploymentGroupOutputSchema } from '../components'

export const postXAmzTargetCodeDeploy20141006DeleteDeploymentGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeDeploy_20141006.DeleteDeploymentGroup',
    description: 'Deletes a deployment group.',
    successDescription: 'Success',
  })
  .input(DeleteDeploymentGroupInputSchema)
  .output(DeleteDeploymentGroupOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
