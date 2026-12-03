import { initTRPC, TRPCError } from '@trpc/server'
import { SendTaskSuccessInputSchema, SendTaskSuccessOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSStepFunctionsSendTaskSuccessRouter = t.router({
  postXAmzTargetAWSStepFunctionsSendTaskSuccess: t.procedure
    .input(SendTaskSuccessInputSchema)
    .output(SendTaskSuccessOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
