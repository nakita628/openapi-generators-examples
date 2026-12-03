import { initTRPC, TRPCError } from '@trpc/server'
import { GetActivityTaskInputSchema, GetActivityTaskOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSStepFunctionsGetActivityTaskRouter = t.router({
  postXAmzTargetAWSStepFunctionsGetActivityTask: t.procedure
    .input(GetActivityTaskInputSchema)
    .output(GetActivityTaskOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
