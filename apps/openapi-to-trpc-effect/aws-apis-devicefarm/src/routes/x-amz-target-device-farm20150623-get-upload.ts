import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetUploadRequestSchema, GetUploadResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623GetUploadRouter = t.router({
  postXAmzTargetDeviceFarm20150623GetUpload: t.procedure
    .input(Schema.toStandardSchemaV1(GetUploadRequestSchema))
    .output(Schema.toStandardSchemaV1(GetUploadResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
