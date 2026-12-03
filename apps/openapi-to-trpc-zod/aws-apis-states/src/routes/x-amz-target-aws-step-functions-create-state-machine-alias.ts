import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateStateMachineAliasInputSchema,
  CreateStateMachineAliasOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSStepFunctionsCreateStateMachineAliasRouter = t.router({
  postXAmzTargetAWSStepFunctionsCreateStateMachineAlias: t.procedure
    .input(CreateStateMachineAliasInputSchema)
    .output(CreateStateMachineAliasOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
