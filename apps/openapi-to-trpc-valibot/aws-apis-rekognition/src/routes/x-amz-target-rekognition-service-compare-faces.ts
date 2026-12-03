import { initTRPC, TRPCError } from '@trpc/server'
import { CompareFacesRequestSchema, CompareFacesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceCompareFacesRouter = t.router({
  postXAmzTargetRekognitionServiceCompareFaces: t.procedure
    .input(CompareFacesRequestSchema)
    .output(CompareFacesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
