import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteUploadRequestSchema, DeleteUploadResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623DeleteUploadRouter = t.router({
  postXAmzTargetDeviceFarm20150623DeleteUpload: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteUploadRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteUploadResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
