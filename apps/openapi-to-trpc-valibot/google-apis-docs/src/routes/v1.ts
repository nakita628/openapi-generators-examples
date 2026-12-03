import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          body: v.pipe(BodySchema, v.description('Output only. The main body of the document.')),
          documentId: v.pipe(v.string(), v.description('Output only. The ID of the document.')),
          documentStyle: v.pipe(
            DocumentStyleSchema,
            v.description('Output only. The style of the document.'),
          ),
          footers: v.pipe(
            v.record(v.string(), FooterSchema),
            v.description('Output only. The footers in the document, keyed by footer ID.'),
          ),
          footnotes: v.pipe(
            v.record(v.string(), FootnoteSchema),
            v.description('Output only. The footnotes in the document, keyed by footnote ID.'),
          ),
          headers: v.pipe(
            v.record(v.string(), HeaderSchema),
            v.description('Output only. The headers in the document, keyed by header ID.'),
          ),
          inlineObjects: v.pipe(
            v.record(v.string(), InlineObjectSchema),
            v.description('Output only. The inline objects in the document, keyed by object ID.'),
          ),
          lists: v.pipe(
            v.record(v.string(), ListSchema),
            v.description('Output only. The lists in the document, keyed by list ID.'),
          ),
          namedRanges: v.pipe(
            v.record(v.string(), NamedRangesSchema),
            v.description('Output only. The named ranges in the document, keyed by name.'),
          ),
          namedStyles: v.pipe(
            NamedStylesSchema,
            v.description('Output only. The named styles of the document.'),
          ),
          positionedObjects: v.pipe(
            v.record(v.string(), PositionedObjectSchema),
            v.description(
              'Output only. The positioned objects in the document, keyed by object ID.',
            ),
          ),
          revisionId: v.pipe(
            v.string(),
            v.description(
              'Output only. The revision ID of the document. Can be used in update requests to specify which revision of a document to apply updates to and how the request should behave if the document has been edited since that revision. Only populated if the user has edit access to the document. The revision ID is not a sequential number but an opaque string. The format of the revision ID might change over time. A returned revision ID is only guaranteed to be valid for 24 hours after it has been returned and cannot be shared across users. If the revision ID is unchanged between calls, then the document has not changed. Conversely, a changed ID (for the same document and user) usually means the document has been updated. However, a changed ID can also be due to internal factors such as ID format changes.',
            ),
          ),
          suggestedDocumentStyleChanges: v.pipe(
            v.record(v.string(), SuggestedDocumentStyleSchema),
            v.description(
              'Output only. The suggested changes to the style of the document, keyed by suggestion ID.',
            ),
          ),
          suggestedNamedStylesChanges: v.pipe(
            v.record(v.string(), SuggestedNamedStylesSchema),
            v.description(
              'Output only. The suggested changes to the named styles of the document, keyed by suggestion ID.',
            ),
          ),
          suggestionsViewMode: v.pipe(
            v.picklist([
              'DEFAULT_FOR_CURRENT_ACCESS',
              'SUGGESTIONS_INLINE',
              'PREVIEW_SUGGESTIONS_ACCEPTED',
              'PREVIEW_WITHOUT_SUGGESTIONS',
            ]),
            v.description(
              'Output only. The suggestions view mode applied to the document. Note: When editing a document, changes must be based on a document with SUGGESTIONS_INLINE.',
            ),
          ),
          title: v.pipe(v.string(), v.description('The title of the document.')),
        }),
      ),
    )
    .output(DocumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DocumentsDocumentId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        documentId: v.string(),
        suggestionsViewMode: v.optional(
          v.picklist([
            'DEFAULT_FOR_CURRENT_ACCESS',
            'SUGGESTIONS_INLINE',
            'PREVIEW_SUGGESTIONS_ACCEPTED',
            'PREVIEW_WITHOUT_SUGGESTIONS',
          ]),
        ),
      }),
    )
    .output(DocumentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DocumentsDocumentIdBatchUpdate: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        documentId: v.string(),
        requests: v.optional(
          v.pipe(
            v.array(RequestSchema),
            v.description('A list of updates to apply to the document.'),
          ),
        ),
        writeControl: v.optional(
          v.pipe(
            WriteControlSchema,
            v.description('Provides control over how write requests are executed.'),
          ),
        ),
      }),
    )
    .output(BatchUpdateDocumentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
