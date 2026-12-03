import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CreateAssetUploadJobResponseSchema,
  CreateCommentRequestSchema,
  CreateCommentResponseSchema,
  CreateDesignAutofillJobRequestSchema,
  CreateDesignAutofillJobResponseSchema,
  CreateDesignExportJobRequestSchema,
  CreateDesignExportJobResponseSchema,
  CreateDesignGenerationJobRequestV2Schema,
  CreateDesignGenerationJobResponseV2Schema,
  CreateDesignImportJobResponseSchema,
  CreateDesignMergeJobRequestSchema,
  CreateDesignMergeJobResponseSchema,
  CreateDesignRequestSchema,
  CreateDesignResizeJobRequestSchema,
  CreateDesignResizeJobResponseSchema,
  CreateDesignResponseSchema,
  CreateFolderRequestSchema,
  CreateFolderResponseSchema,
  CreateImageGenerationJobRequestSchema,
  CreateImageGenerationJobResponseSchema,
  CreateImageToDesignImportJobRequestSchema,
  CreateImageToDesignImportJobResponseSchema,
  CreateImageTransformationJobRequestSchema,
  CreateImageTransformationJobResponseSchema,
  CreatePrintPartnerDesignExportJobRequestSchema,
  CreatePrintPartnerDesignExportJobResponseSchema,
  CreatePrintPartnerDesignRequestSchema,
  CreatePrintPartnerDesignResponseSchema,
  CreateReplyV2ResponseSchema,
  CreateThreadResponseSchema,
  CreateUrlAssetUploadJobRequestSchema,
  CreateUrlAssetUploadJobResponseSchema,
  CreateUrlImportJobRequestSchema,
  CreateUrlImportJobResponseSchema,
  DatasetFilterSchema,
  ExchangeAccessTokenResponseSchema,
  FolderItemPinStatusSchema,
  FolderItemSortBySchema,
  FolderItemTypeSchema,
  GetAppJwksResponseSchema,
  GetAssetResponseSchema,
  GetAssetUploadJobResponseSchema,
  GetBrandTemplateDatasetResponseSchema,
  GetBrandTemplateResponseSchema,
  GetDesignAnalyticsLinksResponseSchema,
  GetDesignAnalyticsPageViewsResponseSchema,
  GetDesignAnalyticsResponseSchema,
  GetDesignAnalyticsViewersResponseSchema,
  GetDesignAnalyticsViewsOverTimeResponseSchema,
  GetDesignAutofillJobResponseSchema,
  GetDesignDatasetResponseSchema,
  GetDesignExportFormatsResponseSchema,
  GetDesignExportJobResponseSchema,
  GetDesignGenerationJobResponseV2Schema,
  GetDesignImportJobResponseSchema,
  GetDesignMergeJobResponseSchema,
  GetDesignPagesResponseSchema,
  GetDesignResizeJobResponseSchema,
  GetDesignResponseSchema,
  GetFolderResponseSchema,
  GetImageGenerationJobResponseSchema,
  GetImageToDesignImportJobResponseSchema,
  GetImageTransformationJobResponseSchema,
  GetListDesignResponseSchema,
  GetPrintPartnerDesignResponseSchema,
  GetReplyResponseSchema,
  GetSigningPublicKeysResponseSchema,
  GetThreadResponseSchema,
  GetUrlAssetUploadJobResponseSchema,
  GetUrlImportJobResponseSchema,
  GetUserCapabilitiesResponseSchema,
  IntrospectTokenResponseSchema,
  JsonWebKeySetSchema,
  ListBrandTemplatesResponseSchema,
  ListFolderItemsResponseSchema,
  ListRepliesResponseSchema,
  MoveFolderItemRequestSchema,
  OwnershipTypeSchema,
  PageViewFilterSchema,
  PublishBrandTemplateRequestSchema,
  PublishBrandTemplateResponseSchema,
  RevokeTokensResponseSchema,
  SortByTypeSchema,
  UpdateAssetResponseSchema,
  UpdateFolderResponseSchema,
  UserInfoResponseSchema,
  UserProfileResponseSchema,
  UsersMeResponseSchema,
} from '../components'

export const getV1DesignsDesignIdAnalytics = os
  .route({
    method: 'GET',
    path: '/v1/designs/{designId}/analytics',
    tags: ['analytics'],
    description:
      "<Warning>\n\nThis API is currently provided as a preview. Be aware of the following:\n\n- There might be unannounced breaking changes.\n- Any breaking changes to preview APIs won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public apps that use preview APIs will not pass the review process, and can't be made available to all Canva users.\n\n</Warning>\n\n<Availability>\nTo use this API, your app must act on behalf of a user who is a member of a [Canva Enterprise](https://www.canva.com/enterprise/) organization.\n</Availability>\n\nGets the aggregated analytics for a design.\n\nThe response includes total views, unique viewers, and view duration metrics.",
  })
  .input(v.object({ designId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }))
  .output(GetDesignAnalyticsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1DesignsDesignIdAnalyticsViewers = os
  .route({
    method: 'GET',
    path: '/v1/designs/{designId}/analytics/viewers',
    tags: ['analytics'],
    description:
      "<Warning>\n\nThis API is currently provided as a preview. Be aware of the following:\n\n- There might be unannounced breaking changes.\n- Any breaking changes to preview APIs won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public apps that use preview APIs will not pass the review process, and can't be made available to all Canva users.\n\n</Warning>\n\n<Availability>\nTo use this API, your app must act on behalf of a user who is a member of a [Canva Enterprise](https://www.canva.com/enterprise/) organization.\n</Availability>\n\nLists viewers for a design, ordered by most recent view first.",
  })
  .input(
    v.object({
      designId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)),
      link_id: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)),
          v.metadata({ examples: ['hddb98a3716'] }),
        ),
      ),
      first_viewed_after: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [1745452800] }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '50',
          ),
          v.metadata({ examples: [50], default: 50 }),
        ),
      ),
      continuation: v.optional(
        v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
            ],
          }),
        ),
      ),
    }),
  )
  .output(GetDesignAnalyticsViewersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1DesignsDesignIdAnalyticsViewsOverTime = os
  .route({
    method: 'GET',
    path: '/v1/designs/{designId}/analytics/views-over-time',
    tags: ['analytics'],
    description:
      "<Warning>\n\nThis API is currently provided as a preview. Be aware of the following:\n\n- There might be unannounced breaking changes.\n- Any breaking changes to preview APIs won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public apps that use preview APIs will not pass the review process, and can't be made available to all Canva users.\n\n</Warning>\n\n<Availability>\nTo use this API, your app must act on behalf of a user who is a member of a [Canva Enterprise](https://www.canva.com/enterprise/) organization.\n</Availability>\n\nLists the view counts over time for a design.\n\nEach response item represents one time bucket.",
  })
  .input(
    v.object({
      designId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)),
      start_time: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [1745452800] }),
        ),
      ),
      end_time: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [1748044800] }),
        ),
      ),
      timezone: v.optional(
        v.pipe(v.optional(v.string(), '+00:00'), v.metadata({ examples: ['600'] })),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '50',
          ),
          v.metadata({ examples: [50], default: 50 }),
        ),
      ),
      continuation: v.optional(
        v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
            ],
          }),
        ),
      ),
    }),
  )
  .output(GetDesignAnalyticsViewsOverTimeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DesignsDesignIdAnalyticsPageViews = os
  .route({
    method: 'POST',
    path: '/v1/designs/{designId}/analytics/page-views',
    tags: ['analytics'],
    description:
      "<Warning>\n\nThis API is currently provided as a preview. Be aware of the following:\n\n- There might be unannounced breaking changes.\n- Any breaking changes to preview APIs won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public apps that use preview APIs will not pass the review process, and can't be made available to all Canva users.\n\n</Warning>\n\n<Availability>\nTo use this API, your app must act on behalf of a user who is a member of a [Canva Enterprise](https://www.canva.com/enterprise/) organization.\n</Availability>\n\nLists the page-level view duration data for a design.\n\nThe request body can include page filters and pagination controls.",
  })
  .input(
    v.object({
      designId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)),
      page_ids: v.pipe(
        v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: ['PBBKfZml7MRHRQVw'] }))),
          v.minLength(1),
          v.maxLength(100),
        ),
        v.description('The design page IDs to retrieve view duration data for.'),
        v.metadata({ examples: [['PBBKfZml7MRHRQVw', 'PBBKfZml7Mghjsdg']] }),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            50,
          ),
          v.description('The maximum number of page results to return per page.'),
          v.metadata({ examples: [50] }),
        ),
      ),
      continuation: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'If the success response contains a continuation token, there are more page results you can list. You can use this token in the request body and retrieve more page results from the list.\n\nTo retrieve all page results, you might need to make multiple requests.',
          ),
          v.metadata({
            examples: [
              'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
            ],
          }),
        ),
      ),
      filter: v.optional(PageViewFilterSchema),
    }),
  )
  .output(GetDesignAnalyticsPageViewsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1DesignsDesignIdAnalyticsLinks = os
  .route({
    method: 'GET',
    path: '/v1/designs/{designId}/analytics/links',
    tags: ['analytics'],
    description:
      "<Warning>\n\nThis API is currently provided as a preview. Be aware of the following:\n\n- There might be unannounced breaking changes.\n- Any breaking changes to preview APIs won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public apps that use preview APIs will not pass the review process, and can't be made available to all Canva users.\n\n</Warning>\n\n<Availability>\nTo use this API, your app must act on behalf of a user who is a member of a [Canva Enterprise](https://www.canva.com/enterprise/) organization.\n</Availability>\n\nLists trackable links and their metrics for a design.",
  })
  .input(
    v.object({
      designId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '50',
          ),
          v.metadata({ examples: [50], default: 50 }),
        ),
      ),
      continuation: v.optional(
        v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
            ],
          }),
        ),
      ),
    }),
  )
  .output(GetDesignAnalyticsLinksResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppsAppIdJwks = os
  .route({
    method: 'GET',
    path: '/v1/apps/{appId}/jwks',
    tags: ['app'],
    description:
      'Returns the Json Web Key Set (public keys) of an app. These keys are used to\nverify JWTs sent to app backends.',
  })
  .input(v.object({ appId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }))
  .output(GetAppJwksResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AssetsAssetId = os
  .route({
    method: 'GET',
    path: '/v1/assets/{assetId}',
    tags: ['asset'],
    description: 'You can retrieve the metadata of an asset by specifying its `assetId`.',
  })
  .input(v.object({ assetId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }))
  .output(GetAssetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1AssetsAssetId = os
  .route({
    method: 'DELETE',
    path: '/v1/assets/{assetId}',
    tags: ['asset'],
    description:
      "You can delete an asset by specifying its `assetId`. This operation mirrors the behavior\nin the Canva UI. Deleting an item moves it to the trash.\nDeleting an asset doesn't remove it from designs that already use it.",
    successStatus: 204,
  })
  .input(v.object({ assetId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1AssetsAssetId = os
  .route({
    method: 'PATCH',
    path: '/v1/assets/{assetId}',
    tags: ['asset'],
    description:
      'You can update the name and tags of an asset by specifying its `assetId`. Updating the tags\nreplaces all existing tags of the asset.',
  })
  .input(
    v.object({
      assetId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)),
      name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(50)),
          v.description(
            'The name of the asset. This is shown in the Canva UI.\nWhen this field is undefined or empty, nothing is updated.',
          ),
          v.metadata({ examples: ['My Awesome Upload'] }),
        ),
      ),
      tags: v.optional(
        v.pipe(
          v.pipe(v.array(v.pipe(v.string(), v.maxCodePoints(50))), v.maxLength(50)),
          v.description(
            'The replacement tags for the asset.\nWhen this field is undefined, nothing is updated.',
          ),
          v.metadata({ examples: [['image', 'holiday', 'best day ever']] }),
        ),
      ),
    }),
  )
  .output(UpdateAssetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AssetUploads = os
  .route({
    method: 'POST',
    path: '/v1/asset-uploads',
    tags: ['asset'],
    description:
      "Starts a new [asynchronous job](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints) to upload an asset to the user's content library. Supported file types for assets are listed in the [Assets API overview](https://www.canva.dev/docs/apps/rest-apis/reference/assets/).\n\nThe request format for this endpoint is an `application/octet-stream` body of bytes. Attach\ninformation about the upload using an `Asset-Upload-Metadata` header.\n\n\n<Note>\n\nFor more information on the workflow for using asynchronous jobs, see [API requests and responses](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints). You can check the status and get the results of asset upload jobs created with this API using the [Get asset upload job API](https://www.canva.dev/docs/apps/rest-apis/reference/assets/get-asset-upload-job/).\n\n</Note>",
  })
  .output(CreateAssetUploadJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AssetUploadsJobId = os
  .route({
    method: 'GET',
    path: '/v1/asset-uploads/{jobId}',
    tags: ['asset'],
    description:
      'Get the result of an asset upload job that was created using the [Create asset upload job API](https://www.canva.dev/docs/apps/rest-apis/reference/assets/create-asset-upload-job/).\n\nYou might need to make multiple requests to this endpoint until you get a `success` or `failed` status. For more information on the workflow for using asynchronous jobs, see [API requests and responses](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints).',
  })
  .input(v.object({ jobId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }))
  .output(GetAssetUploadJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1UrlAssetUploads = os
  .route({
    method: 'POST',
    path: '/v1/url-asset-uploads',
    tags: ['asset'],
    description:
      "Starts a new [asynchronous job](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints) to upload an asset from a URL to the user's content library. Supported file types for assets are listed in the [Assets API overview](https://www.canva.dev/docs/apps/rest-apis/reference/assets/).\n\n<Note>\n Uploading a video asset from a URL is limited to a maximum 100MB file size. For importing larger video files, use the [Create asset upload job API](https://www.canva.dev/docs/apps/rest-apis/reference/assets/create-asset-upload-job/).\n</Note>\n\n<Note>\nFor more information on the workflow for using asynchronous jobs, see [API requests and responses](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints). You can check the status and get the results of asset upload jobs created with this API using the [Get asset upload job via URL API](https://www.canva.dev/docs/apps/rest-apis/reference/assets/get-url-asset-upload-job/).\n</Note>",
  })
  .input(CreateUrlAssetUploadJobRequestSchema)
  .output(CreateUrlAssetUploadJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1UrlAssetUploadsJobId = os
  .route({
    method: 'GET',
    path: '/v1/url-asset-uploads/{jobId}',
    tags: ['asset'],
    description:
      'Get the result of an asset upload job that was created using the [Create asset upload job via URL API](https://www.canva.dev/docs/apps/rest-apis/reference/assets/create-url-asset-upload-job/).\n\nYou might need to make multiple requests to this endpoint until you get a `success` or `failed` status. For more information on the workflow for using asynchronous jobs, see [API requests and responses](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints).',
  })
  .input(v.object({ jobId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }))
  .output(GetUrlAssetUploadJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Autofills = os
  .route({
    method: 'POST',
    path: '/v1/autofills',
    tags: ['autofill'],
    description:
      "<Availability>\nAutofill for designs and brand templates is available when your app acts on behalf of a user on Canva Pro (including Canva Education and Canva for Nonprofits), Canva Teams, or Canva Enterprise. Usage limits will be introduced in the future.\n</Availability>\n\nStarts a new [asynchronous job](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints) to autofill a Canva design using input data. Use the `type` field to choose the source of the design:\n\n- `create_from_brand_template`: autofill a new design from a brand template. If `type` isn't specified in the request, the request type is assumed to be `create_from_brand_template`. To get a list of input data fields for a brand template, use the [Get brand template dataset API](https://www.canva.dev/docs/apps/rest-apis/reference/brand-templates/get-brand-template-dataset/).\n- `create_from_design`: autofill a new design from an existing design that contains autofill data fields. To get the input data fields for an existing design, use the [Get design dataset\nAPI](https://www.canva.dev/docs/apps/rest-apis/reference/designs/get-design-dataset/).\n- `update_design`: autofill an existing design in place, rather than creating a new design. To get the input data fields for the design, use the [Get design dataset API](https://www.canva.dev/docs/apps/rest-apis/reference/designs/get-design-dataset/).\n\nData fields in brand templates or designs might change (for example, they might be renamed or removed). If you provide data for a field name that doesn't exist, it's silently skipped. Use the Get dataset APIs to confirm the current fields before creating an autofill job.\n\nAvailable data field types to autofill include:\n\n- Images (which you can autofill with an image or a video asset)\n- Text\n- Charts\n- Sheets\n\nNOTE: For more information on the workflow for using asynchronous jobs, see [API requests and responses](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints). You can check the status and get the results of autofill jobs created with this API using the [Get design autofill job API](https://www.canva.dev/docs/apps/rest-apis/reference/autofills/get-design-autofill-job/).",
  })
  .input(CreateDesignAutofillJobRequestSchema)
  .output(CreateDesignAutofillJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AutofillsJobId = os
  .route({
    method: 'GET',
    path: '/v1/autofills/{jobId}',
    tags: ['autofill'],
    description:
      '<Availability>\nAutofill for designs and brand templates is available when your app acts on behalf of a user on Canva Pro (including Canva Education and Canva for Nonprofits), Canva Teams, or Canva Enterprise. Usage limits will be introduced in the future.\n</Availability>\n\nGet the result of a design autofill job that was created using the [Create design autofill job\nAPI](https://www.canva.dev/docs/apps/rest-apis/reference/autofills/create-design-autofill-job/).\n\nYou might need to make multiple requests to this endpoint until you get a `success` or `failed` status. For more information on the workflow for using asynchronous jobs, see [API requests and responses](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints).',
  })
  .input(v.object({ jobId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }))
  .output(GetDesignAutofillJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BrandTemplates = os
  .route({
    method: 'GET',
    path: '/v1/brand-templates',
    tags: ['brand_template'],
    description:
      "AVAILABILITY: To use this API, your app must act on behalf of a user that's on a Canva plan with access to brand templates (such as Canva Pro, Canva Teams, or Canva Enterprise).\n\nGet a list of the [brand templates](https://www.canva.com/help/publish-team-template/) the user has access to.",
  })
  .input(
    v.object({
      query: v.optional(v.string()),
      continuation: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      ),
      ownership: v.optional(OwnershipTypeSchema),
      sort_by: v.optional(SortByTypeSchema),
      dataset: v.optional(DatasetFilterSchema),
    }),
  )
  .output(ListBrandTemplatesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1BrandTemplates = os
  .route({
    method: 'POST',
    path: '/v1/brand-templates',
    tags: ['brand_template'],
    description:
      "<Warning>\n\nThis API is currently provided as a preview. Be aware of the following:\n\n- There might be unannounced breaking changes.\n- Any breaking changes to preview APIs won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public apps that use preview APIs will not pass the review process, and can't be made available to all Canva users.\n\n</Warning>\n\nAVAILABILITY: To use this API, your app must act on behalf of a user that's on a Canva plan with access to brand templates (such as Canva Pro, Canva Teams, or Canva Enterprise). Additionally, the user must have one of the following [roles](https://www.canva.com/help/roles-and-permissions/): Team admin, Brand designer, Organization admin, or Organization designer.\n\nPublishes a design as a [brand template](https://www.canva.com/help/publish-team-template/). Brand templates are design templates that can be shared across a team for consistent content creation.\n\nThis API supports two workflows:\n\n- **Initial publish**: If the design is not linked to an existing brand template, a new brand template is created.\n- **Republish**: If the design is a draft of an existing brand template (created by editing an existing template), the existing template is updated with the changes.\n\nThe API returns the published brand template immediately.\n\n<Note>\nThe `thumbnail` field might be `null` immediately after publishing, as thumbnails are generated asynchronously. You can use the [Get brand template API](https://www.canva.dev/docs/apps/rest-apis/reference/brand-templates/get-brand-template/) to retrieve the thumbnail once it's ready. The brand template's `view_url` and `create_url` are available immediately.\n</Note>",
  })
  .input(PublishBrandTemplateRequestSchema)
  .output(PublishBrandTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BrandTemplatesBrandTemplateId = os
  .route({
    method: 'GET',
    path: '/v1/brand-templates/{brandTemplateId}',
    tags: ['brand_template'],
    description:
      "AVAILABILITY: To use this API, your app must act on behalf of a user that's on a Canva plan with access to brand templates (such as Canva Pro, Canva Teams, or Canva Enterprise).\n\nRetrieves the metadata for a brand template.",
  })
  .input(v.object({ brandTemplateId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }))
  .output(GetBrandTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BrandTemplatesBrandTemplateIdDataset = os
  .route({
    method: 'GET',
    path: '/v1/brand-templates/{brandTemplateId}/dataset',
    tags: ['brand_template'],
    description:
      "AVAILABILITY: To use this API, your app must act on behalf of a user that's on a Canva plan with access to brand templates (such as Canva Pro, Canva Teams, or Canva Enterprise).\n\nGets the dataset definition of a brand template. If the brand\ntemplate contains autofill data fields, this API returns an object with the data field\nnames and the type of data they accept.\n\n<Note>\n\nTo get the dataset definition of a design, use the\n[Get design dataset API](https://www.canva.dev/docs/apps/rest-apis/reference/designs/get-design-dataset/).\n\n</Note>\n\nAvailable data field types include:\n\n- Images (which you can autofill with an image or a video asset)\n- Text\n- Charts\n- Sheets\n\nYou can autofill a brand template using the [Create a design autofill job\nAPI](https://www.canva.dev/docs/apps/rest-apis/reference/autofills/create-design-autofill-job/).",
  })
  .input(v.object({ brandTemplateId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }))
  .output(GetBrandTemplateDatasetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Comments = os
  .route({
    method: 'POST',
    path: '/v1/comments',
    tags: ['comment'],
    description:
      "<Warning>\n\nThis preview API is deprecated. You should use the [Create thread](https://www.canva.dev/docs/apps/rest-apis/reference/comments/create-thread/) API instead.\n\n</Warning>\n\nCreate a new top-level comment on a design.\nFor information on comments and how they're used in the Canva UI, see the\n[Canva Help Center](https://www.canva.com/help/comments/). A design can have a maximum\nof 1000 comments.",
    deprecated: true,
  })
  .input(CreateCommentRequestSchema)
  .output(CreateCommentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1DesignsDesignIdCommentsThreadIdReplies = os
  .route({
    method: 'GET',
    path: '/v1/designs/{designId}/comments/{threadId}/replies',
    tags: ['comment'],
    description:
      "<Warning>\nThis API is currently provided as a preview. Be aware of the following:\n- There might be unannounced breaking changes.\n- Any breaking changes to preview APIs won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public apps that use preview APIs will not pass the review process, and can't be made available to all Canva users.\n</Warning>\n\nRetrieves a list of replies for a comment or suggestion thread on a design.\n\nFor information on comments and how they're used in the Canva UI, see the\n[Canva Help Center](https://www.canva.com/help/comments/).",
  })
  .input(
    v.object({
      designId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)),
      threadId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '50',
          ),
          v.description('The number of replies to return.'),
          v.metadata({ default: 50 }),
        ),
      ),
      continuation: v.optional(v.string()),
    }),
  )
  .output(ListRepliesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DesignsDesignIdCommentsThreadIdReplies = os
  .route({
    method: 'POST',
    path: '/v1/designs/{designId}/comments/{threadId}/replies',
    tags: ['comment'],
    description:
      "<Warning>\n\nThis API is currently provided as a preview. Be aware of the following:\n\n- There might be unannounced breaking changes.\n- Any breaking changes to preview APIs won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public apps that use preview APIs will not pass the review process, and can't be made available to all Canva users.\n\n</Warning>\n\nCreates a reply to a comment or suggestion thread on a design.\nTo reply to an existing thread, you must provide the ID of the thread\nwhich is returned when a thread is created, or from the `thread_id` value\nof an existing reply in the thread. Each thread can\nhave a maximum of 100 replies created for it.\n\nFor information on comments and how they're used in the Canva UI, see the\n[Canva Help Center](https://www.canva.com/help/comments/).",
  })
  .input(
    v.object({
      designId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)),
      threadId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)),
      message_plaintext: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
        v.description(
          'The comment message of the reply in plaintext. This is the reply comment shown in the Canva UI.\n\nYou can also mention users in your message by specifying their User ID and Team ID\nusing the format `[user_id:team_id]`.',
        ),
        v.metadata({ examples: ['Thanks!'] }),
      ),
    }),
  )
  .output(CreateReplyV2ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1DesignsDesignIdCommentsThreadId = os
  .route({
    method: 'GET',
    path: '/v1/designs/{designId}/comments/{threadId}',
    tags: ['comment'],
    description:
      "<Warning>\n\nThis API is currently provided as a preview. Be aware of the following:\n\n- There might be unannounced breaking changes.\n- Any breaking changes to preview APIs won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public apps that use preview APIs will not pass the review process, and can't be made available to all Canva users.\n\n</Warning>\n\nGets a comment or suggestion thread on a design.\nTo retrieve a reply to a comment thread, use the [Get reply](https://www.canva.dev/docs/apps/rest-apis/reference/comments/get-reply/) API.\nFor information on comments and how they're used in the Canva UI, see the\n[Canva Help Center](https://www.canva.com/help/comments/).",
  })
  .input(
    v.object({
      designId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)),
      threadId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)),
    }),
  )
  .output(GetThreadResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1DesignsDesignIdCommentsThreadIdRepliesReplyId = os
  .route({
    method: 'GET',
    path: '/v1/designs/{designId}/comments/{threadId}/replies/{replyId}',
    tags: ['comment'],
    description:
      "<Warning>\n\nThis API is currently provided as a preview. Be aware of the following:\n\n- There might be unannounced breaking changes.\n- Any breaking changes to preview APIs won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public apps that use preview APIs will not pass the review process, and can't be made available to all Canva users.\n\n</Warning>\n\nGets a reply to a comment or suggestion thread on a design.\nFor information on comments and how they're used in the Canva UI, see the\n[Canva Help Center](https://www.canva.com/help/comments/).",
  })
  .input(
    v.object({
      designId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)),
      threadId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)),
      replyId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)),
    }),
  )
  .output(GetReplyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DesignsDesignIdComments = os
  .route({
    method: 'POST',
    path: '/v1/designs/{designId}/comments',
    tags: ['comment'],
    description:
      "<Warning>\nThis API is currently provided as a preview. Be aware of the following:\n- There might be unannounced breaking changes.\n- Any breaking changes to preview APIs won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public apps that use preview APIs will not pass the review process, and can't be made available to all Canva users.\n</Warning>\n\nCreates a new comment thread on a design.\nFor information on comments and how they're used in the Canva UI, see the\n[Canva Help Center](https://www.canva.com/help/comments/).",
  })
  .input(
    v.object({
      designId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)),
      message_plaintext: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
        v.description(
          'The comment message in plaintext. This is the comment body shown in the Canva UI.\n\nYou can also mention users in your message by specifying their User ID and Team ID\nusing the format `[user_id:team_id]`. If the `assignee_id` parameter is specified, you\nmust mention the assignee in the message.',
        ),
        v.metadata({ examples: ['Great work [oUnPjZ2k2yuhftbWF7873o:oBpVhLW22VrqtwKgaayRbP]!'] }),
      ),
      assignee_id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Lets you assign the comment to a Canva user using their User ID. You _must_ mention the\nassigned user in the `message`.',
          ),
          v.metadata({ examples: ['oUnPjZ2k2yuhftbWF7873o'] }),
        ),
      ),
    }),
  )
  .output(CreateThreadResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ConnectKeys = os
  .route({
    method: 'GET',
    path: '/v1/connect/keys',
    tags: ['connect'],
    description:
      "<Warning>\n\nThis API is currently provided as a preview. Be aware of the following:\n\n- There might be unannounced breaking changes.\n- Any breaking changes to preview APIs won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public apps that use preview APIs will not pass the review process, and can't be made available to all Canva users.\n\n</Warning>\n\nThe Keys API (`connect/keys`) is a security measure you can use to verify the authenticity\nof webhooks you receive from the Canva REST APIs. The Keys API returns a\n[JSON Web Key (JWK)](https://www.rfc-editor.org/rfc/rfc7517#section-2), which you can use to\ndecrypt the webhook signature and verify it came from Canva and not a potentially malicious\nactor. This helps to protect your systems from\n[Replay attacks](https://owasp.org/Top10/A08_2021-Software_and_Data_Integrity_Failures/).\n\nThe keys returned by the Keys API can rotate. We recommend you cache the keys you receive\nfrom this API where possible, and only access this API when you receive a webhook signed\nwith an unrecognized key. This allows you to verify webhooks quicker than accessing this API\nevery time you receive a webhook.",
  })
  .output(GetSigningPublicKeysResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Designs = os
  .route({
    method: 'GET',
    path: '/v1/designs',
    tags: ['design'],
    description:
      "Lists metadata for all the designs in a Canva user's\n[projects](https://www.canva.com/help/find-designs-and-folders/). You can also:\n\n- Use search terms to filter the listed designs.\n- Show designs either created by, or shared with the user.\n- Sort the results.",
  })
  .input(
    v.object({
      query: v.optional(v.pipe(v.string(), v.maxCodePoints(255))),
      continuation: v.optional(v.string()),
      ownership: v.optional(OwnershipTypeSchema),
      sort_by: v.optional(SortByTypeSchema),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      ),
    }),
  )
  .output(GetListDesignResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Designs = os
  .route({
    method: 'POST',
    path: '/v1/designs',
    tags: ['design'],
    description:
      "Creates a new Canva design. To create a new design, you can:\n\n- Use a preset design type.\n- Set height and width dimensions for a custom design.\n\n  NOTE: Custom designs can have a maximum area of 25,000,000 pixels squared (for example, 5000 × 5000 pixels). Each dimension can be between 40 and 8000 pixels, but the total area must stay within this limit.\n- Create a copy of an existing design (currently a [preview feature](https://www.canva.dev/docs/apps/rest-apis/#preview-apis)).\n- Create a new design from a brand template (currently a [preview feature](https://www.canva.dev/docs/apps/rest-apis/#preview-apis)).\n\nFor preset and custom designs, you can also provide the `asset_id` of an asset in the user's [projects](https://www.canva.com/help/find-designs-and-folders/) to add to the new design. Currently, this only supports image assets. To list the assets in a folder in the user's projects, use the [List folder items API](https://www.canva.dev/docs/apps/rest-apis/reference/folders/list-folder-items/).\n\nAn asset provided this way is placed in the design as a single flat image, which the user can move, resize, or replace, but not edit as separate elements. If you want the elements of an image to become separate editable layers in the design, use the [Create image-to-design import job API](https://www.canva.dev/docs/apps/rest-apis/reference/design-imports/create-image-to-design-import-job/) instead.\n\nNOTE: Blank designs created with this API are automatically deleted if they're not edited within 7 days. These blank designs bypass the user's Canva trash and are permanently deleted.",
  })
  .input(CreateDesignRequestSchema)
  .output(CreateDesignResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1DesignsDesignId = os
  .route({
    method: 'GET',
    path: '/v1/designs/{designId}',
    tags: ['design'],
    description:
      'Gets the metadata for a design. This includes owner information, URLs for editing and viewing, and thumbnail information.',
  })
  .input(v.object({ designId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }))
  .output(GetDesignResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1DesignsDesignIdPages = os
  .route({
    method: 'GET',
    path: '/v1/designs/{designId}/pages',
    tags: ['design'],
    description:
      "<Warning>\n\nThis API is currently provided as a preview. Be aware of the following:\n\n- There might be unannounced breaking changes.\n- Any breaking changes to preview APIs won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public apps that use preview APIs will not pass the review process, and can't be made available to all Canva users.\n\n</Warning>\n\nLists metadata for pages in a design, such as page-specific thumbnails.\n\nFor the specified design, you can provide `offset` and `limit` values to specify the range of pages to return.\n\nNOTE: Some design types don't have pages (for example, Canva docs).",
  })
  .input(
    v.object({
      designId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(500),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(200),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      ),
    }),
  )
  .output(GetDesignPagesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1DesignsDesignIdExportFormats = os
  .route({
    method: 'GET',
    path: '/v1/designs/{designId}/export-formats',
    tags: ['design'],
    description:
      'Lists the available file formats for [exporting a design](https://www.canva.dev/docs/apps/rest-apis/reference/exports/create-design-export-job/).\n\n<Note>\nThe available export formats depend on the design type and the types of pages in the design.\nEach format includes the page numbers that support it. If a format is supported by every page in the design, its `page_numbers` are omitted.\n</Note>',
  })
  .input(v.object({ designId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }))
  .output(GetDesignExportFormatsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1DesignsDesignIdDataset = os
  .route({
    method: 'GET',
    path: '/v1/designs/{designId}/dataset',
    tags: ['design'],
    description:
      'Gets the dataset definition of a design. If the design contains autofill data fields, this API\nreturns an object with the data field names and the type of data they accept.\n\n<Note>\n\nTo get the dataset definition of a brand template, use the\n[Get brand template dataset API](https://www.canva.dev/docs/apps/rest-apis/reference/brand-templates/get-brand-template-dataset/).\n\n</Note>\n\nAvailable data field types include:\n\n- Images (which you can autofill with an image or a video asset)\n- Text\n- Charts\n- Sheets\n\nUse the returned field names and types to build the `data` payload for the\n[Create a design autofill job API](https://www.canva.dev/docs/apps/rest-apis/reference/autofills/create-design-autofill-job/)\nwith `type: create_from_design`.',
  })
  .input(v.object({ designId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }))
  .output(GetDesignDatasetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1PrintPartnerDesigns = os
  .route({
    method: 'POST',
    path: '/v1/print-partner/designs',
    tags: ['design'],
    description:
      "<Warning>\n\nThis API is currently provided as a preview. Be aware of the following:\n\n- There might be unannounced breaking changes.\n- Any breaking changes to preview APIs won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public apps that use preview APIs will not pass the review process, and can't be made available to all Canva users.\n\n</Warning>\n\nAVAILABILITY: This API is only available to Print Partners.\n\nCreates a new Canva design using a Print Partner product ID.\n\nPrint partner proofing information (such as bleed and page constraints) can optionally be provided in the request. The design URLs that are returned include this information, which Canva applies in the editor when opening the design.\n\nNOTE: Blank designs created with this API are automatically deleted if they're not edited within 7 days. These blank designs bypass the user's Canva trash and are permanently deleted.",
  })
  .input(CreatePrintPartnerDesignRequestSchema)
  .output(CreatePrintPartnerDesignResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1PrintPartnerDesignsDesignId = os
  .route({
    method: 'GET',
    path: '/v1/print-partner/designs/{designId}',
    tags: ['design'],
    description:
      "<Warning>\n\nThis API is currently provided as a preview. Be aware of the following:\n\n- There might be unannounced breaking changes.\n- Any breaking changes to preview APIs won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public apps that use preview APIs will not pass the review process, and can't be made available to all Canva users.\n\n</Warning>\n\nAVAILABILITY: This API is only available to Print Partners.\n\nGets the metadata for a design. This includes owner information, URLs for editing and viewing, and thumbnail information.\n\nPrint partner proofing information (such as bleed and page constraints) isn't stored on Canva, so you can optionally provide it in the request. The design URLs that are returned include this information, which Canva applies in the editor when opening the design.",
  })
  .input(
    v.object({
      designId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)),
      bleed: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 150000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
              v.maxValue(150000),
            ),
            '3000',
          ),
          v.metadata({ default: 3000 }),
        ),
      ),
      min_pages: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(500),
        ),
      ),
      max_pages: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(500),
        ),
      ),
    }),
  )
  .output(GetPrintPartnerDesignResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Generations = os
  .route({
    method: 'POST',
    path: '/v1/generations',
    tags: ['design_generation'],
    description:
      "<Warning>\n\nThis API is currently provided as a preview. Be aware of the following:\n\n- There might be unannounced breaking changes.\n- Any breaking changes to preview APIs won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public integrations that use preview APIs will not pass the review process, and can't be made available to all Canva users.\n\n</Warning>\n\nStarts a new [asynchronous job](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints) to generate a Canva design from a text brief. A successful job includes metadata for the generated design, which is saved to the user's Canva account.\n\nYou can generate a document or presentation. For presentations, you can also provide an outline of the slides to generate.\n\nRequires the `design_generation` capability. You can check whether the user has this capability using the [Get user capabilities API](https://www.canva.dev/docs/apps/rest-apis/reference/users/get-user-capabilities/).\n\nStarting a job consumes the user's [AI credit allowance](https://www.canva.com/help/ai-access/). If the user has reached their AI allowance limit, the request returns a `402` error with the `credit_quota_exceeded` code. Polling for the result of a job doesn't consume any of the allowance.\n\n<Note>\n\nFor more information on the workflow for using asynchronous jobs, see [API requests and responses](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints). You can check the status and get the results of jobs created with this API using the [Get design generation job API](https://www.canva.dev/docs/apps/rest-apis/reference/generations/get-design-generation-job/).\n\n</Note>",
  })
  .input(CreateDesignGenerationJobRequestV2Schema)
  .output(CreateDesignGenerationJobResponseV2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1GenerationsJobId = os
  .route({
    method: 'GET',
    path: '/v1/generations/{jobId}',
    tags: ['design_generation'],
    description:
      "<Warning>\n\nThis API is currently provided as a preview. Be aware of the following:\n\n- There might be unannounced breaking changes.\n- Any breaking changes to preview APIs won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public integrations that use preview APIs will not pass the review process, and can't be made available to all Canva users.\n\n</Warning>\n\nGets the status and result of a design generation job created using the [Create design generation job API](https://www.canva.dev/docs/apps/rest-apis/reference/generations/create-design-generation-job/).\n\nYou might need to make multiple requests until the job has a `success` or `failed` status. For more information on the workflow for using asynchronous jobs, see [API requests and responses](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints).\n\nOnly the user and integration that created the job can retrieve it, and the user must be in the same team. Jobs expire 24 hours after creation.\n\nPolling doesn't consume the user's [AI credit allowance](https://www.canva.com/help/ai-access/). Reaching the AI allowance limit after job creation doesn't prevent retrieving the result.\n\nRequires the `design_generation` capability.",
  })
  .input(
    v.object({
      jobId: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)),
        v.metadata({ examples: ['f81b26fd-a33d-4c2d-9e8c-4a7aca798b17'] }),
      ),
    }),
  )
  .output(GetDesignGenerationJobResponseV2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Imports = os
  .route({
    method: 'POST',
    path: '/v1/imports',
    tags: ['design_import'],
    description:
      'Starts a new [asynchronous job](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints) to import an external file as a new design in Canva.\n\nThe request format for this endpoint has an `application/octet-stream` body of bytes,\nand the information about the import is provided using an `Import-Metadata` header.\n\nSupported file types for imports are listed in [Design imports overview](https://www.canva.dev/docs/apps/rest-apis/reference/design-imports/#supported-file-types).\n\n<Note>\n\nFor more information on the workflow for using asynchronous jobs, see [API requests and responses](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints). You can check the status and get the results of design import jobs created with this API using the [Get design import job API](https://www.canva.dev/docs/apps/rest-apis/reference/design-imports/get-design-import-job/).\n\n</Note>',
  })
  .output(CreateDesignImportJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ImportsJobId = os
  .route({
    method: 'GET',
    path: '/v1/imports/{jobId}',
    tags: ['design_import'],
    description:
      'Gets the result of a design import job created using the [Create design import job API](https://www.canva.dev/docs/apps/rest-apis/reference/design-imports/create-design-import-job/).\n\nYou might need to make multiple requests to this endpoint until you get a `success` or `failed` status. For more information on the workflow for using asynchronous jobs, see [API requests and responses](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints).',
  })
  .input(v.object({ jobId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }))
  .output(GetDesignImportJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1UrlImports = os
  .route({
    method: 'POST',
    path: '/v1/url-imports',
    tags: ['design_import'],
    description:
      'Starts a new [asynchronous job](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints) to import an external file from a URL as a new design in Canva.\n\nSupported file types for imports are listed in [Design imports overview](https://www.canva.dev/docs/apps/rest-apis/reference/design-imports/#supported-file-types).\n\n<Note>\n\nFor more information on the workflow for using asynchronous jobs, see [API requests and responses](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints). You can check the status and get the results of design import jobs created with this API using the [Get URL import job API](https://www.canva.dev/docs/apps/rest-apis/reference/design-imports/get-url-import-job/).\n\n</Note>',
  })
  .input(CreateUrlImportJobRequestSchema)
  .output(CreateUrlImportJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1UrlImportsJobId = os
  .route({
    method: 'GET',
    path: '/v1/url-imports/{jobId}',
    tags: ['design_import'],
    description:
      'Gets the result of a URL import job created using the [Create URL import job API](https://www.canva.dev/docs/apps/rest-apis/reference/design-imports/create-url-import-job/).\n\nYou might need to make multiple requests to this endpoint until you get a `success` or `failed` status. For more information on the workflow for using asynchronous jobs, see [API requests and responses](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints).',
  })
  .input(v.object({ jobId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }))
  .output(GetUrlImportJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ImageToDesignImports = os
  .route({
    method: 'POST',
    path: '/v1/image-to-design-imports',
    tags: ['design_import'],
    description:
      "<Warning>\n\nThis API is currently provided as a preview. Be aware of the following:\n\n- There might be unannounced breaking changes.\n- Any breaking changes to preview APIs won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public integrations that use preview APIs will not pass the review process, and can't be made available to all Canva users.\n\n</Warning>\n\nStarts a new [asynchronous job](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints) to convert an image into an editable design in Canva, using [Magic Layers](https://www.canva.com/magic-layers/). Elements in the image become separate editable layers in the resulting design.\n\nProvide the image as an asset that is already in the user's Canva account.\n\nThe image must be a standard photo or graphic file, such as a PNG or JPEG. Vector-based formats such as SVG, EPS, or AI files, are not supported. Video assets are not supported.\n\nThis conversion is designed for flat, non-photographic images such as posters, flyers, banners, and social graphics.\n\nStarting a job consumes the user's [AI credit allowance](https://www.canva.com/help/ai-access/). If the user has reached their AI allowance limit, the request returns a `402` error with the `credit_quota_exceeded` code. Polling for the result of a job using the [Get image-to-design import job API](https://www.canva.dev/docs/apps/rest-apis/reference/design-imports/get-image-to-design-import-job/) doesn't consume any of the allowance.\n\nUse this API when the user wants to edit the contents of the image, such as changing its text, colors, or individual elements. If you only need to place the image into a design as a single flat image, use the [Create design API](https://www.canva.dev/docs/apps/rest-apis/reference/designs/create-design/) with an `asset_id` instead. The Create design API doesn't consume AI credits.\n\n<Note>\n\nFor more information on the workflow for using asynchronous jobs, see [API requests and responses](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints). You can check the status and get the results of image-to-design import jobs created with this API using the [Get image-to-design import job API](https://www.canva.dev/docs/apps/rest-apis/reference/design-imports/get-image-to-design-import-job/).\n\n</Note>",
  })
  .input(CreateImageToDesignImportJobRequestSchema)
  .output(CreateImageToDesignImportJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ImageToDesignImportsJobId = os
  .route({
    method: 'GET',
    path: '/v1/image-to-design-imports/{jobId}',
    tags: ['design_import'],
    description:
      "<Warning>\n\nThis API is currently provided as a preview. Be aware of the following:\n\n- There might be unannounced breaking changes.\n- Any breaking changes to preview APIs won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public integrations that use preview APIs will not pass the review process, and can't be made available to all Canva users.\n\n</Warning>\n\nGets the result of an image-to-design import job created using the [Create image-to-design import job API](https://www.canva.dev/docs/apps/rest-apis/reference/design-imports/create-image-to-design-import-job/).\n\nYou might need to make multiple requests to this endpoint until you get a `success` or `failed` status. For more information on the workflow for using asynchronous jobs, see [API requests and responses](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints).",
  })
  .input(v.object({ jobId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }))
  .output(GetImageToDesignImportJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Exports = os
  .route({
    method: 'POST',
    path: '/v1/exports',
    tags: ['export'],
    description:
      'Starts a new [asynchronous job](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints) to export a file from Canva. Once the exported file is generated, you can download\nit using the URL(s) provided. The download URLs are only valid for 24 hours.\n\nThe request requires the design ID and the exported file format type.\n\nSupported file formats (and export file type values): JPG (`jpg`), PNG (`png`), GIF (`gif`), Microsoft PowerPoint (`pptx`), MP4 (`mp4`), PDF (`pdf`), CSV (`csv`), HTML bundle (`html_bundle`), and standalone HTML (`html_standalone`).\n\n<Note>\n\nThis endpoint has the following additional rate limits:\n\n  - **App throttle:** Each app can export a maximum of 750 times per 5-minute window, and 5,000 times per 24-hour window.\n  - **Document throttle:** Each document can be exported a maximum of 75 times per 5-minute window.\n  - **User throttle:** Each user can export a maximum of 75 times per 5-minute window, and 500 times per 24-hour window.\n\n</Note>\n<Note>\n\nFor more information on the workflow for using asynchronous jobs, see [API requests and responses](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints). You can check the status and get the results of export jobs created with this API using the [Get design export job API](https://www.canva.dev/docs/apps/rest-apis/reference/exports/get-design-export-job/).\n\n</Note>',
  })
  .input(CreateDesignExportJobRequestSchema)
  .output(CreateDesignExportJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1PrintPartnerExports = os
  .route({
    method: 'POST',
    path: '/v1/print-partner/exports',
    tags: ['export'],
    description:
      "<Warning>\n\nThis API is currently provided as a preview. Be aware of the following:\n\n- There might be unannounced breaking changes.\n- Any breaking changes to preview APIs won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public apps that use preview APIs will not pass the review process, and can't be made available to all Canva users.\n\n</Warning>\n\nAVAILABILITY: This API is only available to Print Partners.\n\nStarts a new [asynchronous job](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints) to export a Print Partner file from Canva. Once the exported file is generated, you can download\nit using the URL(s) provided. The download URLs are only valid for 24 hours.\nThe request requires the design ID and exports a file as a print-quality PDF.\n\n<Note>\n\nThis endpoint has the following additional rate limits:\n\n  - **Integration throttle:** Each integration can export a maximum of 750 times per 5-minute window, and 5,000 times per 24-hour window.\n  - **Document throttle:** Each document can be exported a maximum of 75 times per 5-minute window.\n  - **User throttle:** Each user can export a maximum of 75 times per 5-minute window, and 500 times per 24-hour window.\n\n</Note>\n<Note>\nFor more information on the workflow for using asynchronous jobs, see [API requests and responses](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints). You can check the status and get the results of export jobs created with this API using the [Get design export job API](https://www.canva.dev/docs/apps/rest-apis/reference/exports/get-design-export-job/).\n</Note>",
  })
  .input(CreatePrintPartnerDesignExportJobRequestSchema)
  .output(CreatePrintPartnerDesignExportJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ExportsExportId = os
  .route({
    method: 'GET',
    path: '/v1/exports/{exportId}',
    tags: ['export'],
    description:
      'Gets the result of a design export job that was created using the [Create design export job API](https://www.canva.dev/docs/apps/rest-apis/reference/exports/create-design-export-job/).\n\nIf the job is successful, the response includes an array\nof download URLs. Depending on the design type and export format, there is a download URL for each page in the design. The download URLs are only valid for 24 hours.\n\nYou might need to make multiple requests to this endpoint until you get a `success` or `failed` status. For more information on the workflow for using asynchronous jobs, see [API requests and responses](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints).',
  })
  .input(v.object({ exportId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }))
  .output(GetDesignExportJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1FoldersFolderId = os
  .route({
    method: 'GET',
    path: '/v1/folders/{folderId}',
    tags: ['folder'],
    description: "Gets the name and other details of a folder using a folder's `folderID`.",
  })
  .input(v.object({ folderId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }))
  .output(GetFolderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1FoldersFolderId = os
  .route({
    method: 'DELETE',
    path: '/v1/folders/{folderId}',
    tags: ['folder'],
    description:
      "Deletes a folder with the specified `folderID`.\nDeleting a folder moves the user's content in the folder to the\n[Trash](https://www.canva.com/help/deleted-designs/) and content owned by\nother users is moved to the top level of the owner's\n[projects](https://www.canva.com/help/find-designs-and-folders/).",
    successStatus: 204,
  })
  .input(v.object({ folderId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1FoldersFolderId = os
  .route({
    method: 'PATCH',
    path: '/v1/folders/{folderId}',
    tags: ['folder'],
    description:
      "Updates a folder's details using its `folderID`.\nCurrently, you can only update a folder's name.",
  })
  .input(
    v.object({
      folderId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)),
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('The folder name, as shown in the Canva UI.'),
        v.metadata({ examples: ['My awesome holiday'] }),
      ),
    }),
  )
  .output(UpdateFolderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1FoldersFolderIdItems = os
  .route({
    method: 'GET',
    path: '/v1/folders/{folderId}/items',
    tags: ['folder'],
    description:
      "Lists the items in a folder, including each item's `type`.\n\nFolders can contain:\n\n- Other folders.\n- Designs, such as Instagram posts, Presentations, and Documents ([Canva Docs](https://www.canva.com/create/documents/)).\n- Image assets.\n- Brand templates. To include `brand_template` items in the response, you must explicitly specify it in the `item_types` parameter.\n\n  AVAILABILITY: Brand template items are only returned for users on a Canva plan with access to brand templates (such as Canva Pro, Canva Teams, or Canva Enterprise). For more information, see [Brand templates](https://www.canva.dev/docs/apps/rest-apis/reference/brand-templates/).\n\nCurrently, video assets are not returned in the response.",
  })
  .input(
    v.object({
      folderId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)),
      continuation: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '50',
          ),
          v.description('The number of folder items to return.'),
          v.metadata({ default: 50 }),
        ),
      ),
      item_types: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(FolderItemTypeSchema),
            ),
            ['design', 'folder', 'image'],
          ),
        ),
      ),
      sort_by: v.optional(FolderItemSortBySchema),
      pin_status: v.optional(FolderItemPinStatusSchema),
    }),
  )
  .output(ListFolderItemsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1FoldersMove = os
  .route({
    method: 'POST',
    path: '/v1/folders/move',
    tags: ['folder'],
    description:
      'Moves an item to another folder. You must specify the folder ID of the destination folder, as well as the ID of the item you want to move.\n\nNOTE: In some situations, a single item can exist in multiple folders. If you attempt to move an item that exists in multiple folders, the API returns an `item_in_multiple_folders` error. In this case, you must use the Canva UI to move the item to another folder.',
    successStatus: 204,
  })
  .input(MoveFolderItemRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Folders = os
  .route({
    method: 'POST',
    path: '/v1/folders',
    tags: ['folder'],
    description:
      "Creates a folder in one of the following locations:\n\n- The top level of a Canva user's [projects](https://www.canva.com/help/find-designs-and-folders/) (using the ID `root`),\n- The user's Uploads folder (using the ID `uploads`),\n- Another folder (using the parent folder's ID).\n\nWhen a folder is successfully created, the\nendpoint returns its folder ID, along with other information.",
  })
  .input(CreateFolderRequestSchema)
  .output(CreateFolderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ImageGenerations = os
  .route({
    method: 'POST',
    path: '/v1/image-generations',
    tags: ['image_generation'],
    description:
      "<Warning>\n\nThis API is currently provided as a preview. Be aware of the following:\n\n- There might be unannounced breaking changes.\n- Any breaking changes to preview APIs won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public apps that use preview APIs will not pass the review process, and can't be made available to all Canva users.\n\n</Warning>\n\nStarts a new [asynchronous job](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints) to generate an image from a plain-text prompt. When the image is generated, you can download it using the URL provided. The download URL is only valid for 24 hours.\n\nThe request requires a prompt and an idempotency key. Call this API with a user access token that has the `asset:write` scope.\n\nTo also save the generated image to the user's Canva account as an image asset, set `asset_upload` to `type: upload`. The job then returns the asset alongside the download URL. Saving the asset requires a user access token.\n\nStarting a job consumes the user's [AI credit allowance](https://www.canva.com/help/ai-access/). If the user has reached their AI allowance limit, the request returns a `402` error with the `credit_quota_exceeded` code.\n\n<Note>\n\nFor more information on the workflow for using asynchronous jobs, see [API requests and responses](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints). You can check the status and get the results of image generation jobs created with this API using the [Get image generation job API](https://www.canva.dev/docs/apps/rest-apis/reference/generations/get-image-generation-job/).\n\n</Note>",
  })
  .input(CreateImageGenerationJobRequestSchema)
  .output(CreateImageGenerationJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ImageGenerationsJobId = os
  .route({
    method: 'GET',
    path: '/v1/image-generations/{jobId}',
    tags: ['image_generation'],
    description:
      "<Warning>\n\nThis API is currently provided as a preview. Be aware of the following:\n\n- There might be unannounced breaking changes.\n- Any breaking changes to preview APIs won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public apps that use preview APIs will not pass the review process, and can't be made available to all Canva users.\n\n</Warning>\n\nGets the result of an image generation job that was created using the [Create image generation job API](https://www.canva.dev/docs/apps/rest-apis/reference/generations/create-image-generation-job/). Only the app and user that created the job can get it.\n\nIf the job is successful, the job's `result` contains a download URL for the generated image. The download URL is only valid for 24 hours. If the job was created with `asset_upload` set to `type: upload`, the `result` also contains the image asset that the image was saved as. These jobs stay `in_progress` until the asset has finished importing, so the returned asset is ready to use.\n\nYou might need to make multiple requests to this endpoint until you get a `success` or `failed` status. For more information on the workflow for using asynchronous jobs, see [API requests and responses](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints).",
  })
  .input(v.object({ jobId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }))
  .output(GetImageGenerationJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ImageTransformations = os
  .route({
    method: 'POST',
    path: '/v1/image-transformations',
    tags: ['image_transformation'],
    description:
      "<Warning>\n\nThis API is currently provided as a preview. Be aware of the following:\n\n- There might be unannounced breaking changes.\n- Any breaking changes to preview APIs won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public apps that use preview APIs will not pass the review process, and can't be made available to all Canva users.\n\n</Warning>\n\nStarts a new [asynchronous job](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints) to apply one or more transformations to an image asset. A successful job produces a single new image asset with all of the requested transformations applied. The source asset isn't modified, and intermediate results aren't returned.\n\nThe request requires the ID of the source asset and at least one transformation. The source asset must be an image asset, such as one created using the [Asset upload APIs](https://www.canva.dev/docs/apps/rest-apis/reference/assets/).\n\nTransformations are applied in the order provided, with each one stacked on the result of the previous one.\n\nStarting a job consumes the user's [AI credit allowance](https://www.canva.com/help/ai-access/). If the user has reached their AI allowance limit, the request returns a `402` error with the `credit_quota_exceeded` code. Polling for the result of a job using the [Get image transformation job API](https://www.canva.dev/docs/apps/rest-apis/reference/image-transformations/get-image-transformation-job/) doesn't consume any of the allowance.\n\n<Note>\n\nFor more information on the workflow for using asynchronous jobs, see [API requests and responses](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints). You can check the status and get the results of image transformation jobs created with this API using the [Get image transformation job API](https://www.canva.dev/docs/apps/rest-apis/reference/image-transformations/get-image-transformation-job/).\n\n</Note>",
  })
  .input(CreateImageTransformationJobRequestSchema)
  .output(CreateImageTransformationJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ImageTransformationsJobId = os
  .route({
    method: 'GET',
    path: '/v1/image-transformations/{jobId}',
    tags: ['image_transformation'],
    description:
      "<Warning>\n\nThis API is currently provided as a preview. Be aware of the following:\n\n- There might be unannounced breaking changes.\n- Any breaking changes to preview APIs won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public apps that use preview APIs will not pass the review process, and can't be made available to all Canva users.\n\n</Warning>\n\nGets the result of an image transformation job that was created using the [Create image transformation job API](https://www.canva.dev/docs/apps/rest-apis/reference/image-transformations/create-image-transformation-job/).\n\nIf the job is successful, the job's `result` contains the new image asset produced by the transformations.\n\nYou might need to make multiple requests to this endpoint until you get a `success` or `failed` status. For more information on the workflow for using asynchronous jobs, see [API requests and responses](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints).",
  })
  .input(v.object({ jobId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }))
  .output(GetImageTransformationJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Merges = os
  .route({
    method: 'POST',
    path: '/v1/merges',
    tags: ['merge'],
    description:
      "<Warning>\n\nThis API is currently provided as a preview. Be aware of the following:\n\n- There might be unannounced breaking changes.\n- Any breaking changes to preview APIs won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public apps that use preview APIs will not pass the review process, and can't be made available to all Canva users.\n\n</Warning>\n\nStarts a new [asynchronous job](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints) to merge design pages by applying page operations (such as insert, move, or delete) to produce a new design or modify an existing one.\n\nWhen the job completes successfully, the job result includes metadata for the created or updated design.\n\n<Note>\n\nAt this stage, only a single operation per request is supported by default, and passing multiple operations will fail. Contact Canva to enable multi-operation mode for your app.\n\n</Note>\n\n<Note>\n\nFor more information on the workflow for using asynchronous jobs, see [API requests and responses](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints). You can check the status and get the results of jobs created with this API using the [Get design merge job API](https://www.canva.dev/docs/apps/rest-apis/reference/merges/get-design-merge-job/).\n\n</Note>",
  })
  .input(CreateDesignMergeJobRequestSchema)
  .output(CreateDesignMergeJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1MergesJobId = os
  .route({
    method: 'GET',
    path: '/v1/merges/{jobId}',
    tags: ['merge'],
    description:
      "<Warning>\n\nThis API is currently provided as a preview. Be aware of the following:\n\n- There might be unannounced breaking changes.\n- Any breaking changes to preview APIs won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public apps that use preview APIs will not pass the review process, and can't be made available to all Canva users.\n\n</Warning>\n\nGets the result of a design merge job that was created using the [Create design merge job API](https://www.canva.dev/docs/apps/rest-apis/reference/merges/create-design-merge-job/).\n\nIf the job is successful, the response includes the job status and a `result` object with metadata for the created or updated design.\n\nYou might need to make multiple requests to this endpoint until you get a `success` or `failed` status. For more information on the workflow for using asynchronous jobs, see [API requests and responses](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints).",
  })
  .input(
    v.object({
      jobId: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)),
        v.metadata({ examples: ['a7by3wd-abc123'] }),
      ),
    }),
  )
  .output(GetDesignMergeJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1OauthToken = os
  .route({
    method: 'POST',
    path: '/v1/oauth/token',
    tags: ['oauth'],
    description:
      "This endpoint implements the OAuth 2.0 `token` endpoint. For more information, see [Authentication](https://www.canva.dev/docs/apps/rest-apis/authentication/).\n\nThe way you generate an access token depends on your app type:\n\n- **Public or private apps** act on behalf of a user, using the OAuth authorization code flow with Proof Key for Code Exchange (PKCE). To generate an access token, you provide either an authorization code or a refresh token. You must first [obtain user authorization and get an authorization code](https://www.canva.dev/docs/apps/rest-apis/authentication/#obtain-user-authorization).\n- **Service apps** act on behalf of the app itself, using the OAuth client credentials flow. To generate an access token, you authenticate with your app's client ID and client secret. No user authorization is required.\n\nAccess tokens may be up to 4 KB in size, and are only valid for a specified period of time. The expiry time (currently 4 hours) is shown in the endpoint response and is subject to change.\n\n**Endpoint authentication**\n\nRequests to this endpoint require authentication with your client ID and client secret, using _one_ of the following methods:\n\n- **Basic access authentication** (Recommended): For [basic access authentication](https://en.wikipedia.org/wiki/Basic_access_authentication), the `{credentials}` string must be a Base64 encoded value of `{client id}:{client secret}`.\n- **Body parameters**: Provide your app's credentials using the `client_id` and `client_secret` body parameters.\n\nThis endpoint can't be called from a user's web-browser client because it uses client authentication with client secrets. Requests must come from your app's backend, otherwise they'll be blocked by Canva's [Cross-Origin Resource Sharing (CORS)](https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS) policy.\n\n**Generate an access token using an authorization code**\n\nOnly public or private apps can use this grant type.\n\nTo generate an access token with an authorization code, you must:\n\n- Set `grant_type` to `authorization_code`.\n- Provide the `code_verifier` value that you generated when creating the user authorization URL.\n- Provide the authorization code you received after the user authorized the app.\n\n**Generate an access token using a refresh token**\n\nOnly public or private apps can use this grant type.\n\nUsing the `refresh_token` value from a previous user token request, you can get a new access token with the same or smaller scope as the previous one, but with a refreshed expiry time. You will also receive a new refresh token that you can use to refresh the access token again.\n\nTo refresh an existing access token, you must:\n\n- Set `grant_type` to `refresh_token`.\n- Provide the `refresh_token` from a previous token request.\n\n**Generate an access token using client credentials**\n\nOnly service apps can use this grant type. The access token acts on behalf of the app itself, so it can only use [scopes for service apps](https://www.canva.dev/docs/apps/rest-apis/scopes/#scopes-for-service-apps).\n\nTo generate an access token using client credentials, you must:\n\n- Set `grant_type` to `client_credentials`.\n- Authenticate the request with your client ID and client secret, as described in **Endpoint authentication**.\n- Optionally, set `scope` to the scopes that the token needs. If you omit `scope`, the token is granted all the scopes that are enabled for your app in the Developer Portal.\n\nThe response doesn't include a refresh token. When the access token expires, generate a new one by making the same request again.",
  })
  .output(ExchangeAccessTokenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1OauthIntrospect = os
  .route({
    method: 'POST',
    path: '/v1/oauth/introspect',
    tags: ['oauth'],
    description:
      "Introspect an access token to see whether it is valid and active. You can also verify some token properties, such as its claims, scopes, and validity times.\n\nRequests to this endpoint require authentication with your client ID and client secret, using _one_ of the following methods:\n\n- **Basic access authentication** (Recommended): For [basic access authentication](https://en.wikipedia.org/wiki/Basic_access_authentication), the `{credentials}` string must be a Base64 encoded value of `{client id}:{client secret}`.\n- **Body parameters**: Provide your app's credentials using the `client_id` and `client_secret` body parameters.\n\nThis endpoint can't be called from a user's web-browser client because it uses client authentication with client secrets. Requests must come from your app's backend, otherwise they'll be blocked by Canva's [Cross-Origin Resource Sharing (CORS)](https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS) policy.",
  })
  .output(IntrospectTokenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1OauthRevoke = os
  .route({
    method: 'POST',
    path: '/v1/oauth/revoke',
    tags: ['oauth'],
    description:
      "Revoke an access token or a refresh token.\n\nIf you revoke a _refresh token_, be aware that:\n\n- The refresh token's lineage is also revoked. This means that access tokens created from that refresh token are also revoked.\n- The user's consent for your app is also revoked. This means that the user must go through the OAuth process again to use your app.\n\nRequests to this endpoint require authentication with your client ID and client secret, using _one_ of the following methods:\n\n- **Basic access authentication** (Recommended): For [basic access authentication](https://en.wikipedia.org/wiki/Basic_access_authentication), the `{credentials}` string must be a Base64 encoded value of `{client id}:{client secret}`.\n- **Body parameters**: Provide your app's credentials using the `client_id` and `client_secret` body parameters.\n\nThis endpoint can't be called from a user's web-browser client because it uses client authentication with client secrets. Requests must come from your app's backend, otherwise they'll be blocked by Canva's [Cross-Origin Resource Sharing (CORS)](https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS) policy.",
  })
  .output(RevokeTokensResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OidcJwks = os
  .route({
    method: 'GET',
    path: '/v1/oidc/jwks',
    tags: ['oidc'],
    description:
      'Gets the JSON Web Key Set (public keys) for OIDC. These keys are used to verify JWTs in OpenID Connect flows.',
  })
  .output(JsonWebKeySetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OidcUserinfo = os
  .route({
    method: 'GET',
    path: '/v1/oidc/userinfo',
    tags: ['oidc'],
    description:
      'Fetches the current UserInfo claims for the authorized user. This is the same fields\nreturned by a id_token returns during authorization.\n\nThe claims returned depend on the granted scopes: `profile` claims (`name`, `given_name`,\n`family_name`) are only returned when the `profile` scope is granted, and `email` claims\n(`email`, `email_verified`) are only returned when the `email` scope is granted. The\n`openid` scope is always required.',
  })
  .output(UserInfoResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Resizes = os
  .route({
    method: 'POST',
    path: '/v1/resizes',
    tags: ['resize'],
    description:
      "<Availability>\n\nTo use this API, your app must act on behalf of a user that's on a Canva plan with premium features (such as Canva Pro).\n\nUsers on the Canva Free plan have access to a limited trial. For more information, see [Trial quotas](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#trial-quotas).\n\n</Availability>\n\nStarts a new [asynchronous job](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints)\nto create a resized copy of a design. The new resized design is\nadded to the top level of the user's\n[projects](https://www.canva.com/help/find-designs-and-folders/) (`root` folder).\n\nTo resize a design into a new design, you can either:\n\n  - Use a preset design type.\n  - Set height and width dimensions for a custom design.\n\nNote the following behaviors and restrictions when resizing designs:\n- Designs can be resized to a maximum area of 25,000,000 pixels squared.\n- Resizing designs using the Canva REST APIs always creates a new design. In-place resizing is currently not available in the Canva REST APIs, but can be done in the Canva UI.\n- Resizing a multi-page design results in all pages of the design being resized. Resizing a section of a design is only available in the Canva UI.\n- [Canva docs](https://www.canva.com/create/documents/) and [emails](https://www.canva.com/emails/) can't be resized, and other design types can't be resized to a Canva doc or email.\n- Canva Code designs can't be resized, and other design types can't be resized to a Canva Code design.\n\n<Note>\nFor more information on the workflow for using asynchronous jobs,\nsee [API requests and responses](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints).\nYou can check the status and get the results of resize jobs created with this API using the\n[Get design resize job API](https://www.canva.dev/docs/apps/rest-apis/reference/resizes/get-design-resize-job/).\n</Note>",
  })
  .input(CreateDesignResizeJobRequestSchema)
  .output(CreateDesignResizeJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ResizesJobId = os
  .route({
    method: 'GET',
    path: '/v1/resizes/{jobId}',
    tags: ['resize'],
    description:
      "<Availability>\n\nTo use this API, your app must act on behalf of a user that's on a Canva plan with premium features (such as Canva Pro).\n\nUsers on the Canva Free plan have access to a limited trial. For more information, see [Trial quotas](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#trial-quotas).\n\n</Availability>\n\nGets the result of a design resize job that was created using the [Create design resize\njob API](https://www.canva.dev/docs/apps/rest-apis/reference/resizes/create-design-resize-job/).\n\nIf the job is successful, the response includes a summary of the new resized design, including its metadata.\n\nYou might need to make multiple requests to this endpoint until you get a `success` or `failed` status.\nFor more information on the workflow for using asynchronous jobs,\nsee [API requests and responses](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints).",
  })
  .input(v.object({ jobId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }))
  .output(GetDesignResizeJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1UsersMe = os
  .route({
    method: 'GET',
    path: '/v1/users/me',
    tags: ['user'],
    description:
      'Returns the User ID and Team ID of the user\naccount associated with the provided access token.',
  })
  .output(UsersMeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1UsersMeCapabilities = os
  .route({
    method: 'GET',
    path: '/v1/users/me/capabilities',
    tags: ['user'],
    description:
      'Lists the API capabilities for the user account associated with the provided access token. For more information, see [Capabilities](https://www.canva.dev/docs/apps/rest-apis/capabilities/).',
  })
  .output(GetUserCapabilitiesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1UsersMeProfile = os
  .route({
    method: 'GET',
    path: '/v1/users/me/profile',
    tags: ['user'],
    description:
      'Currently, this returns the display name of the user account associated with the provided access token. More user information is expected to be included in the future.',
  })
  .output(UserProfileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
