import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteAccountAssignmentRequestSchema,
  DeleteAccountAssignmentResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSWBExternalServiceDeleteAccountAssignmentRouter = t.router({
  postXAmzTargetSWBExternalServiceDeleteAccountAssignment: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteAccountAssignmentRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteAccountAssignmentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
