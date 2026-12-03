import { os } from '@orpc/server'
import { GetDeploymentConfigInputSchema, GetDeploymentConfigOutputSchema } from '../components'

export const postXAmzTargetCodeDeploy20141006GetDeploymentConfig = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeDeploy_20141006.GetDeploymentConfig',
    description: 'Gets information about a deployment configuration.',
    successDescription: 'Success',
  })
  .input(GetDeploymentConfigInputSchema)
  .output(GetDeploymentConfigOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
