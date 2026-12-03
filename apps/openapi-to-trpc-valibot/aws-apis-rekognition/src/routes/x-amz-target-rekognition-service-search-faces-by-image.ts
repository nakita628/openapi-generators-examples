import { initTRPC, TRPCError } from '@trpc/server'
import { SearchFacesByImageRequestSchema, SearchFacesByImageResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceSearchFacesByImageRouter = t.router({
  postXAmzTargetRekognitionServiceSearchFacesByImage: t.procedure
    .input(SearchFacesByImageRequestSchema)
    .output(SearchFacesByImageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
