import { initTRPC, TRPCError } from '@trpc/server'
import {
  InviteAccountToOrganizationRequestSchema,
  InviteAccountToOrganizationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128InviteAccountToOrganizationRouter = t.router({
  postXAmzTargetAWSOrganizationsV20161128InviteAccountToOrganization: t.procedure
    .input(InviteAccountToOrganizationRequestSchema)
    .output(InviteAccountToOrganizationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
