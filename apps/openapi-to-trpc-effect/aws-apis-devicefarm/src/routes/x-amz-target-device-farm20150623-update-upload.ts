import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateUploadRequestSchema, UpdateUploadResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623UpdateUploadRouter = t.router({
  postXAmzTargetDeviceFarm20150623UpdateUpload: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateUploadRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateUploadResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
