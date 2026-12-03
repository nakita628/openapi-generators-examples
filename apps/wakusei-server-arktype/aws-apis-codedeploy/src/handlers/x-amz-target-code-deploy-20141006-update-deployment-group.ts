import { os } from '@orpc/server'
import { UpdateDeploymentGroupInputSchema, UpdateDeploymentGroupOutputSchema } from '../components'

export const postXAmzTargetCodeDeploy20141006UpdateDeploymentGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeDeploy_20141006.UpdateDeploymentGroup',
    description: 'Changes information about a deployment group.',
    successDescription: 'Success',
  })
  .input(UpdateDeploymentGroupInputSchema)
  .output(UpdateDeploymentGroupOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
