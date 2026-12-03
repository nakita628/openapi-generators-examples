import { initTRPC, TRPCError } from '@trpc/server'
import { AssociateFacesRequestSchema, AssociateFacesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceAssociateFacesRouter = t.router({
  postXAmzTargetRekognitionServiceAssociateFaces: t.procedure
    .input(AssociateFacesRequestSchema)
    .output(AssociateFacesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
