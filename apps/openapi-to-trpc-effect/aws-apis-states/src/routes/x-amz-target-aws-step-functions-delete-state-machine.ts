import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteStateMachineInputSchema, DeleteStateMachineOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSStepFunctionsDeleteStateMachineRouter = t.router({
  postXAmzTargetAWSStepFunctionsDeleteStateMachine: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteStateMachineInputSchema))
    .output(Schema.toStandardSchemaV1(DeleteStateMachineOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
