import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DocumentSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const documentsDuplicateRouter = t.router({
  postDocumentsDuplicate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({
            description:
              'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
          }),
          title: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ).annotate({ description: 'New title for the duplicated document' }),
          ),
          recursive: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether child documents should also be duplicated',
            }),
          ),
          publish: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the new document should be published',
            }),
          ),
          collectionId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Identifier for the collection the document should be copied to',
            }),
          ),
          parentDocumentId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Identifier for the parent document the document should be copied to',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({ documents: Schema.optionalKey(Schema.Array(DocumentSchema)) }),
          ),
          policies: Schema.optionalKey(Schema.Array(PolicySchema)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
