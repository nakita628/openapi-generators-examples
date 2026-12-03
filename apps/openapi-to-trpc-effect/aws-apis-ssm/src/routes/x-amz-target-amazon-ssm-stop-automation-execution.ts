import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StopAutomationExecutionRequestSchema,
  StopAutomationExecutionResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMStopAutomationExecutionRouter = t.router({
  postXAmzTargetAmazonSSMStopAutomationExecution: t.procedure
    .input(Schema.toStandardSchemaV1(StopAutomationExecutionRequestSchema))
    .output(Schema.toStandardSchemaV1(StopAutomationExecutionResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
