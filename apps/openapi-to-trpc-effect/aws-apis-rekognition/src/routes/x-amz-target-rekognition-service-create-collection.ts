import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateCollectionRequestSchema, CreateCollectionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceCreateCollectionRouter = t.router({
  postXAmzTargetRekognitionServiceCreateCollection: t.procedure
    .input(Schema.toStandardSchemaV1(CreateCollectionRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateCollectionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
