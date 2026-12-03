import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetGroupMembershipIdRequestSchema,
  GetGroupMembershipIdResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIdentityStoreGetGroupMembershipIdRouter = t.router({
  postXAmzTargetAWSIdentityStoreGetGroupMembershipId: t.procedure
    .input(GetGroupMembershipIdRequestSchema)
    .output(GetGroupMembershipIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
