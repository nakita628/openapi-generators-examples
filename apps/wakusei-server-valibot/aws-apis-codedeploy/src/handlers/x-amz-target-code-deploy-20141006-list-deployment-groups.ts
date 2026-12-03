import { os } from '@orpc/server'
import * as v from 'valibot'
import { ApplicationNameSchema, ListDeploymentGroupsOutputSchema } from '../components'

export const postXAmzTargetCodeDeploy20141006ListDeploymentGroups = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeDeploy_20141006.ListDeploymentGroups',
    description:
      'Lists the deployment groups for an application registered with the IAM user or Amazon Web Services account.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      nextToken: v.optional(v.string()),
      applicationName: v.intersect([
        ApplicationNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of an CodeDeploy application associated with the IAM user or Amazon Web Services account.',
          ),
        ),
      ]),
    }),
  )
  .output(ListDeploymentGroupsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
