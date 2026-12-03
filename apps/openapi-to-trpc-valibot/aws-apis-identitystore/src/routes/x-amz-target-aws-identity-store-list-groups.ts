import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FiltersSchema, IdentityStoreIdSchema, ListGroupsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIdentityStoreListGroupsRouter = t.router({
  postXAmzTargetAWSIdentityStoreListGroups: t.procedure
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
                'A list of <code>Filter</code> objects, which is used in the <code>ListUsers</code> and <code>ListGroups</code> requests.Using filters with ListGroups API is deprecated, please use GetGroupId API instead.',
              ),
              v.metadata({ deprecated: true }),
            ),
          ]),
        ),
      }),
    )
    .output(ListGroupsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
