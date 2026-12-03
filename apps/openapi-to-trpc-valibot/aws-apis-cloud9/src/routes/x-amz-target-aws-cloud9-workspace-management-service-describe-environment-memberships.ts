import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DescribeEnvironmentMembershipsResultSchema,
  EnvironmentIdSchema,
  PermissionsListSchema,
  UserArnSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCloud9WorkspaceManagementServiceDescribeEnvironmentMembershipsRouter =
  t.router({
    postXAmzTargetAWSCloud9WorkspaceManagementServiceDescribeEnvironmentMemberships: t.procedure
      .input(
        v.partial(
          v.object({
            maxResults: v.string(),
            nextToken: v.string(),
            userArn: v.intersect([
              UserArnSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The Amazon Resource Name (ARN) of an individual environment member to get information about. If no value is specified, information about all environment members are returned.',
                ),
              ),
            ]),
            environmentId: v.intersect([
              EnvironmentIdSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The ID of the environment to get environment member information about.',
                ),
              ),
            ]),
            permissions: v.intersect([
              PermissionsListSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>The type of environment member permissions to get information about. Available values include:</p> <ul> <li> <p> <code>owner</code>: Owns the environment.</p> </li> <li> <p> <code>read-only</code>: Has read-only access to the environment.</p> </li> <li> <p> <code>read-write</code>: Has read-write access to the environment.</p> </li> </ul> <p>If no value is specified, information about all environment members are returned.</p>',
                ),
              ),
            ]),
          }),
        ),
      )
      .output(DescribeEnvironmentMembershipsResultSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
