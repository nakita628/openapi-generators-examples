import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ListStateMachineAliasesInputSchema,
  ListStateMachineAliasesOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSStepFunctionsListStateMachineAliasesRouter = t.router({
  postXAmzTargetAWSStepFunctionsListStateMachineAliases: t.procedure
    .input(Schema.toStandardSchemaV1(ListStateMachineAliasesInputSchema))
    .output(Schema.toStandardSchemaV1(ListStateMachineAliasesOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
