import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        body: BodySchema.meta({
          description: 'Output only. The main body of the document.',
        }).exactOptional(),
        documentId: z
          .string()
          .meta({ description: 'Output only. The ID of the document.' })
          .exactOptional(),
        documentStyle: DocumentStyleSchema.meta({
          description: 'Output only. The style of the document.',
        }).exactOptional(),
        footers: z
          .record(z.string(), FooterSchema)
          .meta({ description: 'Output only. The footers in the document, keyed by footer ID.' })
          .exactOptional(),
        footnotes: z
          .record(z.string(), FootnoteSchema)
          .meta({
            description: 'Output only. The footnotes in the document, keyed by footnote ID.',
          })
          .exactOptional(),
        headers: z
          .record(z.string(), HeaderSchema)
          .meta({ description: 'Output only. The headers in the document, keyed by header ID.' })
          .exactOptional(),
        inlineObjects: z
          .record(z.string(), InlineObjectSchema)
          .meta({
            description: 'Output only. The inline objects in the document, keyed by object ID.',
          })
          .exactOptional(),
        lists: z
          .record(z.string(), ListSchema)
          .meta({ description: 'Output only. The lists in the document, keyed by list ID.' })
          .exactOptional(),
        namedRanges: z
          .record(z.string(), NamedRangesSchema)
          .meta({ description: 'Output only. The named ranges in the document, keyed by name.' })
          .exactOptional(),
        namedStyles: NamedStylesSchema.meta({
          description: 'Output only. The named styles of the document.',
        }).exactOptional(),
        positionedObjects: z
          .record(z.string(), PositionedObjectSchema)
          .meta({
            description: 'Output only. The positioned objects in the document, keyed by object ID.',
          })
          .exactOptional(),
        revisionId: z
          .string()
          .meta({
            description:
              'Output only. The revision ID of the document. Can be used in update requests to specify which revision of a document to apply updates to and how the request should behave if the document has been edited since that revision. Only populated if the user has edit access to the document. The revision ID is not a sequential number but an opaque string. The format of the revision ID might change over time. A returned revision ID is only guaranteed to be valid for 24 hours after it has been returned and cannot be shared across users. If the revision ID is unchanged between calls, then the document has not changed. Conversely, a changed ID (for the same document and user) usually means the document has been updated. However, a changed ID can also be due to internal factors such as ID format changes.',
          })
          .exactOptional(),
        suggestedDocumentStyleChanges: z
          .record(z.string(), SuggestedDocumentStyleSchema)
          .meta({
            description:
              'Output only. The suggested changes to the style of the document, keyed by suggestion ID.',
          })
          .exactOptional(),
        suggestedNamedStylesChanges: z
          .record(z.string(), SuggestedNamedStylesSchema)
          .meta({
            description:
              'Output only. The suggested changes to the named styles of the document, keyed by suggestion ID.',
          })
          .exactOptional(),
        suggestionsViewMode: z
          .enum([
            'DEFAULT_FOR_CURRENT_ACCESS',
            'SUGGESTIONS_INLINE',
            'PREVIEW_SUGGESTIONS_ACCEPTED',
            'PREVIEW_WITHOUT_SUGGESTIONS',
          ])
          .meta({
            description:
              'Output only. The suggestions view mode applied to the document. Note: When editing a document, changes must be based on a document with SUGGESTIONS_INLINE.',
          })
          .exactOptional(),
        title: z.string().meta({ description: 'The title of the document.' }).exactOptional(),
      }),
    )
    .output(DocumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DocumentsDocumentId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        documentId: z.string(),
        suggestionsViewMode: z
          .enum([
            'DEFAULT_FOR_CURRENT_ACCESS',
            'SUGGESTIONS_INLINE',
            'PREVIEW_SUGGESTIONS_ACCEPTED',
            'PREVIEW_WITHOUT_SUGGESTIONS',
          ])
          .exactOptional(),
      }),
    )
    .output(DocumentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DocumentsDocumentIdBatchUpdate: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        documentId: z.string(),
        requests: z
          .array(RequestSchema)
          .meta({ description: 'A list of updates to apply to the document.' })
          .exactOptional(),
        writeControl: WriteControlSchema.meta({
          description: 'Provides control over how write requests are executed.',
        }).exactOptional(),
      }),
    )
    .output(BatchUpdateDocumentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
