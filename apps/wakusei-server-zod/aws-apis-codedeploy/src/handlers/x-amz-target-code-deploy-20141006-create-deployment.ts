import { os } from '@orpc/server'
import { CreateDeploymentInputSchema, CreateDeploymentOutputSchema } from '../components'

export const postXAmzTargetCodeDeploy20141006CreateDeployment = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeDeploy_20141006.CreateDeployment',
    description: 'Deploys an application revision through the specified deployment group.',
    successDescription: 'Success',
  })
  .input(CreateDeploymentInputSchema)
  .output(CreateDeploymentOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
