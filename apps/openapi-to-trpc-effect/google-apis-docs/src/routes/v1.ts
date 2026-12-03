import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  BatchUpdateDocumentResponseSchema,
  BodySchema,
  DocumentSchema,
  DocumentStyleSchema,
  FooterSchema,
  FootnoteSchema,
  HeaderSchema,
  InlineObjectSchema,
  ListSchema,
  NamedRangesSchema,
  NamedStylesSchema,
  PositionedObjectSchema,
  RequestSchema,
  SuggestedDocumentStyleSchema,
  SuggestedNamedStylesSchema,
  WriteControlSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1Documents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          body: Schema.optionalKey(
            BodySchema.annotate({ description: 'Output only. The main body of the document.' }),
          ),
          documentId: Schema.optionalKey(
            Schema.String.annotate({ description: 'Output only. The ID of the document.' }),
          ),
          documentStyle: Schema.optionalKey(
            DocumentStyleSchema.annotate({
              description: 'Output only. The style of the document.',
            }),
          ),
          footers: Schema.optionalKey(
            Schema.Record(Schema.String, FooterSchema).annotate({
              description: 'Output only. The footers in the document, keyed by footer ID.',
            }),
          ),
          footnotes: Schema.optionalKey(
            Schema.Record(Schema.String, FootnoteSchema).annotate({
              description: 'Output only. The footnotes in the document, keyed by footnote ID.',
            }),
          ),
          headers: Schema.optionalKey(
            Schema.Record(Schema.String, HeaderSchema).annotate({
              description: 'Output only. The headers in the document, keyed by header ID.',
            }),
          ),
          inlineObjects: Schema.optionalKey(
            Schema.Record(Schema.String, InlineObjectSchema).annotate({
              description: 'Output only. The inline objects in the document, keyed by object ID.',
            }),
          ),
          lists: Schema.optionalKey(
            Schema.Record(Schema.String, ListSchema).annotate({
              description: 'Output only. The lists in the document, keyed by list ID.',
            }),
          ),
          namedRanges: Schema.optionalKey(
            Schema.Record(Schema.String, NamedRangesSchema).annotate({
              description: 'Output only. The named ranges in the document, keyed by name.',
            }),
          ),
          namedStyles: Schema.optionalKey(
            NamedStylesSchema.annotate({
              description: 'Output only. The named styles of the document.',
            }),
          ),
          positionedObjects: Schema.optionalKey(
            Schema.Record(Schema.String, PositionedObjectSchema).annotate({
              description:
                'Output only. The positioned objects in the document, keyed by object ID.',
            }),
          ),
          revisionId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. The revision ID of the document. Can be used in update requests to specify which revision of a document to apply updates to and how the request should behave if the document has been edited since that revision. Only populated if the user has edit access to the document. The revision ID is not a sequential number but an opaque string. The format of the revision ID might change over time. A returned revision ID is only guaranteed to be valid for 24 hours after it has been returned and cannot be shared across users. If the revision ID is unchanged between calls, then the document has not changed. Conversely, a changed ID (for the same document and user) usually means the document has been updated. However, a changed ID can also be due to internal factors such as ID format changes.',
            }),
          ),
          suggestedDocumentStyleChanges: Schema.optionalKey(
            Schema.Record(Schema.String, SuggestedDocumentStyleSchema).annotate({
              description:
                'Output only. The suggested changes to the style of the document, keyed by suggestion ID.',
            }),
          ),
          suggestedNamedStylesChanges: Schema.optionalKey(
            Schema.Record(Schema.String, SuggestedNamedStylesSchema).annotate({
              description:
                'Output only. The suggested changes to the named styles of the document, keyed by suggestion ID.',
            }),
          ),
          suggestionsViewMode: Schema.optionalKey(
            Schema.Literals([
              'DEFAULT_FOR_CURRENT_ACCESS',
              'SUGGESTIONS_INLINE',
              'PREVIEW_SUGGESTIONS_ACCEPTED',
              'PREVIEW_WITHOUT_SUGGESTIONS',
            ]).annotate({
              description:
                'Output only. The suggestions view mode applied to the document. Note: When editing a document, changes must be based on a document with SUGGESTIONS_INLINE.',
            }),
          ),
          title: Schema.optionalKey(
            Schema.String.annotate({ description: 'The title of the document.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DocumentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DocumentsDocumentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          documentId: Schema.String,
          suggestionsViewMode: Schema.optionalKey(
            Schema.Literals([
              'DEFAULT_FOR_CURRENT_ACCESS',
              'SUGGESTIONS_INLINE',
              'PREVIEW_SUGGESTIONS_ACCEPTED',
              'PREVIEW_WITHOUT_SUGGESTIONS',
            ]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DocumentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DocumentsDocumentIdBatchUpdate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          documentId: Schema.String,
          requests: Schema.optionalKey(
            Schema.Array(RequestSchema).annotate({
              description: 'A list of updates to apply to the document.',
            }),
          ),
          writeControl: Schema.optionalKey(
            WriteControlSchema.annotate({
              description: 'Provides control over how write requests are executed.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchUpdateDocumentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
