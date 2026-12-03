import { initTRPC, TRPCError } from '@trpc/server'
import { DisassociateAdminAccountRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSFMS20180101DisassociateAdminAccountRouter = t.router({
  postXAmzTargetAWSFMS20180101DisassociateAdminAccount: t.procedure
    .input(DisassociateAdminAccountRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
