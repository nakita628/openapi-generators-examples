import { initTRPC, TRPCError } from '@trpc/server'
import {
  StopAutomationExecutionRequestSchema,
  StopAutomationExecutionResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMStopAutomationExecutionRouter = t.router({
  postXAmzTargetAmazonSSMStopAutomationExecution: t.procedure
    .input(StopAutomationExecutionRequestSchema)
    .output(StopAutomationExecutionResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
