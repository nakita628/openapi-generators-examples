import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteAccountAssignmentRequestSchema,
  DeleteAccountAssignmentResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSWBExternalServiceDeleteAccountAssignmentRouter = t.router({
  postXAmzTargetSWBExternalServiceDeleteAccountAssignment: t.procedure
    .input(DeleteAccountAssignmentRequestSchema)
    .output(DeleteAccountAssignmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
