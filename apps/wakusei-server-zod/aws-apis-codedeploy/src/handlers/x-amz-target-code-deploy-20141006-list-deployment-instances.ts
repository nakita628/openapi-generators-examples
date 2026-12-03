import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      nextToken: z.string().exactOptional(),
      deploymentId: z.intersection(
        DeploymentIdSchema,
        z.any().meta({ description: ' The unique ID of a deployment. ' }),
      ),
      instanceStatusFilter: z
        .intersection(
          InstanceStatusListSchema,
          z
            .any()
            .meta({
              description:
                '<p>A subset of instances to list by status:</p> <ul> <li> <p> <code>Pending</code>: Include those instances with pending deployments.</p> </li> <li> <p> <code>InProgress</code>: Include those instances where deployments are still in progress.</p> </li> <li> <p> <code>Succeeded</code>: Include those instances with successful deployments.</p> </li> <li> <p> <code>Failed</code>: Include those instances with failed deployments.</p> </li> <li> <p> <code>Skipped</code>: Include those instances with skipped deployments.</p> </li> <li> <p> <code>Unknown</code>: Include those instances with deployments in an unknown state.</p> </li> </ul>',
            }),
        )
        .exactOptional(),
      instanceTypeFilter: z
        .intersection(
          InstanceTypeListSchema,
          z
            .any()
            .meta({
              description:
                'The set of instances in a blue/green deployment, either those in the original environment ("BLUE") or those in the replacement environment ("GREEN"), for which you want to view instance information.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListDeploymentInstancesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
