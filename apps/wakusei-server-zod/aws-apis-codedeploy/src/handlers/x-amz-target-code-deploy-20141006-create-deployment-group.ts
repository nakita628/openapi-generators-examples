import { os } from '@orpc/server'
import { CreateDeploymentGroupInputSchema, CreateDeploymentGroupOutputSchema } from '../components'

export const postXAmzTargetCodeDeploy20141006CreateDeploymentGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeDeploy_20141006.CreateDeploymentGroup',
    description: 'Creates a deployment group to which application revisions are deployed.',
    successDescription: 'Success',
  })
  .input(CreateDeploymentGroupInputSchema)
  .output(CreateDeploymentGroupOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
