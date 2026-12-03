import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CompareFacesRequestSchema, CompareFacesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceCompareFacesRouter = t.router({
  postXAmzTargetRekognitionServiceCompareFaces: t.procedure
    .input(Schema.toStandardSchemaV1(CompareFacesRequestSchema))
    .output(Schema.toStandardSchemaV1(CompareFacesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
