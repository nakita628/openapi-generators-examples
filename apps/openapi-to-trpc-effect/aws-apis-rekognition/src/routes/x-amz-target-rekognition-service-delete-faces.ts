import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteFacesRequestSchema, DeleteFacesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceDeleteFacesRouter = t.router({
  postXAmzTargetRekognitionServiceDeleteFaces: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteFacesRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteFacesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
