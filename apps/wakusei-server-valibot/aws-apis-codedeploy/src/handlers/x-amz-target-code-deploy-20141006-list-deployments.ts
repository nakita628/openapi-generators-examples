import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ApplicationNameSchema,
  DeploymentGroupNameSchema,
  DeploymentStatusListSchema,
  ExternalIdSchema,
  ListDeploymentsOutputSchema,
  TimeRangeSchema,
} from '../components'

export const postXAmzTargetCodeDeploy20141006ListDeployments = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeDeploy_20141006.ListDeployments',
    description:
      'Lists the deployments in a deployment group for an application registered with the IAM user or Amazon Web Services account.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      nextToken: v.optional(v.string()),
      applicationName: v.optional(
        v.intersect([
          ApplicationNameSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The name of an CodeDeploy application associated with the IAM user or Amazon Web Services account.</p> <note> <p>If <code>applicationName</code> is specified, then <code>deploymentGroupName</code> must be specified. If it is not specified, then <code>deploymentGroupName</code> must not be specified. </p> </note>',
            ),
          ),
        ]),
      ),
      deploymentGroupName: v.optional(
        v.intersect([
          DeploymentGroupNameSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The name of a deployment group for the specified application.</p> <note> <p>If <code>deploymentGroupName</code> is specified, then <code>applicationName</code> must be specified. If it is not specified, then <code>applicationName</code> must not be specified. </p> </note>',
            ),
          ),
        ]),
      ),
      externalId: v.optional(
        v.intersect([
          ExternalIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The unique ID of an external resource for returning deployments linked to the external resource.',
            ),
          ),
        ]),
      ),
      includeOnlyStatuses: v.optional(
        v.intersect([
          DeploymentStatusListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A subset of deployments to list by status:</p> <ul> <li> <p> <code>Created</code>: Include created deployments in the resulting list.</p> </li> <li> <p> <code>Queued</code>: Include queued deployments in the resulting list.</p> </li> <li> <p> <code>In Progress</code>: Include in-progress deployments in the resulting list.</p> </li> <li> <p> <code>Succeeded</code>: Include successful deployments in the resulting list.</p> </li> <li> <p> <code>Failed</code>: Include failed deployments in the resulting list.</p> </li> <li> <p> <code>Stopped</code>: Include stopped deployments in the resulting list.</p> </li> </ul>',
            ),
          ),
        ]),
      ),
      createTimeRange: v.optional(
        v.intersect([
          TimeRangeSchema,
          v.pipe(
            v.any(),
            v.description(
              'A time range (start and end) for returning a subset of the list of deployments.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListDeploymentsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
