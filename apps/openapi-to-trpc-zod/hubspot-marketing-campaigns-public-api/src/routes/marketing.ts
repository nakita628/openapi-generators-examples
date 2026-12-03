import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .int32()
          .meta({ examples: [null] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        properties: z
          .array(z.string().meta({ examples: [null] }))
          .meta({ examples: [null] })
          .exactOptional(),
        sort: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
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
      z.object({
        endDate: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        properties: z
          .array(z.string().meta({ examples: [null] }))
          .meta({ examples: [null] })
          .exactOptional(),
        startDate: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        inputs: z
          .array(PublicCampaignReadInputSchema)
          .meta({
            description:
              'An array of PublicCampaignReadInput objects, each containing the ID of a campaign to be read. This property is required.',
            examples: [null],
          }),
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
    .input(z.object({ campaignGuid: z.string().meta({ examples: [null] }) }))
    .output(PublicCampaignCloneResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingCampaigns202609CampaignGuid: t.procedure
    .input(
      z.object({
        campaignGuid: z.string().meta({ examples: [null] }),
        endDate: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        properties: z
          .array(z.string().meta({ examples: [null] }))
          .meta({ examples: [null] })
          .exactOptional(),
        startDate: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(PublicCampaignWithAssetsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMarketingCampaigns202609CampaignGuid: t.procedure
    .input(z.object({ campaignGuid: z.string().meta({ examples: [null] }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMarketingCampaigns202609CampaignGuid: t.procedure
    .input(
      z.object({
        campaignGuid: z.string().meta({ examples: [null] }),
        properties: z
          .record(z.string(), z.string().meta({ examples: [null] }))
          .meta({
            description:
              "An object containing key-value pairs where each key is a property name and each value is a string representing the property's value. This object holds the various attributes of the campaign.",
            examples: [null],
          }),
      }),
    )
    .output(PublicCampaignSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingCampaigns202609CampaignGuidAssetsAssetType: t.procedure
    .input(
      z.object({
        assetType: z.string().meta({ examples: [null] }),
        campaignGuid: z.string().meta({ examples: [null] }),
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        endDate: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        startDate: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(CollectionResponsePublicCampaignAssetForwardPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMarketingCampaigns202609CampaignGuidAssetsAssetTypeAssetId: t.procedure
    .input(
      z.object({
        assetId: z.string().meta({ examples: [null] }),
        assetType: z.string().meta({ examples: [null] }),
        campaignGuid: z.string().meta({ examples: [null] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMarketingCampaigns202609CampaignGuidAssetsAssetTypeAssetId: t.procedure
    .input(
      z.object({
        assetId: z.string().meta({ examples: [null] }),
        assetType: z.string().meta({ examples: [null] }),
        campaignGuid: z.string().meta({ examples: [null] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingCampaigns202609CampaignGuidBudget: t.procedure
    .input(
      z.object({
        campaignGuid: z.string().meta({ examples: [null] }),
        amount: z
          .number()
          .meta({
            description: 'The monetary value of the budget item, represented as a number.',
            examples: [null],
          }),
        description: z
          .string()
          .meta({
            description: 'A string providing additional details about the budget item.',
            examples: [null],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'The name of the budget item. It is a string that identifies the budget item.',
            examples: [null],
          }),
        order: z
          .int32()
          .meta({
            description: 'An integer indicating the order or sequence of the budget item.',
            examples: [null],
          }),
      }),
    )
    .output(PublicBudgetItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingCampaigns202609CampaignGuidBudgetTotals: t.procedure
    .input(z.object({ campaignGuid: z.string().meta({ examples: [null] }) }))
    .output(PublicBudgetTotalsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingCampaigns202609CampaignGuidBudgetBudgetId: t.procedure
    .input(
      z.object({
        budgetId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] }),
        campaignGuid: z.string().meta({ examples: [null] }),
      }),
    )
    .output(PublicBudgetItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMarketingCampaigns202609CampaignGuidBudgetBudgetId: t.procedure
    .input(
      z.object({
        budgetId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] }),
        campaignGuid: z.string().meta({ examples: [null] }),
        amount: z
          .number()
          .meta({
            description: 'The monetary value of the budget item, represented as a number.',
            examples: [null],
          }),
        description: z
          .string()
          .meta({
            description: 'A string providing additional details about the budget item.',
            examples: [null],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'The name of the budget item. It is a string that identifies the budget item.',
            examples: [null],
          }),
        order: z
          .int32()
          .meta({
            description: 'An integer indicating the order or sequence of the budget item.',
            examples: [null],
          }),
      }),
    )
    .output(PublicBudgetItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMarketingCampaigns202609CampaignGuidBudgetBudgetId: t.procedure
    .input(
      z.object({
        budgetId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] }),
        campaignGuid: z.string().meta({ examples: [null] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingCampaigns202609CampaignGuidReportsContactsContactType: t.procedure
    .input(
      z.object({
        campaignGuid: z.string().meta({ examples: [null] }),
        contactType: z.string().meta({ examples: [null] }),
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        endDate: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .int32()
          .meta({ examples: [null] })
          .exactOptional(),
        startDate: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(CollectionResponseContactReferenceForwardPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingCampaigns202609CampaignGuidReportsMetrics: t.procedure
    .input(
      z.object({
        campaignGuid: z.string().meta({ examples: [null] }),
        endDate: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        startDate: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(MetricsCountersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingCampaigns202609CampaignGuidReportsRevenue: t.procedure
    .input(
      z.object({
        campaignGuid: z.string().meta({ examples: [null] }),
        attributionModel: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        endDate: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        startDate: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(RevenueAttributionAggregateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingCampaigns202609CampaignGuidSpend: t.procedure
    .input(
      z.object({
        campaignGuid: z.string().meta({ examples: [null] }),
        amount: z
          .number()
          .meta({
            description: 'The monetary value of the spend item, represented as a number.',
            examples: [null],
          }),
        description: z
          .string()
          .meta({
            description: 'A string providing additional details or context about the spend item.',
            examples: [null],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'The name of the spend item, represented as a string.',
            examples: [null],
          }),
        order: z
          .int32()
          .meta({
            description:
              'An integer indicating the order or sequence of the spend item within a list.',
            examples: [null],
          }),
      }),
    )
    .output(PublicSpendItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingCampaigns202609CampaignGuidSpendSpendId: t.procedure
    .input(
      z.object({
        campaignGuid: z.string().meta({ examples: [null] }),
        spendId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    )
    .output(PublicSpendItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMarketingCampaigns202609CampaignGuidSpendSpendId: t.procedure
    .input(
      z.object({
        campaignGuid: z.string().meta({ examples: [null] }),
        spendId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] }),
        amount: z
          .number()
          .meta({
            description: 'The monetary value of the spend item, represented as a number.',
            examples: [null],
          }),
        description: z
          .string()
          .meta({
            description: 'A string providing additional details or context about the spend item.',
            examples: [null],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'The name of the spend item, represented as a string.',
            examples: [null],
          }),
        order: z
          .int32()
          .meta({
            description:
              'An integer indicating the order or sequence of the spend item within a list.',
            examples: [null],
          }),
      }),
    )
    .output(PublicSpendItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMarketingCampaigns202609CampaignGuidSpendSpendId: t.procedure
    .input(
      z.object({
        campaignGuid: z.string().meta({ examples: [null] }),
        spendId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
