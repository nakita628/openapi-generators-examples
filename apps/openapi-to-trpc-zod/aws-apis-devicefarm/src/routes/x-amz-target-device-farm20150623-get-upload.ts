import { initTRPC, TRPCError } from '@trpc/server'
import { GetUploadRequestSchema, GetUploadResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623GetUploadRouter = t.router({
  postXAmzTargetDeviceFarm20150623GetUpload: t.procedure
    .input(GetUploadRequestSchema)
    .output(GetUploadResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
