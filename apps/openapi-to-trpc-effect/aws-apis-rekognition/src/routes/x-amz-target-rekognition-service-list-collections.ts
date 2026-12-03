import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListCollectionsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceListCollectionsRouter = t.router({
  postXAmzTargetRekognitionServiceListCollections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListCollectionsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
