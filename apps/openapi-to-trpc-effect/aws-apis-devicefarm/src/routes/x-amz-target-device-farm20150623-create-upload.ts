import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateUploadRequestSchema, CreateUploadResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623CreateUploadRouter = t.router({
  postXAmzTargetDeviceFarm20150623CreateUpload: t.procedure
    .input(Schema.toStandardSchemaV1(CreateUploadRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateUploadResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
