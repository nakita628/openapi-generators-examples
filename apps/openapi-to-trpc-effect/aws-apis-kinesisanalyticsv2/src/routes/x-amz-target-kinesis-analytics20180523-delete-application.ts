import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteApplicationRequestSchema, DeleteApplicationResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesisAnalytics20180523DeleteApplicationRouter = t.router({
  postXAmzTargetKinesisAnalytics20180523DeleteApplication: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteApplicationRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteApplicationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
