import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteStateMachineAliasInputSchema,
  DeleteStateMachineAliasOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSStepFunctionsDeleteStateMachineAliasRouter = t.router({
  postXAmzTargetAWSStepFunctionsDeleteStateMachineAlias: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteStateMachineAliasInputSchema))
    .output(Schema.toStandardSchemaV1(DeleteStateMachineAliasOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
