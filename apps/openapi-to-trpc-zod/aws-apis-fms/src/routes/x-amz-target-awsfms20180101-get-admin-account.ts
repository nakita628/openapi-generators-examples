import { initTRPC, TRPCError } from '@trpc/server'
import { GetAdminAccountRequestSchema, GetAdminAccountResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSFMS20180101GetAdminAccountRouter = t.router({
  postXAmzTargetAWSFMS20180101GetAdminAccount: t.procedure
    .input(GetAdminAccountRequestSchema)
    .output(GetAdminAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
