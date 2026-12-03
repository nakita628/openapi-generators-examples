import { initTRPC, TRPCError } from '@trpc/server'
import { SendTaskFailureInputSchema, SendTaskFailureOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSStepFunctionsSendTaskFailureRouter = t.router({
  postXAmzTargetAWSStepFunctionsSendTaskFailure: t.procedure
    .input(SendTaskFailureInputSchema)
    .output(SendTaskFailureOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
