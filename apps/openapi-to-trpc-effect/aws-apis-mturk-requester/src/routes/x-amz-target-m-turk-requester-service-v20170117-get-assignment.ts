import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetAssignmentRequestSchema, GetAssignmentResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMTurkRequesterServiceV20170117GetAssignmentRouter = t.router({
  postXAmzTargetMTurkRequesterServiceV20170117GetAssignment: t.procedure
    .input(Schema.toStandardSchemaV1(GetAssignmentRequestSchema))
    .output(Schema.toStandardSchemaV1(GetAssignmentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
