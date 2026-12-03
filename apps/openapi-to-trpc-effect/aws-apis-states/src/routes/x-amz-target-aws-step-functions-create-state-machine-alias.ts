import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateStateMachineAliasInputSchema,
  CreateStateMachineAliasOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSStepFunctionsCreateStateMachineAliasRouter = t.router({
  postXAmzTargetAWSStepFunctionsCreateStateMachineAlias: t.procedure
    .input(Schema.toStandardSchemaV1(CreateStateMachineAliasInputSchema))
    .output(Schema.toStandardSchemaV1(CreateStateMachineAliasOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
