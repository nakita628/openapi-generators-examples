import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteUploadRequestSchema, DeleteUploadResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623DeleteUploadRouter = t.router({
  postXAmzTargetDeviceFarm20150623DeleteUpload: t.procedure
    .input(DeleteUploadRequestSchema)
    .output(DeleteUploadResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
