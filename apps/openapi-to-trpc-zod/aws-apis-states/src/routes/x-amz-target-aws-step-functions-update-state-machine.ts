import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateStateMachineInputSchema, UpdateStateMachineOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSStepFunctionsUpdateStateMachineRouter = t.router({
  postXAmzTargetAWSStepFunctionsUpdateStateMachine: t.procedure
    .input(UpdateStateMachineInputSchema)
    .output(UpdateStateMachineOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
