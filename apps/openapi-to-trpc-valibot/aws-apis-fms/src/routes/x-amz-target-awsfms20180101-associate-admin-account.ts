import { initTRPC, TRPCError } from '@trpc/server'
import { AssociateAdminAccountRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSFMS20180101AssociateAdminAccountRouter = t.router({
  postXAmzTargetAWSFMS20180101AssociateAdminAccount: t.procedure
    .input(AssociateAdminAccountRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
