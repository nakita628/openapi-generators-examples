import { os } from '@orpc/server'
import { ListDeploymentTargetsInputSchema, ListDeploymentTargetsOutputSchema } from '../components'

export const postXAmzTargetCodeDeploy20141006ListDeploymentTargets = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeDeploy_20141006.ListDeploymentTargets',
    description: ' Returns an array of target IDs that are associated a deployment. ',
    successDescription: 'Success',
  })
  .input(ListDeploymentTargetsInputSchema)
  .output(ListDeploymentTargetsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
