import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateSessionRequestSchema, CreateSessionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueCreateSessionRouter = t.router({
  postXAmzTargetAWSGlueCreateSession: t.procedure
    .input(Schema.toStandardSchemaV1(CreateSessionRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateSessionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
