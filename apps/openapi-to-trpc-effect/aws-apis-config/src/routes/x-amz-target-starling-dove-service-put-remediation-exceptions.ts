import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  PutRemediationExceptionsRequestSchema,
  PutRemediationExceptionsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServicePutRemediationExceptionsRouter = t.router({
  postXAmzTargetStarlingDoveServicePutRemediationExceptions: t.procedure
    .input(Schema.toStandardSchemaV1(PutRemediationExceptionsRequestSchema))
    .output(Schema.toStandardSchemaV1(PutRemediationExceptionsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
