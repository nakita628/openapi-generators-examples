import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteArchiveRequestSchema, DeleteArchiveResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsDeleteArchiveRouter = t.router({
  postXAmzTargetAWSEventsDeleteArchive: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteArchiveRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteArchiveResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
