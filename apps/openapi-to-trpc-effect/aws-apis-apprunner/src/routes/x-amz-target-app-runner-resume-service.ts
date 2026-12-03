import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ResumeServiceRequestSchema, ResumeServiceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAppRunnerResumeServiceRouter = t.router({
  postXAmzTargetAppRunnerResumeService: t.procedure
    .input(Schema.toStandardSchemaV1(ResumeServiceRequestSchema))
    .output(Schema.toStandardSchemaV1(ResumeServiceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
