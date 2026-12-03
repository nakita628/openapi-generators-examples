import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RejectAssignmentRequestSchema, RejectAssignmentResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMTurkRequesterServiceV20170117RejectAssignmentRouter = t.router({
  postXAmzTargetMTurkRequesterServiceV20170117RejectAssignment: t.procedure
    .input(Schema.toStandardSchemaV1(RejectAssignmentRequestSchema))
    .output(Schema.toStandardSchemaV1(RejectAssignmentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
