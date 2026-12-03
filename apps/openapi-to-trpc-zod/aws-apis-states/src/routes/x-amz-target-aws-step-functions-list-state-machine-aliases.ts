import { initTRPC, TRPCError } from '@trpc/server'
import {
  ListStateMachineAliasesInputSchema,
  ListStateMachineAliasesOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSStepFunctionsListStateMachineAliasesRouter = t.router({
  postXAmzTargetAWSStepFunctionsListStateMachineAliases: t.procedure
    .input(ListStateMachineAliasesInputSchema)
    .output(ListStateMachineAliasesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
