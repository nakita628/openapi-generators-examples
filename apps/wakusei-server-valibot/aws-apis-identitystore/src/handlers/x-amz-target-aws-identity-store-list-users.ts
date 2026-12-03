import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      IdentityStoreId: v.intersect([
        IdentityStoreIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The globally unique identifier for the identity store, such as <code>d-1234567890</code>. In this example, <code>d-</code> is a fixed prefix, and <code>1234567890</code> is a randomly generated string that contains numbers and lower case letters. This value is generated at the time that a new identity store is created.',
          ),
        ),
      ]),
      Filters: v.optional(
        v.intersect([
          FiltersSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of <code>Filter</code> objects, which is used in the <code>ListUsers</code> and <code>ListGroups</code> requests. Using filters with ListUsers API is deprecated, please use GetGroupId API instead.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ]),
      ),
    }),
  )
  .output(ListUsersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
