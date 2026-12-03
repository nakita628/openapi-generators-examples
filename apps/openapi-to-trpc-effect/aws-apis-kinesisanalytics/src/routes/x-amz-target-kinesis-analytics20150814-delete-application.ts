import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteApplicationRequestSchema, DeleteApplicationResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesisAnalytics20150814DeleteApplicationRouter = t.router({
  postXAmzTargetKinesisAnalytics20150814DeleteApplication: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteApplicationRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteApplicationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
