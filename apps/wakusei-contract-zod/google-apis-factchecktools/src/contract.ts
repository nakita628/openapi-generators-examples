import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        languageCode: z.string().exactOptional(),
        maxAgeDays: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        query: z.string().exactOptional(),
        reviewPublisherSiteFilter: z.string().exactOptional(),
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
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        organization: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        url: z.string().exactOptional(),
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
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        claimReviewAuthor:
          GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewAuthorSchema.exactOptional(),
        claimReviewMarkups: z
          .array(GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkupSchema)
          .meta({
            description:
              'A list of individual claim reviews for this page. Each item in the list corresponds to one `ClaimReview` element.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'The name of this `ClaimReview` markup page resource, in the form of `pages/{page_id}`. Except for update requests, this field is output-only and should not be set by the user.',
          })
          .exactOptional(),
        pageUrl: z
          .string()
          .meta({
            description:
              'The URL of the page associated with this `ClaimReview` markup. While every individual `ClaimReview` has its own URL field, semantically this is a page-level field, and each `ClaimReview` on this page will use this value unless individually overridden. Corresponds to `ClaimReview.url`',
          })
          .exactOptional(),
        publishDate: z
          .string()
          .meta({
            description:
              'The date when the fact check was published. Similar to the URL, semantically this is a page-level field, and each `ClaimReview` on this page will contain the same value. Corresponds to `ClaimReview.datePublished`',
          })
          .exactOptional(),
        versionId: z
          .string()
          .meta({
            description:
              'The version ID for this markup. Except for update requests, this field is output-only and should not be set by the user.',
          })
          .exactOptional(),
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
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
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
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        claimReviewAuthor:
          GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewAuthorSchema.exactOptional(),
        claimReviewMarkups: z
          .array(GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkupSchema)
          .meta({
            description:
              'A list of individual claim reviews for this page. Each item in the list corresponds to one `ClaimReview` element.',
          })
          .exactOptional(),
        pageUrl: z
          .string()
          .meta({
            description:
              'The URL of the page associated with this `ClaimReview` markup. While every individual `ClaimReview` has its own URL field, semantically this is a page-level field, and each `ClaimReview` on this page will use this value unless individually overridden. Corresponds to `ClaimReview.url`',
          })
          .exactOptional(),
        publishDate: z
          .string()
          .meta({
            description:
              'The date when the fact check was published. Similar to the URL, semantically this is a page-level field, and each `ClaimReview` on this page will contain the same value. Corresponds to `ClaimReview.datePublished`',
          })
          .exactOptional(),
        versionId: z
          .string()
          .meta({
            description:
              'The version ID for this markup. Except for update requests, this field is output-only and should not be set by the user.',
          })
          .exactOptional(),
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
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(GoogleProtobufEmptySchema),
}
