import { os } from '@orpc/server'
import { StopDeploymentInputSchema, StopDeploymentOutputSchema } from '../components'

export const postXAmzTargetCodeDeploy20141006StopDeployment = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeDeploy_20141006.StopDeployment',
    description: 'Attempts to stop an ongoing deployment.',
    successDescription: 'Success',
  })
  .input(StopDeploymentInputSchema)
  .output(StopDeploymentOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
