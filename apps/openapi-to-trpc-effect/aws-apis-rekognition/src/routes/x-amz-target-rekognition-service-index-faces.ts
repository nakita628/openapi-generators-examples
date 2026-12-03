import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { IndexFacesRequestSchema, IndexFacesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceIndexFacesRouter = t.router({
  postXAmzTargetRekognitionServiceIndexFaces: t.procedure
    .input(Schema.toStandardSchemaV1(IndexFacesRequestSchema))
    .output(Schema.toStandardSchemaV1(IndexFacesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
