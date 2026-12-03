import { os } from '@orpc/server'
import * as z from 'zod'
import { FiltersSchema, IdentityStoreIdSchema, ListGroupsResponseSchema } from '../components'

export const postXAmzTargetAWSIdentityStoreListGroups = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSIdentityStore.ListGroups',
    description:
      'Lists all groups in the identity store. Returns a paginated list of complete <code>Group</code> objects. Filtering for a <code>Group</code> by the <code>DisplayName</code> attribute is deprecated. Instead, use the <code>GetGroupId</code> API action.',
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
                'A list of <code>Filter</code> objects, which is used in the <code>ListUsers</code> and <code>ListGroups</code> requests.Using filters with ListGroups API is deprecated, please use GetGroupId API instead.',
              deprecated: true,
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListGroupsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
