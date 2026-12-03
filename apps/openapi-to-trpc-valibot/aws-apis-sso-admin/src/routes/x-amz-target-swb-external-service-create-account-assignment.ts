import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateAccountAssignmentRequestSchema,
  CreateAccountAssignmentResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSWBExternalServiceCreateAccountAssignmentRouter = t.router({
  postXAmzTargetSWBExternalServiceCreateAccountAssignment: t.procedure
    .input(CreateAccountAssignmentRequestSchema)
    .output(CreateAccountAssignmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
