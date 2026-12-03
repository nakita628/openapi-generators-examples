import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListAdminAccountsForOrganizationResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSFMS20180101ListAdminAccountsForOrganizationRouter = t.router({
  postXAmzTargetAWSFMS20180101ListAdminAccountsForOrganization: t.procedure
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListAdminAccountsForOrganizationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
