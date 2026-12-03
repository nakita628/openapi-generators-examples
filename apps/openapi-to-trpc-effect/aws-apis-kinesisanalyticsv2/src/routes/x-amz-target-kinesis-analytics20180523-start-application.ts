import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StartApplicationRequestSchema, StartApplicationResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesisAnalytics20180523StartApplicationRouter = t.router({
  postXAmzTargetKinesisAnalytics20180523StartApplication: t.procedure
    .input(Schema.toStandardSchemaV1(StartApplicationRequestSchema))
    .output(Schema.toStandardSchemaV1(StartApplicationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
