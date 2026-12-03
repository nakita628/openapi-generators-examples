import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StartAutomationExecutionRequestSchema,
  StartAutomationExecutionResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMStartAutomationExecutionRouter = t.router({
  postXAmzTargetAmazonSSMStartAutomationExecution: t.procedure
    .input(Schema.toStandardSchemaV1(StartAutomationExecutionRequestSchema))
    .output(Schema.toStandardSchemaV1(StartAutomationExecutionResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
