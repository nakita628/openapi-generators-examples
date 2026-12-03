import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SearchFacesByImageRequestSchema, SearchFacesByImageResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceSearchFacesByImageRouter = t.router({
  postXAmzTargetRekognitionServiceSearchFacesByImage: t.procedure
    .input(Schema.toStandardSchemaV1(SearchFacesByImageRequestSchema))
    .output(Schema.toStandardSchemaV1(SearchFacesByImageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
