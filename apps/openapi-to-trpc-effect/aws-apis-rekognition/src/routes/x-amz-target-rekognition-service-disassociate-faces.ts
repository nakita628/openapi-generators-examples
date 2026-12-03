import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DisassociateFacesRequestSchema, DisassociateFacesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceDisassociateFacesRouter = t.router({
  postXAmzTargetRekognitionServiceDisassociateFaces: t.procedure
    .input(Schema.toStandardSchemaV1(DisassociateFacesRequestSchema))
    .output(Schema.toStandardSchemaV1(DisassociateFacesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
