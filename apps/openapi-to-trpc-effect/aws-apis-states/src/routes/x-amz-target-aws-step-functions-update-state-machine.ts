import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateStateMachineInputSchema, UpdateStateMachineOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSStepFunctionsUpdateStateMachineRouter = t.router({
  postXAmzTargetAWSStepFunctionsUpdateStateMachine: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateStateMachineInputSchema))
    .output(Schema.toStandardSchemaV1(UpdateStateMachineOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
