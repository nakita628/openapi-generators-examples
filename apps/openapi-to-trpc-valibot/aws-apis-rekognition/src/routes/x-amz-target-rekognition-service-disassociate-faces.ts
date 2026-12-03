import { initTRPC, TRPCError } from '@trpc/server'
import { DisassociateFacesRequestSchema, DisassociateFacesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceDisassociateFacesRouter = t.router({
  postXAmzTargetRekognitionServiceDisassociateFaces: t.procedure
    .input(DisassociateFacesRequestSchema)
    .output(DisassociateFacesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
