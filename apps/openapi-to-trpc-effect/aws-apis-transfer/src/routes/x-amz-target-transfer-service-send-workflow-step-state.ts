import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  SendWorkflowStepStateRequestSchema,
  SendWorkflowStepStateResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceSendWorkflowStepStateRouter = t.router({
  postXAmzTargetTransferServiceSendWorkflowStepState: t.procedure
    .input(Schema.toStandardSchemaV1(SendWorkflowStepStateRequestSchema))
    .output(Schema.toStandardSchemaV1(SendWorkflowStepStateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
