import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateApplicationRequestSchema, UpdateApplicationResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesisAnalytics20150814UpdateApplicationRouter = t.router({
  postXAmzTargetKinesisAnalytics20150814UpdateApplication: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateApplicationRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateApplicationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
