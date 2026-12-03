import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StartJobRunRequestSchema, StartJobRunResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueStartJobRunRouter = t.router({
  postXAmzTargetAWSGlueStartJobRun: t.procedure
    .input(Schema.toStandardSchemaV1(StartJobRunRequestSchema))
    .output(Schema.toStandardSchemaV1(StartJobRunResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
