import { initTRPC, TRPCError } from '@trpc/server'
import { GetResourceSetRequestSchema, GetResourceSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSFMS20180101GetResourceSetRouter = t.router({
  postXAmzTargetAWSFMS20180101GetResourceSet: t.procedure
    .input(GetResourceSetRequestSchema)
    .output(GetResourceSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
