import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ApproveAssignmentRequestSchema, ApproveAssignmentResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMTurkRequesterServiceV20170117ApproveAssignmentRouter = t.router({
  postXAmzTargetMTurkRequesterServiceV20170117ApproveAssignment: t.procedure
    .input(Schema.toStandardSchemaV1(ApproveAssignmentRequestSchema))
    .output(Schema.toStandardSchemaV1(ApproveAssignmentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
