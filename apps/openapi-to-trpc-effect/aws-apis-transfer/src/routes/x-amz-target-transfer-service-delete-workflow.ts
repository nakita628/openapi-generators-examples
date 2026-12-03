import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteWorkflowRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceDeleteWorkflowRouter = t.router({
  postXAmzTargetTransferServiceDeleteWorkflow: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteWorkflowRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
