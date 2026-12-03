import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const v1Router = t.router({
  getV1DesignsDesignIdAnalytics: t.procedure
    .input(v.object({ designId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }))
    .output(GetDesignAnalyticsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DesignsDesignIdAnalyticsViewers: t.procedure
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
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [1745452800] }),
          ),
        ),
        limit: v.pipe(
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
          v.metadata({ examples: [50] }),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DesignsDesignIdAnalyticsViewsOverTime: t.procedure
    .input(
      v.object({
        designId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)),
        start_time: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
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
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [1748044800] }),
          ),
        ),
        timezone: v.pipe(v.optional(v.string(), '+00:00'), v.metadata({ examples: ['600'] })),
        limit: v.pipe(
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
          v.metadata({ examples: [50] }),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DesignsDesignIdAnalyticsPageViews: t.procedure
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
        limit: v.pipe(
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DesignsDesignIdAnalyticsLinks: t.procedure
    .input(
      v.object({
        designId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)),
        limit: v.pipe(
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
          v.metadata({ examples: [50] }),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppsAppIdJwks: t.procedure
    .input(v.object({ appId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }))
    .output(GetAppJwksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AssetsAssetId: t.procedure
    .input(v.object({ assetId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }))
    .output(GetAssetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AssetsAssetId: t.procedure
    .input(v.object({ assetId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AssetsAssetId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AssetUploads: t.procedure.output(CreateAssetUploadJobResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1AssetUploadsJobId: t.procedure
    .input(v.object({ jobId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }))
    .output(GetAssetUploadJobResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1UrlAssetUploads: t.procedure
    .input(CreateUrlAssetUploadJobRequestSchema)
    .output(CreateUrlAssetUploadJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UrlAssetUploadsJobId: t.procedure
    .input(v.object({ jobId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }))
    .output(GetUrlAssetUploadJobResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Autofills: t.procedure
    .input(CreateDesignAutofillJobRequestSchema)
    .output(CreateDesignAutofillJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AutofillsJobId: t.procedure
    .input(v.object({ jobId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }))
    .output(GetDesignAutofillJobResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BrandTemplates: t.procedure
    .input(
      v.object({
        query: v.optional(v.string()),
        continuation: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(100),
          ),
          25,
        ),
        ownership: v.optional(OwnershipTypeSchema),
        sort_by: v.optional(SortByTypeSchema),
        dataset: v.optional(DatasetFilterSchema),
      }),
    )
    .output(ListBrandTemplatesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BrandTemplates: t.procedure
    .input(PublishBrandTemplateRequestSchema)
    .output(PublishBrandTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BrandTemplatesBrandTemplateId: t.procedure
    .input(v.object({ brandTemplateId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }))
    .output(GetBrandTemplateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BrandTemplatesBrandTemplateIdDataset: t.procedure
    .input(v.object({ brandTemplateId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }))
    .output(GetBrandTemplateDatasetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Comments: t.procedure
    .input(CreateCommentRequestSchema)
    .output(CreateCommentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DesignsDesignIdCommentsThreadIdReplies: t.procedure
    .input(
      v.object({
        designId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)),
        threadId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)),
        limit: v.pipe(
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
          v.description('The number of replies to return.'),
        ),
        continuation: v.optional(v.string()),
      }),
    )
    .output(ListRepliesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DesignsDesignIdCommentsThreadIdReplies: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DesignsDesignIdCommentsThreadId: t.procedure
    .input(
      v.object({
        designId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)),
        threadId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)),
      }),
    )
    .output(GetThreadResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DesignsDesignIdCommentsThreadIdRepliesReplyId: t.procedure
    .input(
      v.object({
        designId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)),
        threadId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)),
        replyId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)),
      }),
    )
    .output(GetReplyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DesignsDesignIdComments: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConnectKeys: t.procedure.output(GetSigningPublicKeysResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1Designs: t.procedure
    .input(
      v.object({
        query: v.optional(v.pipe(v.string(), v.maxCodePoints(255))),
        continuation: v.optional(v.string()),
        ownership: v.optional(OwnershipTypeSchema),
        sort_by: v.optional(SortByTypeSchema),
        limit: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(100),
          ),
          25,
        ),
      }),
    )
    .output(GetListDesignResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Designs: t.procedure
    .input(CreateDesignRequestSchema)
    .output(CreateDesignResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DesignsDesignId: t.procedure
    .input(v.object({ designId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }))
    .output(GetDesignResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DesignsDesignIdPages: t.procedure
    .input(
      v.object({
        designId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)),
        offset: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(500),
          ),
          1,
        ),
        limit: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(200),
          ),
          50,
        ),
      }),
    )
    .output(GetDesignPagesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DesignsDesignIdExportFormats: t.procedure
    .input(v.object({ designId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }))
    .output(GetDesignExportFormatsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DesignsDesignIdDataset: t.procedure
    .input(v.object({ designId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }))
    .output(GetDesignDatasetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrintPartnerDesigns: t.procedure
    .input(CreatePrintPartnerDesignRequestSchema)
    .output(CreatePrintPartnerDesignResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrintPartnerDesignsDesignId: t.procedure
    .input(
      v.object({
        designId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)),
        bleed: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(150000),
          ),
          3000,
        ),
        min_pages: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(500),
          ),
        ),
        max_pages: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(500),
          ),
        ),
      }),
    )
    .output(GetPrintPartnerDesignResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Generations: t.procedure
    .input(CreateDesignGenerationJobRequestV2Schema)
    .output(CreateDesignGenerationJobResponseV2Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1GenerationsJobId: t.procedure
    .input(
      v.object({
        jobId: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)),
          v.metadata({ examples: ['f81b26fd-a33d-4c2d-9e8c-4a7aca798b17'] }),
        ),
      }),
    )
    .output(GetDesignGenerationJobResponseV2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Imports: t.procedure.output(CreateDesignImportJobResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ImportsJobId: t.procedure
    .input(v.object({ jobId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }))
    .output(GetDesignImportJobResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1UrlImports: t.procedure
    .input(CreateUrlImportJobRequestSchema)
    .output(CreateUrlImportJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UrlImportsJobId: t.procedure
    .input(v.object({ jobId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }))
    .output(GetUrlImportJobResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ImageToDesignImports: t.procedure
    .input(CreateImageToDesignImportJobRequestSchema)
    .output(CreateImageToDesignImportJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ImageToDesignImportsJobId: t.procedure
    .input(v.object({ jobId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }))
    .output(GetImageToDesignImportJobResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Exports: t.procedure
    .input(CreateDesignExportJobRequestSchema)
    .output(CreateDesignExportJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrintPartnerExports: t.procedure
    .input(CreatePrintPartnerDesignExportJobRequestSchema)
    .output(CreatePrintPartnerDesignExportJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ExportsExportId: t.procedure
    .input(v.object({ exportId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }))
    .output(GetDesignExportJobResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FoldersFolderId: t.procedure
    .input(v.object({ folderId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }))
    .output(GetFolderResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1FoldersFolderId: t.procedure
    .input(v.object({ folderId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1FoldersFolderId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FoldersFolderIdItems: t.procedure
    .input(
      v.object({
        folderId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)),
        continuation: v.optional(v.string()),
        limit: v.pipe(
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
          v.description('The number of folder items to return.'),
        ),
        item_types: v.optional(v.array(FolderItemTypeSchema), ['design', 'folder', 'image']),
        sort_by: v.optional(FolderItemSortBySchema),
        pin_status: v.optional(FolderItemPinStatusSchema),
      }),
    )
    .output(ListFolderItemsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1FoldersMove: t.procedure.input(MoveFolderItemRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1Folders: t.procedure
    .input(CreateFolderRequestSchema)
    .output(CreateFolderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ImageGenerations: t.procedure
    .input(CreateImageGenerationJobRequestSchema)
    .output(CreateImageGenerationJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ImageGenerationsJobId: t.procedure
    .input(v.object({ jobId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }))
    .output(GetImageGenerationJobResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ImageTransformations: t.procedure
    .input(CreateImageTransformationJobRequestSchema)
    .output(CreateImageTransformationJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ImageTransformationsJobId: t.procedure
    .input(v.object({ jobId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }))
    .output(GetImageTransformationJobResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Merges: t.procedure
    .input(CreateDesignMergeJobRequestSchema)
    .output(CreateDesignMergeJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1MergesJobId: t.procedure
    .input(
      v.object({
        jobId: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)),
          v.metadata({ examples: ['a7by3wd-abc123'] }),
        ),
      }),
    )
    .output(GetDesignMergeJobResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OauthToken: t.procedure.output(ExchangeAccessTokenResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1OauthIntrospect: t.procedure.output(IntrospectTokenResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1OauthRevoke: t.procedure.output(RevokeTokensResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1OidcJwks: t.procedure.output(JsonWebKeySetSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1OidcUserinfo: t.procedure.output(UserInfoResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1Resizes: t.procedure
    .input(CreateDesignResizeJobRequestSchema)
    .output(CreateDesignResizeJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ResizesJobId: t.procedure
    .input(v.object({ jobId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }))
    .output(GetDesignResizeJobResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UsersMe: t.procedure.output(UsersMeResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1UsersMeCapabilities: t.procedure.output(GetUserCapabilitiesResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1UsersMeProfile: t.procedure.output(UserProfileResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
