import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteFacesRequestSchema, DeleteFacesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceDeleteFacesRouter = t.router({
  postXAmzTargetRekognitionServiceDeleteFaces: t.procedure
    .input(DeleteFacesRequestSchema)
    .output(DeleteFacesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
