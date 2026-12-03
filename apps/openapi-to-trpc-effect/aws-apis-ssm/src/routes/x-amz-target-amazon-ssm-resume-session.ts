import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ResumeSessionRequestSchema, ResumeSessionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMResumeSessionRouter = t.router({
  postXAmzTargetAmazonSSMResumeSession: t.procedure
    .input(Schema.toStandardSchemaV1(ResumeSessionRequestSchema))
    .output(Schema.toStandardSchemaV1(ResumeSessionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
