import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ designId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetDesignAnalyticsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DesignsDesignIdAnalyticsViewers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          designId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)),
          link_id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)).annotate({
              jsonSchemaExamples: ['hddb98a3716'],
            }),
          ),
          first_viewed_after: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ jsonSchemaExamples: [1745452800] }),
          ),
          limit: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(50)))
            .annotate({ jsonSchemaExamples: [50] }),
          continuation: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
              ],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetDesignAnalyticsViewersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DesignsDesignIdAnalyticsViewsOverTime: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          designId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)),
          start_time: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ jsonSchemaExamples: [1745452800] }),
          ),
          end_time: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ jsonSchemaExamples: [1748044800] }),
          ),
          timezone: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('+00:00')),
          ).annotate({ jsonSchemaExamples: ['600'] }),
          limit: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(50)))
            .annotate({ jsonSchemaExamples: [50] }),
          continuation: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
              ],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetDesignAnalyticsViewsOverTimeResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DesignsDesignIdAnalyticsPageViews: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          designId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)),
          page_ids: Schema.Array(
            Schema.String.annotate({ jsonSchemaExamples: ['PBBKfZml7MRHRQVw'] }),
          )
            .check(Schema.isMinLength(1), Schema.isMaxLength(100))
            .annotate({
              description: 'The design page IDs to retrieve view duration data for.',
              jsonSchemaExamples: [['PBBKfZml7MRHRQVw', 'PBBKfZml7Mghjsdg']],
            }),
          limit: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(50)))
            .annotate({
              description: 'The maximum number of page results to return per page.',
              jsonSchemaExamples: [50],
            }),
          continuation: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If the success response contains a continuation token, there are more page results you can list. You can use this token in the request body and retrieve more page results from the list.\n\nTo retrieve all page results, you might need to make multiple requests.',
              jsonSchemaExamples: [
                'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
              ],
            }),
          ),
          filter: Schema.optionalKey(PageViewFilterSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetDesignAnalyticsPageViewsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DesignsDesignIdAnalyticsLinks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          designId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)),
          limit: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(50)))
            .annotate({ jsonSchemaExamples: [50] }),
          continuation: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
              ],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetDesignAnalyticsLinksResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppsAppIdJwks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ appId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetAppJwksResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AssetsAssetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ assetId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetAssetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AssetsAssetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ assetId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AssetsAssetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assetId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description:
                'The name of the asset. This is shown in the Canva UI.\nWhen this field is undefined or empty, nothing is updated.',
              jsonSchemaExamples: ['My Awesome Upload'],
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            )
              .check(Schema.isMaxLength(50))
              .annotate({
                description:
                  'The replacement tags for the asset.\nWhen this field is undefined, nothing is updated.',
                jsonSchemaExamples: [['image', 'holiday', 'best day ever']],
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateAssetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AssetUploads: t.procedure
    .output(Schema.toStandardSchemaV1(CreateAssetUploadJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AssetUploadsJobId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ jobId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetAssetUploadJobResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1UrlAssetUploads: t.procedure
    .input(Schema.toStandardSchemaV1(CreateUrlAssetUploadJobRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateUrlAssetUploadJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UrlAssetUploadsJobId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ jobId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetUrlAssetUploadJobResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Autofills: t.procedure
    .input(Schema.toStandardSchemaV1(CreateDesignAutofillJobRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateDesignAutofillJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AutofillsJobId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ jobId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetDesignAutofillJobResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BrandTemplates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String),
          continuation: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
          ownership: Schema.optionalKey(OwnershipTypeSchema),
          sort_by: Schema.optionalKey(SortByTypeSchema),
          dataset: Schema.optionalKey(DatasetFilterSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListBrandTemplatesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BrandTemplates: t.procedure
    .input(Schema.toStandardSchemaV1(PublishBrandTemplateRequestSchema))
    .output(Schema.toStandardSchemaV1(PublishBrandTemplateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BrandTemplatesBrandTemplateId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          brandTemplateId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetBrandTemplateResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BrandTemplatesBrandTemplateIdDataset: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          brandTemplateId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetBrandTemplateDatasetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Comments: t.procedure
    .input(Schema.toStandardSchemaV1(CreateCommentRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateCommentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DesignsDesignIdCommentsThreadIdReplies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          designId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)),
          threadId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)),
          limit: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(50)))
            .annotate({ description: 'The number of replies to return.' }),
          continuation: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListRepliesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DesignsDesignIdCommentsThreadIdReplies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          designId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)),
          threadId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)),
          message_plaintext: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ).annotate({
            description:
              'The comment message of the reply in plaintext. This is the reply comment shown in the Canva UI.\n\nYou can also mention users in your message by specifying their User ID and Team ID\nusing the format `[user_id:team_id]`.',
            jsonSchemaExamples: ['Thanks!'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateReplyV2ResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DesignsDesignIdCommentsThreadId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          designId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)),
          threadId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetThreadResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DesignsDesignIdCommentsThreadIdRepliesReplyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          designId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)),
          threadId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)),
          replyId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetReplyResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DesignsDesignIdComments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          designId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)),
          message_plaintext: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ).annotate({
            description:
              'The comment message in plaintext. This is the comment body shown in the Canva UI.\n\nYou can also mention users in your message by specifying their User ID and Team ID\nusing the format `[user_id:team_id]`. If the `assignee_id` parameter is specified, you\nmust mention the assignee in the message.',
            jsonSchemaExamples: ['Great work [oUnPjZ2k2yuhftbWF7873o:oBpVhLW22VrqtwKgaayRbP]!'],
          }),
          assignee_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Lets you assign the comment to a Canva user using their User ID. You _must_ mention the\nassigned user in the `message`.',
              jsonSchemaExamples: ['oUnPjZ2k2yuhftbWF7873o'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateThreadResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConnectKeys: t.procedure
    .output(Schema.toStandardSchemaV1(GetSigningPublicKeysResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Designs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ),
          continuation: Schema.optionalKey(Schema.String),
          ownership: Schema.optionalKey(OwnershipTypeSchema),
          sort_by: Schema.optionalKey(SortByTypeSchema),
          limit: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetListDesignResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Designs: t.procedure
    .input(Schema.toStandardSchemaV1(CreateDesignRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateDesignResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DesignsDesignId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ designId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetDesignResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DesignsDesignIdPages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          designId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)),
          offset: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(500),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(1))),
          limit: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(200),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetDesignPagesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DesignsDesignIdExportFormats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ designId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetDesignExportFormatsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DesignsDesignIdDataset: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ designId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetDesignDatasetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrintPartnerDesigns: t.procedure
    .input(Schema.toStandardSchemaV1(CreatePrintPartnerDesignRequestSchema))
    .output(Schema.toStandardSchemaV1(CreatePrintPartnerDesignResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrintPartnerDesignsDesignId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          designId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)),
          bleed: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(150000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(3000))),
          min_pages: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(500),
            ),
          ),
          max_pages: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(500),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetPrintPartnerDesignResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Generations: t.procedure
    .input(Schema.toStandardSchemaV1(CreateDesignGenerationJobRequestV2Schema))
    .output(Schema.toStandardSchemaV1(CreateDesignGenerationJobResponseV2Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1GenerationsJobId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jobId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)).annotate({
            jsonSchemaExamples: ['f81b26fd-a33d-4c2d-9e8c-4a7aca798b17'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetDesignGenerationJobResponseV2Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Imports: t.procedure
    .output(Schema.toStandardSchemaV1(CreateDesignImportJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ImportsJobId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ jobId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetDesignImportJobResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1UrlImports: t.procedure
    .input(Schema.toStandardSchemaV1(CreateUrlImportJobRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateUrlImportJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UrlImportsJobId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ jobId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetUrlImportJobResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ImageToDesignImports: t.procedure
    .input(Schema.toStandardSchemaV1(CreateImageToDesignImportJobRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateImageToDesignImportJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ImageToDesignImportsJobId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ jobId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetImageToDesignImportJobResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Exports: t.procedure
    .input(Schema.toStandardSchemaV1(CreateDesignExportJobRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateDesignExportJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrintPartnerExports: t.procedure
    .input(Schema.toStandardSchemaV1(CreatePrintPartnerDesignExportJobRequestSchema))
    .output(Schema.toStandardSchemaV1(CreatePrintPartnerDesignExportJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ExportsExportId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ exportId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetDesignExportJobResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FoldersFolderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ folderId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetFolderResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1FoldersFolderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ folderId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1FoldersFolderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folderId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({
            description: 'The folder name, as shown in the Canva UI.',
            jsonSchemaExamples: ['My awesome holiday'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateFolderResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FoldersFolderIdItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folderId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)),
          continuation: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(50)))
            .annotate({ description: 'The number of folder items to return.' }),
          item_types: Schema.Array(FolderItemTypeSchema).pipe(
            Schema.withDecodingDefault(Effect.succeed(['design', 'folder', 'image'])),
          ),
          sort_by: Schema.optionalKey(FolderItemSortBySchema),
          pin_status: Schema.optionalKey(FolderItemPinStatusSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListFolderItemsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1FoldersMove: t.procedure
    .input(Schema.toStandardSchemaV1(MoveFolderItemRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Folders: t.procedure
    .input(Schema.toStandardSchemaV1(CreateFolderRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateFolderResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ImageGenerations: t.procedure
    .input(Schema.toStandardSchemaV1(CreateImageGenerationJobRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateImageGenerationJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ImageGenerationsJobId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ jobId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetImageGenerationJobResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ImageTransformations: t.procedure
    .input(Schema.toStandardSchemaV1(CreateImageTransformationJobRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateImageTransformationJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ImageTransformationsJobId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ jobId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetImageTransformationJobResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Merges: t.procedure
    .input(Schema.toStandardSchemaV1(CreateDesignMergeJobRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateDesignMergeJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1MergesJobId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jobId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)).annotate({
            jsonSchemaExamples: ['a7by3wd-abc123'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetDesignMergeJobResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OauthToken: t.procedure
    .output(Schema.toStandardSchemaV1(ExchangeAccessTokenResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OauthIntrospect: t.procedure
    .output(Schema.toStandardSchemaV1(IntrospectTokenResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OauthRevoke: t.procedure
    .output(Schema.toStandardSchemaV1(RevokeTokensResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OidcJwks: t.procedure.output(Schema.toStandardSchemaV1(JsonWebKeySetSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1OidcUserinfo: t.procedure
    .output(Schema.toStandardSchemaV1(UserInfoResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Resizes: t.procedure
    .input(Schema.toStandardSchemaV1(CreateDesignResizeJobRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateDesignResizeJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ResizesJobId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ jobId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetDesignResizeJobResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UsersMe: t.procedure.output(Schema.toStandardSchemaV1(UsersMeResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1UsersMeCapabilities: t.procedure
    .output(Schema.toStandardSchemaV1(GetUserCapabilitiesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UsersMeProfile: t.procedure
    .output(Schema.toStandardSchemaV1(UserProfileResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
