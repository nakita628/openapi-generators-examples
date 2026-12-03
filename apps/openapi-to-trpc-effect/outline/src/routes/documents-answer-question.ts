import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DocumentSchema, PolicySchema, SearchResultSchema } from '../components'

const t = initTRPC.create()

export const documentsAnswerQuestionRouter = t.router({
  postDocumentsAnswerQuestion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['What is our holiday policy?'] }),
          ),
          userId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description:
                'Any documents that have not been edited by the user identifier will be filtered out',
            }),
          ),
          collectionId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'A collection to search within',
            }),
          ),
          documentId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'A document to search within',
            }),
          ),
          statusFilter: Schema.optionalKey(
            Schema.Literals(['draft', 'archived', 'published']).annotate({
              description:
                'Any documents that are not in the specified status will be filtered out',
            }),
          ),
          dateFilter: Schema.optionalKey(
            Schema.Literals(['day', 'week', 'month', 'year']).annotate({
              description:
                'Any documents that have not been updated within the specified period will be filtered out',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          documents: Schema.optionalKey(Schema.Array(DocumentSchema)),
          policies: Schema.optionalKey(Schema.Array(PolicySchema)),
          search: Schema.optionalKey(SearchResultSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
