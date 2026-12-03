import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  DescribeEnvironmentMembershipsResultSchema,
  EnvironmentIdSchema,
  PermissionsListSchema,
  UserArnSchema,
} from '../components'

export const postXAmzTargetAWSCloud9WorkspaceManagementServiceDescribeEnvironmentMemberships = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironmentMemberships',
    description:
      'Gets information about environment members for an Cloud9 development environment.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      userArn: v.optional(
        v.intersect([
          UserArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of an individual environment member to get information about. If no value is specified, information about all environment members are returned.',
            ),
          ),
        ]),
      ),
      environmentId: v.optional(
        v.intersect([
          EnvironmentIdSchema,
          v.pipe(
            v.any(),
            v.description('The ID of the environment to get environment member information about.'),
          ),
        ]),
      ),
      permissions: v.optional(
        v.intersect([
          PermissionsListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The type of environment member permissions to get information about. Available values include:</p> <ul> <li> <p> <code>owner</code>: Owns the environment.</p> </li> <li> <p> <code>read-only</code>: Has read-only access to the environment.</p> </li> <li> <p> <code>read-write</code>: Has read-write access to the environment.</p> </li> </ul> <p>If no value is specified, information about all environment members are returned.</p>',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(DescribeEnvironmentMembershipsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
