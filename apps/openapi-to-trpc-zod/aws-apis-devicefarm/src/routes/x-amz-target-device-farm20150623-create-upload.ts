import { initTRPC, TRPCError } from '@trpc/server'
import { CreateUploadRequestSchema, CreateUploadResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623CreateUploadRouter = t.router({
  postXAmzTargetDeviceFarm20150623CreateUpload: t.procedure
    .input(CreateUploadRequestSchema)
    .output(CreateUploadResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
