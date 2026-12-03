import { os } from '@orpc/server'
import {
  BatchGetDeploymentGroupsInputSchema,
  BatchGetDeploymentGroupsOutputSchema,
} from '../components'

export const postXAmzTargetCodeDeploy20141006BatchGetDeploymentGroups = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeDeploy_20141006.BatchGetDeploymentGroups',
    description: 'Gets information about one or more deployment groups.',
    successDescription: 'Success',
  })
  .input(BatchGetDeploymentGroupsInputSchema)
  .output(BatchGetDeploymentGroupsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
