import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetUploadStatusRequestSchema, GetUploadStatusResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetIotThingsGraphFrontEndServiceGetUploadStatusRouter = t.router({
  postXAmzTargetIotThingsGraphFrontEndServiceGetUploadStatus: t.procedure
    .input(Schema.toStandardSchemaV1(GetUploadStatusRequestSchema))
    .output(Schema.toStandardSchemaV1(GetUploadStatusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
