import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AssociateFacesRequestSchema, AssociateFacesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceAssociateFacesRouter = t.router({
  postXAmzTargetRekognitionServiceAssociateFaces: t.procedure
    .input(Schema.toStandardSchemaV1(AssociateFacesRequestSchema))
    .output(Schema.toStandardSchemaV1(AssociateFacesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
