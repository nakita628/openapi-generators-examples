import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SearchUsersByImageRequestSchema, SearchUsersByImageResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceSearchUsersByImageRouter = t.router({
  postXAmzTargetRekognitionServiceSearchUsersByImage: t.procedure
    .input(Schema.toStandardSchemaV1(SearchUsersByImageRequestSchema))
    .output(Schema.toStandardSchemaV1(SearchUsersByImageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
