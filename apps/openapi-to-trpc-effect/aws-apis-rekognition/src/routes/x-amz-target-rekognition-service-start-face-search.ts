import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StartFaceSearchRequestSchema, StartFaceSearchResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceStartFaceSearchRouter = t.router({
  postXAmzTargetRekognitionServiceStartFaceSearch: t.procedure
    .input(Schema.toStandardSchemaV1(StartFaceSearchRequestSchema))
    .output(Schema.toStandardSchemaV1(StartFaceSearchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
