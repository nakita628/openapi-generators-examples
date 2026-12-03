import { initTRPC, TRPCError } from '@trpc/server'
import { StartFaceSearchRequestSchema, StartFaceSearchResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceStartFaceSearchRouter = t.router({
  postXAmzTargetRekognitionServiceStartFaceSearch: t.procedure
    .input(StartFaceSearchRequestSchema)
    .output(StartFaceSearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
