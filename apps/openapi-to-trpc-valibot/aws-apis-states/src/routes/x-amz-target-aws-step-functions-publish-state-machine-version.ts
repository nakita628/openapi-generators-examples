import { initTRPC, TRPCError } from '@trpc/server'
import {
  PublishStateMachineVersionInputSchema,
  PublishStateMachineVersionOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSStepFunctionsPublishStateMachineVersionRouter = t.router({
  postXAmzTargetAWSStepFunctionsPublishStateMachineVersion: t.procedure
    .input(PublishStateMachineVersionInputSchema)
    .output(PublishStateMachineVersionOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
