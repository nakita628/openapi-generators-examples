import { initTRPC, TRPCError } from '@trpc/server'
import { CreateStateMachineInputSchema, CreateStateMachineOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSStepFunctionsCreateStateMachineRouter = t.router({
  postXAmzTargetAWSStepFunctionsCreateStateMachine: t.procedure
    .input(CreateStateMachineInputSchema)
    .output(CreateStateMachineOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
