import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateStateMachineAliasInputSchema,
  UpdateStateMachineAliasOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSStepFunctionsUpdateStateMachineAliasRouter = t.router({
  postXAmzTargetAWSStepFunctionsUpdateStateMachineAlias: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateStateMachineAliasInputSchema))
    .output(Schema.toStandardSchemaV1(UpdateStateMachineAliasOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
