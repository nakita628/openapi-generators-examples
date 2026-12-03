import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteRemediationExceptionsRequestSchema,
  DeleteRemediationExceptionsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDeleteRemediationExceptionsRouter = t.router({
  postXAmzTargetStarlingDoveServiceDeleteRemediationExceptions: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteRemediationExceptionsRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteRemediationExceptionsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
