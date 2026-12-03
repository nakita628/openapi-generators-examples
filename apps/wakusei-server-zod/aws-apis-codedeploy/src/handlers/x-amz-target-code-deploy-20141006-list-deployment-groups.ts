import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      nextToken: z.string().exactOptional(),
      applicationName: z.intersection(
        ApplicationNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of an CodeDeploy application associated with the IAM user or Amazon Web Services account.',
          }),
      ),
    }),
  )
  .output(ListDeploymentGroupsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
