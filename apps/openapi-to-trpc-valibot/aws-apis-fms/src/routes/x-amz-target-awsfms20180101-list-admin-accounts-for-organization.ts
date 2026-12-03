import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListAdminAccountsForOrganizationResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSFMS20180101ListAdminAccountsForOrganizationRouter = t.router({
  postXAmzTargetAWSFMS20180101ListAdminAccountsForOrganization: t.procedure
    .input(v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })))
    .output(ListAdminAccountsForOrganizationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
