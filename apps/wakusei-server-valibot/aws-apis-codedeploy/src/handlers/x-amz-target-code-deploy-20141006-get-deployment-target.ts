import { os } from '@orpc/server'
import { GetDeploymentTargetInputSchema, GetDeploymentTargetOutputSchema } from '../components'

export const postXAmzTargetCodeDeploy20141006GetDeploymentTarget = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeDeploy_20141006.GetDeploymentTarget',
    description: ' Returns information about a deployment target. ',
    successDescription: 'Success',
  })
  .input(GetDeploymentTargetInputSchema)
  .output(GetDeploymentTargetOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
