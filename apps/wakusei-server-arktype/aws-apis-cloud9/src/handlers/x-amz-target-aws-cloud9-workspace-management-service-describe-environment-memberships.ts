import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      'userArn?': type(UserArnSchema).and(
        type('unknown').describe(
          'The Amazon Resource Name (ARN) of an individual environment member to get information about. If no value is specified, information about all environment members are returned.',
        ),
      ),
      'environmentId?': type(EnvironmentIdSchema).and(
        type('unknown').describe(
          'The ID of the environment to get environment member information about.',
        ),
      ),
      'permissions?': type(PermissionsListSchema).and(
        type('unknown').describe(
          '<p>The type of environment member permissions to get information about. Available values include:</p> <ul> <li> <p> <code>owner</code>: Owns the environment.</p> </li> <li> <p> <code>read-only</code>: Has read-only access to the environment.</p> </li> <li> <p> <code>read-write</code>: Has read-write access to the environment.</p> </li> </ul> <p>If no value is specified, information about all environment members are returned.</p>',
        ),
      ),
    }),
  )
  .output(DescribeEnvironmentMembershipsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
