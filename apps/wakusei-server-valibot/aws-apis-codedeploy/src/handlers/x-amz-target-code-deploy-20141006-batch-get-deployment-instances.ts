import { os } from '@orpc/server'
import {
  BatchGetDeploymentInstancesInputSchema,
  BatchGetDeploymentInstancesOutputSchema,
} from '../components'

export const postXAmzTargetCodeDeploy20141006BatchGetDeploymentInstances = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeDeploy_20141006.BatchGetDeploymentInstances',
    description:
      '<note> <p> This method works, but is deprecated. Use <code>BatchGetDeploymentTargets</code> instead. </p> </note> <p> Returns an array of one or more instances associated with a deployment. This method works with EC2/On-premises and Lambda compute platforms. The newer <code>BatchGetDeploymentTargets</code> works with all compute platforms. The maximum number of instances that can be returned is 25.</p>',
    deprecated: true,
    successDescription: 'Success',
  })
  .input(BatchGetDeploymentInstancesInputSchema)
  .output(BatchGetDeploymentInstancesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
