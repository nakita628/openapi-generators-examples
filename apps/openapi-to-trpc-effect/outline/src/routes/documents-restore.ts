import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DocumentSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const documentsRestoreRouter = t.router({
  postDocumentsRestore: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({
            description:
              'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
            jsonSchemaExamples: ['hDYep1TPAM'],
          }),
          collectionId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Identifier for the collection to restore the document to.',
            }),
          ),
          revisionId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Identifier for the revision to restore to.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(DocumentSchema),
          policies: Schema.optionalKey(Schema.Array(PolicySchema)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
