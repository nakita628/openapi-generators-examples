import { os } from '@orpc/server'
import { GetDeploymentGroupInputSchema, GetDeploymentGroupOutputSchema } from '../components'

export const postXAmzTargetCodeDeploy20141006GetDeploymentGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeDeploy_20141006.GetDeploymentGroup',
    description: 'Gets information about a deployment group.',
    successDescription: 'Success',
  })
  .input(GetDeploymentGroupInputSchema)
  .output(GetDeploymentGroupOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
