import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AccountIdSchema, ListDelegatedServicesForAccountResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128ListDelegatedServicesForAccountRouter = t.router({
  postXAmzTargetAWSOrganizationsV20161128ListDelegatedServicesForAccount: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        AccountId: z.intersection(
          AccountIdSchema,
          z
            .any()
            .meta({
              description:
                'The account ID number of a delegated administrator account in the organization.',
            }),
        ),
      }),
    )
    .output(ListDelegatedServicesForAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
