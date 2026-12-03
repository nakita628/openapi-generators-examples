import { os } from '@orpc/server'
import { ContinueDeploymentInputSchema } from '../components'

export const postXAmzTargetCodeDeploy20141006ContinueDeployment = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeDeploy_20141006.ContinueDeployment',
    description:
      'For a blue/green deployment, starts the process of rerouting traffic from instances in the original environment to instances in the replacement environment without waiting for a specified wait time to elapse. (Traffic rerouting, which is achieved by registering instances in the replacement environment with the load balancer, can start as soon as all instances have a status of Ready.) ',
    successDescription: 'Success',
  })
  .input(ContinueDeploymentInputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
