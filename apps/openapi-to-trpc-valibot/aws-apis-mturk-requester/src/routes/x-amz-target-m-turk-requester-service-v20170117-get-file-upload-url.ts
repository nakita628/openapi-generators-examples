import { initTRPC, TRPCError } from '@trpc/server'
import { GetFileUploadURLRequestSchema, GetFileUploadURLResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMTurkRequesterServiceV20170117GetFileUploadURLRouter = t.router({
  postXAmzTargetMTurkRequesterServiceV20170117GetFileUploadURL: t.procedure
    .input(GetFileUploadURLRequestSchema)
    .output(GetFileUploadURLResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
