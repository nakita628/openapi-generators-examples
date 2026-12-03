import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteStateMachineVersionInputSchema,
  DeleteStateMachineVersionOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSStepFunctionsDeleteStateMachineVersionRouter = t.router({
  postXAmzTargetAWSStepFunctionsDeleteStateMachineVersion: t.procedure
    .input(DeleteStateMachineVersionInputSchema)
    .output(DeleteStateMachineVersionOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
