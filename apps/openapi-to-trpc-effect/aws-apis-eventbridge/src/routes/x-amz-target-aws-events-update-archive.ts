import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateArchiveRequestSchema, UpdateArchiveResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsUpdateArchiveRouter = t.router({
  postXAmzTargetAWSEventsUpdateArchive: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateArchiveRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateArchiveResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
