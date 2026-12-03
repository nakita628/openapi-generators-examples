import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SearchFacesRequestSchema, SearchFacesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceSearchFacesRouter = t.router({
  postXAmzTargetRekognitionServiceSearchFaces: t.procedure
    .input(Schema.toStandardSchemaV1(SearchFacesRequestSchema))
    .output(Schema.toStandardSchemaV1(SearchFacesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
