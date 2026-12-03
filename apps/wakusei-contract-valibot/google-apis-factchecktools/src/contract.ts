import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewAuthorSchema,
  GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkupPageSchema,
  GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkupSchema,
  GoogleFactcheckingFactchecktoolsV1alpha1FactCheckedClaimSearchResponseSchema,
  GoogleFactcheckingFactchecktoolsV1alpha1ListClaimReviewMarkupPagesResponseSchema,
  GoogleProtobufEmptySchema,
} from './components'

export const contract = {
  getV1alpha1ClaimsSearch: oc
    .route({
      method: 'GET',
      path: '/v1alpha1/claims:search',
      tags: ['claims'],
      description: 'Search through fact-checked claims.',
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
        languageCode: v.optional(v.string()),
        maxAgeDays: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
        query: v.optional(v.string()),
        reviewPublisherSiteFilter: v.optional(v.string()),
      }),
    )
    .output(GoogleFactcheckingFactchecktoolsV1alpha1FactCheckedClaimSearchResponseSchema),
  getV1alpha1Pages: oc
    .route({
      method: 'GET',
      path: '/v1alpha1/pages',
      tags: ['pages'],
      description: 'List the `ClaimReview` markup pages for a specific URL or for an organization.',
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
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        organization: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
        url: v.optional(v.string()),
      }),
    )
    .output(GoogleFactcheckingFactchecktoolsV1alpha1ListClaimReviewMarkupPagesResponseSchema),
  postV1alpha1Pages: oc
    .route({
      method: 'POST',
      path: '/v1alpha1/pages',
      tags: ['pages'],
      description: 'Create `ClaimReview` markup on a page.',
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
        claimReviewAuthor: v.optional(
          GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewAuthorSchema,
        ),
        claimReviewMarkups: v.optional(
          v.pipe(
            v.array(GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkupSchema),
            v.description(
              'A list of individual claim reviews for this page. Each item in the list corresponds to one `ClaimReview` element.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name of this `ClaimReview` markup page resource, in the form of `pages/{page_id}`. Except for update requests, this field is output-only and should not be set by the user.',
            ),
          ),
        ),
        pageUrl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The URL of the page associated with this `ClaimReview` markup. While every individual `ClaimReview` has its own URL field, semantically this is a page-level field, and each `ClaimReview` on this page will use this value unless individually overridden. Corresponds to `ClaimReview.url`',
            ),
          ),
        ),
        publishDate: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The date when the fact check was published. Similar to the URL, semantically this is a page-level field, and each `ClaimReview` on this page will contain the same value. Corresponds to `ClaimReview.datePublished`',
            ),
          ),
        ),
        versionId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The version ID for this markup. Except for update requests, this field is output-only and should not be set by the user.',
            ),
          ),
        ),
      }),
    )
    .output(GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkupPageSchema),
  getV1alpha1Name: oc
    .route({
      method: 'GET',
      path: '/v1alpha1/{name}',
      tags: ['pages'],
      description: 'Get all `ClaimReview` markup on a page.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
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
      }),
    )
    .output(GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkupPageSchema),
  putV1alpha1Name: oc
    .route({
      method: 'PUT',
      path: '/v1alpha1/{name}',
      tags: ['pages'],
      description:
        'Update for all `ClaimReview` markup on a page Note that this is a full update. To retain the existing `ClaimReview` markup on a page, first perform a Get operation, then modify the returned markup, and finally call Update with the entire `ClaimReview` markup as the body.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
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
        claimReviewAuthor: v.optional(
          GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewAuthorSchema,
        ),
        claimReviewMarkups: v.optional(
          v.pipe(
            v.array(GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkupSchema),
            v.description(
              'A list of individual claim reviews for this page. Each item in the list corresponds to one `ClaimReview` element.',
            ),
          ),
        ),
        pageUrl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The URL of the page associated with this `ClaimReview` markup. While every individual `ClaimReview` has its own URL field, semantically this is a page-level field, and each `ClaimReview` on this page will use this value unless individually overridden. Corresponds to `ClaimReview.url`',
            ),
          ),
        ),
        publishDate: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The date when the fact check was published. Similar to the URL, semantically this is a page-level field, and each `ClaimReview` on this page will contain the same value. Corresponds to `ClaimReview.datePublished`',
            ),
          ),
        ),
        versionId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The version ID for this markup. Except for update requests, this field is output-only and should not be set by the user.',
            ),
          ),
        ),
      }),
    )
    .output(GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkupPageSchema),
  deleteV1alpha1Name: oc
    .route({
      method: 'DELETE',
      path: '/v1alpha1/{name}',
      tags: ['pages'],
      description: 'Delete all `ClaimReview` markup on a page.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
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
      }),
    )
    .output(GoogleProtobufEmptySchema),
}
