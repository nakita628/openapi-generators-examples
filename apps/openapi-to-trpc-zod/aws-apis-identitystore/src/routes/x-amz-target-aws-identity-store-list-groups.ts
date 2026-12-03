import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FiltersSchema, IdentityStoreIdSchema, ListGroupsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIdentityStoreListGroupsRouter = t.router({
  postXAmzTargetAWSIdentityStoreListGroups: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
