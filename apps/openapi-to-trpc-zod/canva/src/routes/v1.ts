import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ designId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/) }))
    .output(GetDesignAnalyticsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DesignsDesignIdAnalyticsViewers: t.procedure
    .input(
      z.object({
        designId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/),
        link_id: z
          .string()
          .regex(/^[a-zA-Z0-9_-]{1,50}$/)
          .meta({ examples: ['hddb98a3716'] })
          .exactOptional(),
        first_viewed_after: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1745452800] })
          .exactOptional(),
        limit: z
          .int32()
          .min(1)
          .max(100)
          .default(50)
          .meta({ examples: [50] })
          .exactOptional(),
        continuation: z
          .string()
          .meta({
            examples: [
              'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
            ],
          })
          .exactOptional(),
      }),
    )
    .output(GetDesignAnalyticsViewersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DesignsDesignIdAnalyticsViewsOverTime: t.procedure
    .input(
      z.object({
        designId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/),
        start_time: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1745452800] })
          .exactOptional(),
        end_time: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1748044800] })
          .exactOptional(),
        timezone: z
          .string()
          .default('+00:00')
          .meta({ examples: ['600'] })
          .exactOptional(),
        limit: z
          .int32()
          .min(1)
          .max(100)
          .default(50)
          .meta({ examples: [50] })
          .exactOptional(),
        continuation: z
          .string()
          .meta({
            examples: [
              'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
            ],
          })
          .exactOptional(),
      }),
    )
    .output(GetDesignAnalyticsViewsOverTimeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DesignsDesignIdAnalyticsPageViews: t.procedure
    .input(
      z.object({
        designId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/),
        page_ids: z
          .array(z.string().meta({ examples: ['PBBKfZml7MRHRQVw'] }))
          .min(1)
          .max(100)
          .meta({
            description: 'The design page IDs to retrieve view duration data for.',
            examples: [['PBBKfZml7MRHRQVw', 'PBBKfZml7Mghjsdg']],
          }),
        limit: z
          .int32()
          .min(1)
          .max(100)
          .default(50)
          .meta({
            description: 'The maximum number of page results to return per page.',
            examples: [50],
          })
          .exactOptional(),
        continuation: z
          .string()
          .meta({
            description:
              'If the success response contains a continuation token, there are more page results you can list. You can use this token in the request body and retrieve more page results from the list.\n\nTo retrieve all page results, you might need to make multiple requests.',
            examples: [
              'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
            ],
          })
          .exactOptional(),
        filter: PageViewFilterSchema.exactOptional(),
      }),
    )
    .output(GetDesignAnalyticsPageViewsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DesignsDesignIdAnalyticsLinks: t.procedure
    .input(
      z.object({
        designId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/),
        limit: z
          .int32()
          .min(1)
          .max(100)
          .default(50)
          .meta({ examples: [50] })
          .exactOptional(),
        continuation: z
          .string()
          .meta({
            examples: [
              'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
            ],
          })
          .exactOptional(),
      }),
    )
    .output(GetDesignAnalyticsLinksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppsAppIdJwks: t.procedure
    .input(z.object({ appId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/) }))
    .output(GetAppJwksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AssetsAssetId: t.procedure
    .input(z.object({ assetId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/) }))
    .output(GetAssetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AssetsAssetId: t.procedure
    .input(z.object({ assetId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AssetsAssetId: t.procedure
    .input(
      z.object({
        assetId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/),
        name: z
          .string()
          .max(50)
          .meta({
            description:
              'The name of the asset. This is shown in the Canva UI.\nWhen this field is undefined or empty, nothing is updated.',
            examples: ['My Awesome Upload'],
          })
          .exactOptional(),
        tags: z
          .array(z.string().max(50))
          .max(50)
          .meta({
            description:
              'The replacement tags for the asset.\nWhen this field is undefined, nothing is updated.',
            examples: [['image', 'holiday', 'best day ever']],
          })
          .exactOptional(),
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
    .input(z.object({ jobId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/) }))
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
    .input(z.object({ jobId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/) }))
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
    .input(z.object({ jobId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/) }))
    .output(GetDesignAutofillJobResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BrandTemplates: t.procedure
    .input(
      z.object({
        query: z.string().exactOptional(),
        continuation: z.string().exactOptional(),
        limit: z.int32().min(1).max(100).default(25).exactOptional(),
        ownership: OwnershipTypeSchema.exactOptional(),
        sort_by: SortByTypeSchema.exactOptional(),
        dataset: DatasetFilterSchema.exactOptional(),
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
    .input(z.object({ brandTemplateId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/) }))
    .output(GetBrandTemplateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BrandTemplatesBrandTemplateIdDataset: t.procedure
    .input(z.object({ brandTemplateId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/) }))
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
      z.object({
        designId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/),
        threadId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/),
        limit: z
          .int32()
          .min(1)
          .max(100)
          .default(50)
          .meta({ description: 'The number of replies to return.' })
          .exactOptional(),
        continuation: z.string().exactOptional(),
      }),
    )
    .output(ListRepliesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DesignsDesignIdCommentsThreadIdReplies: t.procedure
    .input(
      z.object({
        designId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/),
        threadId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/),
        message_plaintext: z
          .string()
          .min(1)
          .max(2048)
          .meta({
            description:
              'The comment message of the reply in plaintext. This is the reply comment shown in the Canva UI.\n\nYou can also mention users in your message by specifying their User ID and Team ID\nusing the format `[user_id:team_id]`.',
            examples: ['Thanks!'],
          }),
      }),
    )
    .output(CreateReplyV2ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DesignsDesignIdCommentsThreadId: t.procedure
    .input(
      z.object({
        designId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/),
        threadId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/),
      }),
    )
    .output(GetThreadResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DesignsDesignIdCommentsThreadIdRepliesReplyId: t.procedure
    .input(
      z.object({
        designId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/),
        threadId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/),
        replyId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/),
      }),
    )
    .output(GetReplyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DesignsDesignIdComments: t.procedure
    .input(
      z.object({
        designId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/),
        message_plaintext: z
          .string()
          .min(1)
          .max(2048)
          .meta({
            description:
              'The comment message in plaintext. This is the comment body shown in the Canva UI.\n\nYou can also mention users in your message by specifying their User ID and Team ID\nusing the format `[user_id:team_id]`. If the `assignee_id` parameter is specified, you\nmust mention the assignee in the message.',
            examples: ['Great work [oUnPjZ2k2yuhftbWF7873o:oBpVhLW22VrqtwKgaayRbP]!'],
          }),
        assignee_id: z
          .string()
          .meta({
            description:
              'Lets you assign the comment to a Canva user using their User ID. You _must_ mention the\nassigned user in the `message`.',
            examples: ['oUnPjZ2k2yuhftbWF7873o'],
          })
          .exactOptional(),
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
      z.object({
        query: z.string().max(255).exactOptional(),
        continuation: z.string().exactOptional(),
        ownership: OwnershipTypeSchema.exactOptional(),
        sort_by: SortByTypeSchema.exactOptional(),
        limit: z.int32().min(1).max(100).default(25).exactOptional(),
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
    .input(z.object({ designId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/) }))
    .output(GetDesignResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DesignsDesignIdPages: t.procedure
    .input(
      z.object({
        designId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/),
        offset: z.int32().min(1).max(500).default(1).exactOptional(),
        limit: z.int32().min(1).max(200).default(50).exactOptional(),
      }),
    )
    .output(GetDesignPagesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DesignsDesignIdExportFormats: t.procedure
    .input(z.object({ designId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/) }))
    .output(GetDesignExportFormatsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DesignsDesignIdDataset: t.procedure
    .input(z.object({ designId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/) }))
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
      z.object({
        designId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/),
        bleed: z.int32().min(0).max(150000).default(3000).exactOptional(),
        min_pages: z.int32().min(1).max(500).exactOptional(),
        max_pages: z.int32().min(1).max(500).exactOptional(),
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
      z.object({
        jobId: z
          .string()
          .regex(/^[a-zA-Z0-9_-]{1,50}$/)
          .meta({ examples: ['f81b26fd-a33d-4c2d-9e8c-4a7aca798b17'] }),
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
    .input(z.object({ jobId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/) }))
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
    .input(z.object({ jobId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/) }))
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
    .input(z.object({ jobId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/) }))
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
    .input(z.object({ exportId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/) }))
    .output(GetDesignExportJobResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FoldersFolderId: t.procedure
    .input(z.object({ folderId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/) }))
    .output(GetFolderResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1FoldersFolderId: t.procedure
    .input(z.object({ folderId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1FoldersFolderId: t.procedure
    .input(
      z.object({
        folderId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/),
        name: z
          .string()
          .min(1)
          .max(255)
          .meta({
            description: 'The folder name, as shown in the Canva UI.',
            examples: ['My awesome holiday'],
          }),
      }),
    )
    .output(UpdateFolderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FoldersFolderIdItems: t.procedure
    .input(
      z.object({
        folderId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/),
        continuation: z.string().exactOptional(),
        limit: z
          .int32()
          .min(1)
          .max(100)
          .default(50)
          .meta({ description: 'The number of folder items to return.' })
          .exactOptional(),
        item_types: z
          .array(FolderItemTypeSchema)
          .default(['design', 'folder', 'image'])
          .exactOptional(),
        sort_by: FolderItemSortBySchema.exactOptional(),
        pin_status: FolderItemPinStatusSchema.exactOptional(),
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
    .input(z.object({ jobId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/) }))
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
    .input(z.object({ jobId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/) }))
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
      z.object({
        jobId: z
          .string()
          .regex(/^[a-zA-Z0-9_-]{1,50}$/)
          .meta({ examples: ['a7by3wd-abc123'] }),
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
    .input(z.object({ jobId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/) }))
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
