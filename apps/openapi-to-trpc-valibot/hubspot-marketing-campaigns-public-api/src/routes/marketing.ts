import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          after: v.pipe(v.string(), v.metadata({ examples: [null] })),
          limit: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [null] }),
          ),
          name: v.pipe(v.string(), v.metadata({ examples: [null] })),
          properties: v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            v.metadata({ examples: [null] }),
          ),
          sort: v.pipe(v.string(), v.metadata({ examples: [null] })),
        }),
      ),
    )
    .output(CollectionResponseWithTotalPublicCampaignSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingCampaigns202609: t.procedure
    .input(PublicCampaignInputSchema)
    .output(PublicCampaignSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingCampaigns202609AssetTypes: t.procedure
    .output(CollectionResponseStringNoPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingCampaigns202609BatchArchive: t.procedure
    .input(BatchInputPublicCampaignDeleteInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingCampaigns202609BatchCreate: t.procedure
    .input(BatchInputPublicCampaignInputSchema)
    .output(BatchResponsePublicCampaignSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingCampaigns202609BatchRead: t.procedure
    .input(
      v.object({
        endDate: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        properties: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            v.metadata({ examples: [null] }),
          ),
        ),
        startDate: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        inputs: v.pipe(
          v.array(PublicCampaignReadInputSchema),
          v.description(
            'An array of PublicCampaignReadInput objects, each containing the ID of a campaign to be read. This property is required.',
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(BatchResponsePublicCampaignWithAssetsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingCampaigns202609BatchUpdate: t.procedure
    .input(BatchInputPublicCampaignBatchUpdateItemSchema)
    .output(BatchResponsePublicCampaignSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingCampaigns202609Clone: t.procedure
    .input(PublicCampaignCloneInputSchema)
    .output(PublicCampaignCloneResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingCampaigns202609CloneAssetTypes: t.procedure
    .output(CollectionResponseStringNoPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingCampaigns202609CloneCampaignGuidStatus: t.procedure
    .input(v.object({ campaignGuid: v.pipe(v.string(), v.metadata({ examples: [null] })) }))
    .output(PublicCampaignCloneResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingCampaigns202609CampaignGuid: t.procedure
    .input(
      v.object({
        campaignGuid: v.pipe(v.string(), v.metadata({ examples: [null] })),
        endDate: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        properties: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            v.metadata({ examples: [null] }),
          ),
        ),
        startDate: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      }),
    )
    .output(PublicCampaignWithAssetsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMarketingCampaigns202609CampaignGuid: t.procedure
    .input(v.object({ campaignGuid: v.pipe(v.string(), v.metadata({ examples: [null] })) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMarketingCampaigns202609CampaignGuid: t.procedure
    .input(
      v.object({
        campaignGuid: v.pipe(v.string(), v.metadata({ examples: [null] })),
        properties: v.pipe(
          v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
          v.description(
            "An object containing key-value pairs where each key is a property name and each value is a string representing the property's value. This object holds the various attributes of the campaign.",
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(PublicCampaignSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingCampaigns202609CampaignGuidAssetsAssetType: t.procedure
    .input(
      v.object({
        assetType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        campaignGuid: v.pipe(v.string(), v.metadata({ examples: [null] })),
        after: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        endDate: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        limit: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        startDate: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      }),
    )
    .output(CollectionResponsePublicCampaignAssetForwardPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMarketingCampaigns202609CampaignGuidAssetsAssetTypeAssetId: t.procedure
    .input(
      v.object({
        assetId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        assetType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        campaignGuid: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMarketingCampaigns202609CampaignGuidAssetsAssetTypeAssetId: t.procedure
    .input(
      v.object({
        assetId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        assetType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        campaignGuid: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingCampaigns202609CampaignGuidBudget: t.procedure
    .input(
      v.object({
        campaignGuid: v.pipe(v.string(), v.metadata({ examples: [null] })),
        amount: v.pipe(
          v.number(),
          v.description('The monetary value of the budget item, represented as a number.'),
          v.metadata({ examples: [null] }),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('A string providing additional details about the budget item.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The name of the budget item. It is a string that identifies the budget item.',
          ),
          v.metadata({ examples: [null] }),
        ),
        order: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer indicating the order or sequence of the budget item.'),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(PublicBudgetItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingCampaigns202609CampaignGuidBudgetTotals: t.procedure
    .input(v.object({ campaignGuid: v.pipe(v.string(), v.metadata({ examples: [null] })) }))
    .output(PublicBudgetTotalsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingCampaigns202609CampaignGuidBudgetBudgetId: t.procedure
    .input(
      v.object({
        budgetId: v.pipe(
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
          v.metadata({ examples: [null] }),
        ),
        campaignGuid: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    )
    .output(PublicBudgetItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMarketingCampaigns202609CampaignGuidBudgetBudgetId: t.procedure
    .input(
      v.object({
        budgetId: v.pipe(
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
          v.metadata({ examples: [null] }),
        ),
        campaignGuid: v.pipe(v.string(), v.metadata({ examples: [null] })),
        amount: v.pipe(
          v.number(),
          v.description('The monetary value of the budget item, represented as a number.'),
          v.metadata({ examples: [null] }),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('A string providing additional details about the budget item.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The name of the budget item. It is a string that identifies the budget item.',
          ),
          v.metadata({ examples: [null] }),
        ),
        order: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer indicating the order or sequence of the budget item.'),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(PublicBudgetItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMarketingCampaigns202609CampaignGuidBudgetBudgetId: t.procedure
    .input(
      v.object({
        budgetId: v.pipe(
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
          v.metadata({ examples: [null] }),
        ),
        campaignGuid: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingCampaigns202609CampaignGuidReportsContactsContactType: t.procedure
    .input(
      v.object({
        campaignGuid: v.pipe(v.string(), v.metadata({ examples: [null] })),
        contactType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        after: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        endDate: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [null] }),
          ),
        ),
        startDate: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      }),
    )
    .output(CollectionResponseContactReferenceForwardPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingCampaigns202609CampaignGuidReportsMetrics: t.procedure
    .input(
      v.object({
        campaignGuid: v.pipe(v.string(), v.metadata({ examples: [null] })),
        endDate: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        startDate: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      }),
    )
    .output(MetricsCountersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingCampaigns202609CampaignGuidReportsRevenue: t.procedure
    .input(
      v.object({
        campaignGuid: v.pipe(v.string(), v.metadata({ examples: [null] })),
        attributionModel: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        endDate: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        startDate: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      }),
    )
    .output(RevenueAttributionAggregateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingCampaigns202609CampaignGuidSpend: t.procedure
    .input(
      v.object({
        campaignGuid: v.pipe(v.string(), v.metadata({ examples: [null] })),
        amount: v.pipe(
          v.number(),
          v.description('The monetary value of the spend item, represented as a number.'),
          v.metadata({ examples: [null] }),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('A string providing additional details or context about the spend item.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the spend item, represented as a string.'),
          v.metadata({ examples: [null] }),
        ),
        order: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'An integer indicating the order or sequence of the spend item within a list.',
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(PublicSpendItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingCampaigns202609CampaignGuidSpendSpendId: t.procedure
    .input(
      v.object({
        campaignGuid: v.pipe(v.string(), v.metadata({ examples: [null] })),
        spendId: v.pipe(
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
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(PublicSpendItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMarketingCampaigns202609CampaignGuidSpendSpendId: t.procedure
    .input(
      v.object({
        campaignGuid: v.pipe(v.string(), v.metadata({ examples: [null] })),
        spendId: v.pipe(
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
          v.metadata({ examples: [null] }),
        ),
        amount: v.pipe(
          v.number(),
          v.description('The monetary value of the spend item, represented as a number.'),
          v.metadata({ examples: [null] }),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('A string providing additional details or context about the spend item.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the spend item, represented as a string.'),
          v.metadata({ examples: [null] }),
        ),
        order: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'An integer indicating the order or sequence of the spend item within a list.',
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(PublicSpendItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMarketingCampaigns202609CampaignGuidSpendSpendId: t.procedure
    .input(
      v.object({
        campaignGuid: v.pipe(v.string(), v.metadata({ examples: [null] })),
        spendId: v.pipe(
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
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
