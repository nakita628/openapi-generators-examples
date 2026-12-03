import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetAutomationExecutionRequestSchema,
  GetAutomationExecutionResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMGetAutomationExecutionRouter = t.router({
  postXAmzTargetAmazonSSMGetAutomationExecution: t.procedure
    .input(Schema.toStandardSchemaV1(GetAutomationExecutionRequestSchema))
    .output(Schema.toStandardSchemaV1(GetAutomationExecutionResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
