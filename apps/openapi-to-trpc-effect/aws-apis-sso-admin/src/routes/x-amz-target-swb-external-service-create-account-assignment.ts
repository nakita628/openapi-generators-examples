import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateAccountAssignmentRequestSchema,
  CreateAccountAssignmentResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSWBExternalServiceCreateAccountAssignmentRouter = t.router({
  postXAmzTargetSWBExternalServiceCreateAccountAssignment: t.procedure
    .input(Schema.toStandardSchemaV1(CreateAccountAssignmentRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateAccountAssignmentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
