import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteGroupMembershipRequestSchema,
  DeleteGroupMembershipResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIdentityStoreDeleteGroupMembershipRouter = t.router({
  postXAmzTargetAWSIdentityStoreDeleteGroupMembership: t.procedure
    .input(DeleteGroupMembershipRequestSchema)
    .output(DeleteGroupMembershipResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
