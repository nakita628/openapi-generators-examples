import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AccountIdSchema, ListDelegatedServicesForAccountResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128ListDelegatedServicesForAccountRouter = t.router({
  postXAmzTargetAWSOrganizationsV20161128ListDelegatedServicesForAccount: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        AccountId: v.intersect([
          AccountIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The account ID number of a delegated administrator account in the organization.',
            ),
          ),
        ]),
      }),
    )
    .output(ListDelegatedServicesForAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
