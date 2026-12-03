import { os } from '@orpc/server'
import * as z from 'zod'
import { FiltersSchema, IdentityStoreIdSchema, ListUsersResponseSchema } from '../components'

export const postXAmzTargetAWSIdentityStoreListUsers = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSIdentityStore.ListUsers',
    description:
      'Lists all users in the identity store. Returns a paginated list of complete <code>User</code> objects. Filtering for a <code>User</code> by the <code>UserName</code> attribute is deprecated. Instead, use the <code>GetUserId</code> API action.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      IdentityStoreId: z.intersection(
        IdentityStoreIdSchema,
        z
          .any()
          .meta({
            description:
              'The globally unique identifier for the identity store, such as <code>d-1234567890</code>. In this example, <code>d-</code> is a fixed prefix, and <code>1234567890</code> is a randomly generated string that contains numbers and lower case letters. This value is generated at the time that a new identity store is created.',
          }),
      ),
      Filters: z
        .intersection(
          FiltersSchema,
          z
            .any()
            .meta({
              description:
                'A list of <code>Filter</code> objects, which is used in the <code>ListUsers</code> and <code>ListGroups</code> requests. Using filters with ListUsers API is deprecated, please use GetGroupId API instead.',
              deprecated: true,
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListUsersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
