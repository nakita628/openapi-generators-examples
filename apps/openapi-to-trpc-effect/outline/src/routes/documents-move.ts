import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CollectionSchema, DocumentSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const documentsMoveRouter = t.router({
  postDocumentsMove: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({
            description:
              'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
            jsonSchemaExamples: ['hDYep1TPAM'],
          }),
          collectionId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          parentDocumentId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          index: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The position index in the collection structure',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({
              documents: Schema.optionalKey(Schema.Array(DocumentSchema)),
              collections: Schema.optionalKey(Schema.Array(CollectionSchema)),
            }),
          ),
          policies: Schema.optionalKey(Schema.Array(PolicySchema)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
