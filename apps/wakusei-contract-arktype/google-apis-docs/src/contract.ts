import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'body?': BodySchema,
        'documentId?': type('string').describe('Output only. The ID of the document.'),
        'documentStyle?': DocumentStyleSchema,
        'footers?': type({ '[string]': FooterSchema }).describe(
          'Output only. The footers in the document, keyed by footer ID.',
        ),
        'footnotes?': type({ '[string]': FootnoteSchema }).describe(
          'Output only. The footnotes in the document, keyed by footnote ID.',
        ),
        'headers?': type({ '[string]': HeaderSchema }).describe(
          'Output only. The headers in the document, keyed by header ID.',
        ),
        'inlineObjects?': type({ '[string]': InlineObjectSchema }).describe(
          'Output only. The inline objects in the document, keyed by object ID.',
        ),
        'lists?': type({ '[string]': ListSchema }).describe(
          'Output only. The lists in the document, keyed by list ID.',
        ),
        'namedRanges?': type({ '[string]': NamedRangesSchema }).describe(
          'Output only. The named ranges in the document, keyed by name.',
        ),
        'namedStyles?': NamedStylesSchema,
        'positionedObjects?': type({ '[string]': PositionedObjectSchema }).describe(
          'Output only. The positioned objects in the document, keyed by object ID.',
        ),
        'revisionId?': type('string').describe(
          'Output only. The revision ID of the document. Can be used in update requests to specify which revision of a document to apply updates to and how the request should behave if the document has been edited since that revision. Only populated if the user has edit access to the document. The revision ID is not a sequential number but an opaque string. The format of the revision ID might change over time. A returned revision ID is only guaranteed to be valid for 24 hours after it has been returned and cannot be shared across users. If the revision ID is unchanged between calls, then the document has not changed. Conversely, a changed ID (for the same document and user) usually means the document has been updated. However, a changed ID can also be due to internal factors such as ID format changes.',
        ),
        'suggestedDocumentStyleChanges?': type({
          '[string]': SuggestedDocumentStyleSchema,
        }).describe(
          'Output only. The suggested changes to the style of the document, keyed by suggestion ID.',
        ),
        'suggestedNamedStylesChanges?': type({ '[string]': SuggestedNamedStylesSchema }).describe(
          'Output only. The suggested changes to the named styles of the document, keyed by suggestion ID.',
        ),
        'suggestionsViewMode?': type(
          "'DEFAULT_FOR_CURRENT_ACCESS' | 'SUGGESTIONS_INLINE' | 'PREVIEW_SUGGESTIONS_ACCEPTED' | 'PREVIEW_WITHOUT_SUGGESTIONS'",
        ).describe(
          'Output only. The suggestions view mode applied to the document. Note: When editing a document, changes must be based on a document with SUGGESTIONS_INLINE.',
        ),
        'title?': type('string').describe('The title of the document.'),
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
      type({
        documentId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'suggestionsViewMode?': type(
          "'DEFAULT_FOR_CURRENT_ACCESS' | 'SUGGESTIONS_INLINE' | 'PREVIEW_SUGGESTIONS_ACCEPTED' | 'PREVIEW_WITHOUT_SUGGESTIONS'",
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
      type({
        documentId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'requests?': type(RequestSchema)
          .array()
          .describe('A list of updates to apply to the document.'),
        'writeControl?': WriteControlSchema,
      }),
    )
    .output(BatchUpdateDocumentResponseSchema),
}
