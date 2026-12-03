import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateApplicationRequestSchema, CreateApplicationResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesisAnalytics20150814CreateApplicationRouter = t.router({
  postXAmzTargetKinesisAnalytics20150814CreateApplication: t.procedure
    .input(Schema.toStandardSchemaV1(CreateApplicationRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateApplicationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
