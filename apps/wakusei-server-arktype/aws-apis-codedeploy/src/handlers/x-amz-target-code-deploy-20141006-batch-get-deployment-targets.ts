import { os } from '@orpc/server'
import {
  BatchGetDeploymentTargetsInputSchema,
  BatchGetDeploymentTargetsOutputSchema,
} from '../components'

export const postXAmzTargetCodeDeploy20141006BatchGetDeploymentTargets = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeDeploy_20141006.BatchGetDeploymentTargets',
    description:
      "<p> Returns an array of one or more targets associated with a deployment. This method works with all compute types and should be used instead of the deprecated <code>BatchGetDeploymentInstances</code>. The maximum number of targets that can be returned is 25.</p> <p> The type of targets returned depends on the deployment's compute platform or deployment method: </p> <ul> <li> <p> <b>EC2/On-premises</b>: Information about Amazon EC2 instance targets. </p> </li> <li> <p> <b>Lambda</b>: Information about Lambda functions targets. </p> </li> <li> <p> <b>Amazon ECS</b>: Information about Amazon ECS service targets. </p> </li> <li> <p> <b>CloudFormation</b>: Information about targets of blue/green deployments initiated by a CloudFormation stack update.</p> </li> </ul>",
    successDescription: 'Success',
  })
  .input(BatchGetDeploymentTargetsInputSchema)
  .output(BatchGetDeploymentTargetsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
