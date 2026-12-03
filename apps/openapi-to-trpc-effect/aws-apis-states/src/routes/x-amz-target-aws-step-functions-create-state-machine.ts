import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateStateMachineInputSchema, CreateStateMachineOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSStepFunctionsCreateStateMachineRouter = t.router({
  postXAmzTargetAWSStepFunctionsCreateStateMachine: t.procedure
    .input(Schema.toStandardSchemaV1(CreateStateMachineInputSchema))
    .output(Schema.toStandardSchemaV1(CreateStateMachineOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
