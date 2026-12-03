import { os } from '@orpc/server'
import { GetDeploymentInstanceInputSchema, GetDeploymentInstanceOutputSchema } from '../components'

export const postXAmzTargetCodeDeploy20141006GetDeploymentInstance = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeDeploy_20141006.GetDeploymentInstance',
    description: 'Gets information about an instance as part of a deployment.',
    deprecated: true,
    successDescription: 'Success',
  })
  .input(GetDeploymentInstanceInputSchema)
  .output(GetDeploymentInstanceOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
