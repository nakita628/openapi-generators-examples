import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  DeploymentIdSchema,
  InstanceStatusListSchema,
  InstanceTypeListSchema,
  ListDeploymentInstancesOutputSchema,
} from '../components'

export const postXAmzTargetCodeDeploy20141006ListDeploymentInstances = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeDeploy_20141006.ListDeploymentInstances',
    description:
      '<note> <p> The newer <code>BatchGetDeploymentTargets</code> should be used instead because it works with all compute types. <code>ListDeploymentInstances</code> throws an exception if it is used with a compute platform other than EC2/On-premises or Lambda. </p> </note> <p> Lists the instance for a deployment associated with the IAM user or Amazon Web Services account. </p>',
    deprecated: true,
    successDescription: 'Success',
  })
  .input(
    v.object({
      nextToken: v.optional(v.string()),
      deploymentId: v.intersect([
        DeploymentIdSchema,
        v.pipe(v.any(), v.description(' The unique ID of a deployment. ')),
      ]),
      instanceStatusFilter: v.optional(
        v.intersect([
          InstanceStatusListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A subset of instances to list by status:</p> <ul> <li> <p> <code>Pending</code>: Include those instances with pending deployments.</p> </li> <li> <p> <code>InProgress</code>: Include those instances where deployments are still in progress.</p> </li> <li> <p> <code>Succeeded</code>: Include those instances with successful deployments.</p> </li> <li> <p> <code>Failed</code>: Include those instances with failed deployments.</p> </li> <li> <p> <code>Skipped</code>: Include those instances with skipped deployments.</p> </li> <li> <p> <code>Unknown</code>: Include those instances with deployments in an unknown state.</p> </li> </ul>',
            ),
          ),
        ]),
      ),
      instanceTypeFilter: v.optional(
        v.intersect([
          InstanceTypeListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The set of instances in a blue/green deployment, either those in the original environment ("BLUE") or those in the replacement environment ("GREEN"), for which you want to view instance information.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListDeploymentInstancesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
