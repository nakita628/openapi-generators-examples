import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TerminateSessionRequestSchema, TerminateSessionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMTerminateSessionRouter = t.router({
  postXAmzTargetAmazonSSMTerminateSession: t.procedure
    .input(Schema.toStandardSchemaV1(TerminateSessionRequestSchema))
    .output(Schema.toStandardSchemaV1(TerminateSessionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
