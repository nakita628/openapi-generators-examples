import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DetectFacesRequestSchema, DetectFacesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceDetectFacesRouter = t.router({
  postXAmzTargetRekognitionServiceDetectFaces: t.procedure
    .input(Schema.toStandardSchemaV1(DetectFacesRequestSchema))
    .output(Schema.toStandardSchemaV1(DetectFacesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
