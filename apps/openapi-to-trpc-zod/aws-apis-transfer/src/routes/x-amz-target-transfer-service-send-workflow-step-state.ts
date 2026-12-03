import { initTRPC, TRPCError } from '@trpc/server'
import {
  SendWorkflowStepStateRequestSchema,
  SendWorkflowStepStateResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceSendWorkflowStepStateRouter = t.router({
  postXAmzTargetTransferServiceSendWorkflowStepState: t.procedure
    .input(SendWorkflowStepStateRequestSchema)
    .output(SendWorkflowStepStateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
