import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
import {
  BatchInputPublicCampaignBatchUpdateItemSchema,
  BatchInputPublicCampaignDeleteInputSchema,
  BatchInputPublicCampaignInputSchema,
  BatchResponsePublicCampaignSchema,
  BatchResponsePublicCampaignWithAssetsSchema,
  CollectionResponseContactReferenceForwardPagingSchema,
  CollectionResponsePublicCampaignAssetForwardPagingSchema,
  CollectionResponseStringNoPagingSchema,
  CollectionResponseWithTotalPublicCampaignSchema,
  MetricsCountersSchema,
  PublicBudgetItemSchema,
  PublicBudgetTotalsSchema,
  PublicCampaignCloneInputSchema,
  PublicCampaignCloneResponseSchema,
  PublicCampaignInputSchema,
  PublicCampaignReadInputSchema,
  PublicCampaignSchema,
  PublicCampaignWithAssetsSchema,
  PublicSpendItemSchema,
  RevenueAttributionAggregateSchema,
} from '../components'

const t = initTRPC.create()

export const marketingRouter = t.router({
  getMarketingCampaigns202609: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          ),
          name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          properties: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
              jsonSchemaExamples: [null],
            }),
          ),
          sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CollectionResponseWithTotalPublicCampaignSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingCampaigns202609: t.procedure
    .input(Schema.toStandardSchemaV1(PublicCampaignInputSchema))
    .output(Schema.toStandardSchemaV1(PublicCampaignSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingCampaigns202609AssetTypes: t.procedure
    .output(Schema.toStandardSchemaV1(CollectionResponseStringNoPagingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingCampaigns202609BatchArchive: t.procedure
    .input(Schema.toStandardSchemaV1(BatchInputPublicCampaignDeleteInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingCampaigns202609BatchCreate: t.procedure
    .input(Schema.toStandardSchemaV1(BatchInputPublicCampaignInputSchema))
    .output(Schema.toStandardSchemaV1(BatchResponsePublicCampaignSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingCampaigns202609BatchRead: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          endDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          properties: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
              jsonSchemaExamples: [null],
            }),
          ),
          startDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          inputs: Schema.Array(PublicCampaignReadInputSchema).annotate({
            description:
              'An array of PublicCampaignReadInput objects, each containing the ID of a campaign to be read. This property is required.',
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchResponsePublicCampaignWithAssetsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingCampaigns202609BatchUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(BatchInputPublicCampaignBatchUpdateItemSchema))
    .output(Schema.toStandardSchemaV1(BatchResponsePublicCampaignSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingCampaigns202609Clone: t.procedure
    .input(Schema.toStandardSchemaV1(PublicCampaignCloneInputSchema))
    .output(Schema.toStandardSchemaV1(PublicCampaignCloneResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingCampaigns202609CloneAssetTypes: t.procedure
    .output(Schema.toStandardSchemaV1(CollectionResponseStringNoPagingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingCampaigns202609CloneCampaignGuidStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ campaignGuid: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PublicCampaignCloneResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingCampaigns202609CampaignGuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          campaignGuid: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          endDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          properties: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
              jsonSchemaExamples: [null],
            }),
          ),
          startDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PublicCampaignWithAssetsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMarketingCampaigns202609CampaignGuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ campaignGuid: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMarketingCampaigns202609CampaignGuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          campaignGuid: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          properties: Schema.Record(
            Schema.String,
            Schema.String.annotate({ jsonSchemaExamples: [null] }),
          ).annotate({
            description:
              "An object containing key-value pairs where each key is a property name and each value is a string representing the property's value. This object holds the various attributes of the campaign.",
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PublicCampaignSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingCampaigns202609CampaignGuidAssetsAssetType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assetType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          campaignGuid: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          endDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          startDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CollectionResponsePublicCampaignAssetForwardPagingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMarketingCampaigns202609CampaignGuidAssetsAssetTypeAssetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assetId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          assetType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          campaignGuid: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMarketingCampaigns202609CampaignGuidAssetsAssetTypeAssetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assetId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          assetType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          campaignGuid: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingCampaigns202609CampaignGuidBudget: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          campaignGuid: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          amount: Schema.Number.annotate({
            description: 'The monetary value of the budget item, represented as a number.',
            jsonSchemaExamples: [null],
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A string providing additional details about the budget item.',
              jsonSchemaExamples: [null],
            }),
          ),
          name: Schema.String.annotate({
            description:
              'The name of the budget item. It is a string that identifies the budget item.',
            jsonSchemaExamples: [null],
          }),
          order: Schema.Number.check(Schema.isInt32()).annotate({
            description: 'An integer indicating the order or sequence of the budget item.',
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PublicBudgetItemSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingCampaigns202609CampaignGuidBudgetTotals: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ campaignGuid: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PublicBudgetTotalsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingCampaigns202609CampaignGuidBudgetBudgetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          budgetId: Schema.Union([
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
            .annotate({ jsonSchemaExamples: [null] }),
          campaignGuid: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PublicBudgetItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMarketingCampaigns202609CampaignGuidBudgetBudgetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          budgetId: Schema.Union([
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
            .annotate({ jsonSchemaExamples: [null] }),
          campaignGuid: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          amount: Schema.Number.annotate({
            description: 'The monetary value of the budget item, represented as a number.',
            jsonSchemaExamples: [null],
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A string providing additional details about the budget item.',
              jsonSchemaExamples: [null],
            }),
          ),
          name: Schema.String.annotate({
            description:
              'The name of the budget item. It is a string that identifies the budget item.',
            jsonSchemaExamples: [null],
          }),
          order: Schema.Number.check(Schema.isInt32()).annotate({
            description: 'An integer indicating the order or sequence of the budget item.',
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PublicBudgetItemSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMarketingCampaigns202609CampaignGuidBudgetBudgetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          budgetId: Schema.Union([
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
            .annotate({ jsonSchemaExamples: [null] }),
          campaignGuid: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingCampaigns202609CampaignGuidReportsContactsContactType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          campaignGuid: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          contactType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          endDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          ),
          startDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CollectionResponseContactReferenceForwardPagingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingCampaigns202609CampaignGuidReportsMetrics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          campaignGuid: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          endDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          startDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MetricsCountersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingCampaigns202609CampaignGuidReportsRevenue: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          campaignGuid: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          attributionModel: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: [null] }),
          ),
          endDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          startDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RevenueAttributionAggregateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingCampaigns202609CampaignGuidSpend: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          campaignGuid: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          amount: Schema.Number.annotate({
            description: 'The monetary value of the spend item, represented as a number.',
            jsonSchemaExamples: [null],
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A string providing additional details or context about the spend item.',
              jsonSchemaExamples: [null],
            }),
          ),
          name: Schema.String.annotate({
            description: 'The name of the spend item, represented as a string.',
            jsonSchemaExamples: [null],
          }),
          order: Schema.Number.check(Schema.isInt32()).annotate({
            description:
              'An integer indicating the order or sequence of the spend item within a list.',
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PublicSpendItemSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingCampaigns202609CampaignGuidSpendSpendId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          campaignGuid: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          spendId: Schema.Union([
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
            .annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PublicSpendItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMarketingCampaigns202609CampaignGuidSpendSpendId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          campaignGuid: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          spendId: Schema.Union([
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
            .annotate({ jsonSchemaExamples: [null] }),
          amount: Schema.Number.annotate({
            description: 'The monetary value of the spend item, represented as a number.',
            jsonSchemaExamples: [null],
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A string providing additional details or context about the spend item.',
              jsonSchemaExamples: [null],
            }),
          ),
          name: Schema.String.annotate({
            description: 'The name of the spend item, represented as a string.',
            jsonSchemaExamples: [null],
          }),
          order: Schema.Number.check(Schema.isInt32()).annotate({
            description:
              'An integer indicating the order or sequence of the spend item within a list.',
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PublicSpendItemSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMarketingCampaigns202609CampaignGuidSpendSpendId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          campaignGuid: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          spendId: Schema.Union([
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
            .annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
