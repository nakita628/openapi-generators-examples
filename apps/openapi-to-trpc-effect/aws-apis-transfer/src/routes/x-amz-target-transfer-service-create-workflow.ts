import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateWorkflowRequestSchema, CreateWorkflowResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceCreateWorkflowRouter = t.router({
  postXAmzTargetTransferServiceCreateWorkflow: t.procedure
    .input(Schema.toStandardSchemaV1(CreateWorkflowRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateWorkflowResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
