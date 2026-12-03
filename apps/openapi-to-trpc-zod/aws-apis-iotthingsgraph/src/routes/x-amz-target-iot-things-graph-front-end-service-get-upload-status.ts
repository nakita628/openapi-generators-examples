import { initTRPC, TRPCError } from '@trpc/server'
import { GetUploadStatusRequestSchema, GetUploadStatusResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetIotThingsGraphFrontEndServiceGetUploadStatusRouter = t.router({
  postXAmzTargetIotThingsGraphFrontEndServiceGetUploadStatus: t.procedure
    .input(GetUploadStatusRequestSchema)
    .output(GetUploadStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
