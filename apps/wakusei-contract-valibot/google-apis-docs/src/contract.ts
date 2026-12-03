import { oc } from '@orpc/contract'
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
} from './components'

export const contract = {
  postV1Documents: oc
    .route({
      method: 'POST',
      path: '/v1/documents',
      tags: ['documents'],
      description:
        'Creates a blank document using the title given in the request. Other fields in the request, including any provided content, are ignored. Returns the created document.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        body: v.optional(BodySchema),
        documentId: v.optional(
          v.pipe(v.string(), v.description('Output only. The ID of the document.')),
        ),
        documentStyle: v.optional(DocumentStyleSchema),
        footers: v.optional(
          v.pipe(
            v.record(v.string(), FooterSchema),
            v.description('Output only. The footers in the document, keyed by footer ID.'),
          ),
        ),
        footnotes: v.optional(
          v.pipe(
            v.record(v.string(), FootnoteSchema),
            v.description('Output only. The footnotes in the document, keyed by footnote ID.'),
          ),
        ),
        headers: v.optional(
          v.pipe(
            v.record(v.string(), HeaderSchema),
            v.description('Output only. The headers in the document, keyed by header ID.'),
          ),
        ),
        inlineObjects: v.optional(
          v.pipe(
            v.record(v.string(), InlineObjectSchema),
            v.description('Output only. The inline objects in the document, keyed by object ID.'),
          ),
        ),
        lists: v.optional(
          v.pipe(
            v.record(v.string(), ListSchema),
            v.description('Output only. The lists in the document, keyed by list ID.'),
          ),
        ),
        namedRanges: v.optional(
          v.pipe(
            v.record(v.string(), NamedRangesSchema),
            v.description('Output only. The named ranges in the document, keyed by name.'),
          ),
        ),
        namedStyles: v.optional(NamedStylesSchema),
        positionedObjects: v.optional(
          v.pipe(
            v.record(v.string(), PositionedObjectSchema),
            v.description(
              'Output only. The positioned objects in the document, keyed by object ID.',
            ),
          ),
        ),
        revisionId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The revision ID of the document. Can be used in update requests to specify which revision of a document to apply updates to and how the request should behave if the document has been edited since that revision. Only populated if the user has edit access to the document. The revision ID is not a sequential number but an opaque string. The format of the revision ID might change over time. A returned revision ID is only guaranteed to be valid for 24 hours after it has been returned and cannot be shared across users. If the revision ID is unchanged between calls, then the document has not changed. Conversely, a changed ID (for the same document and user) usually means the document has been updated. However, a changed ID can also be due to internal factors such as ID format changes.',
            ),
          ),
        ),
        suggestedDocumentStyleChanges: v.optional(
          v.pipe(
            v.record(v.string(), SuggestedDocumentStyleSchema),
            v.description(
              'Output only. The suggested changes to the style of the document, keyed by suggestion ID.',
            ),
          ),
        ),
        suggestedNamedStylesChanges: v.optional(
          v.pipe(
            v.record(v.string(), SuggestedNamedStylesSchema),
            v.description(
              'Output only. The suggested changes to the named styles of the document, keyed by suggestion ID.',
            ),
          ),
        ),
        suggestionsViewMode: v.optional(
          v.pipe(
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
        ),
        title: v.optional(v.pipe(v.string(), v.description('The title of the document.'))),
      }),
    )
    .output(DocumentSchema),
  getV1DocumentsDocumentId: oc
    .route({
      method: 'GET',
      path: '/v1/documents/{documentId}',
      tags: ['documents'],
      description: 'Gets the latest version of the specified document.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        documentId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
    .output(DocumentSchema),
  postV1DocumentsDocumentIdBatchUpdate: oc
    .route({
      method: 'POST',
      path: '/v1/documents/{documentId}:batchUpdate',
      tags: ['documents'],
      description:
        'Applies one or more updates to the document. Each request is validated before being applied. If any request is not valid, then the entire request will fail and nothing will be applied. Some requests have replies to give you some information about how they are applied. Other requests do not need to return information; these each return an empty reply. The order of replies matches that of the requests. For example, suppose you call batchUpdate with four updates, and only the third one returns information. The response would have two empty replies, the reply to the third request, and another empty reply, in that order. Because other users may be editing the document, the document might not exactly reflect your changes: your changes may be altered with respect to collaborator changes. If there are no collaborators, the document should reflect your changes. In any case, the updates in your request are guaranteed to be applied together atomically.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        documentId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        requests: v.optional(
          v.pipe(
            v.array(RequestSchema),
            v.description('A list of updates to apply to the document.'),
          ),
        ),
        writeControl: v.optional(WriteControlSchema),
      }),
    )
    .output(BatchUpdateDocumentResponseSchema),
}
