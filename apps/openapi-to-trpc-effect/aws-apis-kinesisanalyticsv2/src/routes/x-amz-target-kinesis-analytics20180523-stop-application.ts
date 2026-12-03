import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StopApplicationRequestSchema, StopApplicationResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesisAnalytics20180523StopApplicationRouter = t.router({
  postXAmzTargetKinesisAnalytics20180523StopApplication: t.procedure
    .input(Schema.toStandardSchemaV1(StopApplicationRequestSchema))
    .output(Schema.toStandardSchemaV1(StopApplicationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
