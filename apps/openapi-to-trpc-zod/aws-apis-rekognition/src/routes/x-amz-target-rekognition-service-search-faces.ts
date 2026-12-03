import { initTRPC, TRPCError } from '@trpc/server'
import { SearchFacesRequestSchema, SearchFacesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceSearchFacesRouter = t.router({
  postXAmzTargetRekognitionServiceSearchFaces: t.procedure
    .input(SearchFacesRequestSchema)
    .output(SearchFacesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
