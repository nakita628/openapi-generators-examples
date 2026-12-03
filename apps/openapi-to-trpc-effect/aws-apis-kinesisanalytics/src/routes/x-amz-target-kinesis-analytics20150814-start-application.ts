import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StartApplicationRequestSchema, StartApplicationResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesisAnalytics20150814StartApplicationRouter = t.router({
  postXAmzTargetKinesisAnalytics20150814StartApplication: t.procedure
    .input(Schema.toStandardSchemaV1(StartApplicationRequestSchema))
    .output(Schema.toStandardSchemaV1(StartApplicationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
