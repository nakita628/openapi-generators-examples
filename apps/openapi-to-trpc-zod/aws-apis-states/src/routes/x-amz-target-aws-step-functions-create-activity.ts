import { initTRPC, TRPCError } from '@trpc/server'
import { CreateActivityInputSchema, CreateActivityOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSStepFunctionsCreateActivityRouter = t.router({
  postXAmzTargetAWSStepFunctionsCreateActivity: t.procedure
    .input(CreateActivityInputSchema)
    .output(CreateActivityOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
