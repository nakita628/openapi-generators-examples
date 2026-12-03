import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateArchiveRequestSchema, CreateArchiveResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsCreateArchiveRouter = t.router({
  postXAmzTargetAWSEventsCreateArchive: t.procedure
    .input(Schema.toStandardSchemaV1(CreateArchiveRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateArchiveResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
