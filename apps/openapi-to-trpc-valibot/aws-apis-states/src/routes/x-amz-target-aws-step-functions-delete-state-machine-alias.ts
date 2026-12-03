import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteStateMachineAliasInputSchema,
  DeleteStateMachineAliasOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSStepFunctionsDeleteStateMachineAliasRouter = t.router({
  postXAmzTargetAWSStepFunctionsDeleteStateMachineAlias: t.procedure
    .input(DeleteStateMachineAliasInputSchema)
    .output(DeleteStateMachineAliasOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
