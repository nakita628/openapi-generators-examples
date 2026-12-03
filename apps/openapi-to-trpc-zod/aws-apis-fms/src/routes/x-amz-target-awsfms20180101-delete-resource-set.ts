import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteResourceSetRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSFMS20180101DeleteResourceSetRouter = t.router({
  postXAmzTargetAWSFMS20180101DeleteResourceSet: t.procedure
    .input(DeleteResourceSetRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
