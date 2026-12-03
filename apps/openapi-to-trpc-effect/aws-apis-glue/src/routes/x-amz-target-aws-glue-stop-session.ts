import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StopSessionRequestSchema, StopSessionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueStopSessionRouter = t.router({
  postXAmzTargetAWSGlueStopSession: t.procedure
    .input(Schema.toStandardSchemaV1(StopSessionRequestSchema))
    .output(Schema.toStandardSchemaV1(StopSessionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
