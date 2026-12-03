import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteCollectionRequestSchema, DeleteCollectionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceDeleteCollectionRouter = t.router({
  postXAmzTargetRekognitionServiceDeleteCollection: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteCollectionRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteCollectionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
