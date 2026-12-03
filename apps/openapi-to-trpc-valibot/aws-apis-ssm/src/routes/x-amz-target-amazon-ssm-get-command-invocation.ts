import { initTRPC, TRPCError } from '@trpc/server'
import { GetCommandInvocationRequestSchema, GetCommandInvocationResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMGetCommandInvocationRouter = t.router({
  postXAmzTargetAmazonSSMGetCommandInvocation: t.procedure
    .input(GetCommandInvocationRequestSchema)
    .output(GetCommandInvocationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
