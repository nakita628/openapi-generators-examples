import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CorporateActionEventTypeSchema,
  EventIdSchema,
  FixedIncomeLatestPricesRespSchema,
  FixedIncomeLatestQuotesRespSchema,
  MarketTypeSchema,
  MostActivesRespSchema,
  MoversRespSchema,
  NewsRespSchema,
  OptionBarsRespSchema,
  OptionConditionsSchema,
  OptionExchangesSchema,
  OptionFeedSchema,
  OptionLatestQuotesRespSchema,
  OptionLatestTradesRespSchema,
  OptionSnapshotsRespSchema,
  OptionTradesRespSchema,
  SortSchema,
} from '../components'

const t = initTRPC.create()

export const v1beta1Router = t.router({
  getV1beta1EventsCorporateActions: t.procedure
    .input(
      z.object({
        type: z.array(CorporateActionEventTypeSchema).exactOptional(),
        region: z.enum(['all', 'us', 'non_us']).default('all').exactOptional(),
        since: z.iso.datetime({ offset: true }).exactOptional(),
        until: z.iso.datetime({ offset: true }).exactOptional(),
        since_id: EventIdSchema.exactOptional(),
        until_id: EventIdSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1FixedIncomeLatestPrices: t.procedure
    .input(z.object({ isins: z.string() }))
    .output(FixedIncomeLatestPricesRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1FixedIncomeLatestQuotes: t.procedure
    .input(z.object({ isins: z.string(), trade_size: z.int32().exactOptional() }))
    .output(FixedIncomeLatestQuotesRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1LogosSymbol: t.procedure
    .input(z.object({ symbol: z.string(), placeholder: z.boolean().default(true).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1News: t.procedure
    .input(
      z.object({
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        symbols: z
          .string()
          .meta({ examples: ['AAPL,TSLA,BTCUSD'] })
          .exactOptional(),
        limit: z.int().min(1).max(50).exactOptional(),
        include_content: z.boolean().exactOptional(),
        exclude_contentless: z.boolean().exactOptional(),
        page_token: z.string().exactOptional(),
      }),
    )
    .output(NewsRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1OptionsBars: t.procedure
    .input(
      z.object({
        symbols: z.string(),
        timeframe: z.string(),
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        limit: z.int().min(1).max(10000).default(1000).exactOptional(),
        page_token: z.string().exactOptional(),
        sort: z.intersection(SortSchema, z.string()).exactOptional(),
      }),
    )
    .output(OptionBarsRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1OptionsMetaConditionsTicktype: t.procedure
    .input(z.object({ ticktype: z.enum(['trade', 'quote']) }))
    .output(OptionConditionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1OptionsMetaExchanges: t.procedure.output(OptionExchangesSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1beta1OptionsQuotesLatest: t.procedure
    .input(z.object({ symbols: z.string(), feed: OptionFeedSchema.exactOptional() }))
    .output(OptionLatestQuotesRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1OptionsSnapshots: t.procedure
    .input(
      z.object({
        symbols: z.string(),
        feed: OptionFeedSchema.exactOptional(),
        updated_since: z.iso.datetime({ offset: true }).exactOptional(),
        limit: z.int().min(1).max(1000).default(100).exactOptional(),
        page_token: z.string().exactOptional(),
      }),
    )
    .output(OptionSnapshotsRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1OptionsSnapshotsUnderlyingSymbol: t.procedure
    .input(
      z.object({
        underlying_symbol: z.string(),
        feed: OptionFeedSchema.exactOptional(),
        limit: z.int().min(1).max(1000).default(100).exactOptional(),
        updated_since: z.iso.datetime({ offset: true }).exactOptional(),
        page_token: z.string().exactOptional(),
        type: z.enum(['call', 'put']).exactOptional(),
        strike_price_gte: z.number().exactOptional(),
        strike_price_lte: z.number().exactOptional(),
        expiration_date: z.iso.date().exactOptional(),
        expiration_date_gte: z.iso.date().exactOptional(),
        expiration_date_lte: z.iso.date().exactOptional(),
        root_symbol: z.string().exactOptional(),
      }),
    )
    .output(OptionSnapshotsRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1OptionsTrades: t.procedure
    .input(
      z.object({
        symbols: z.string(),
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        limit: z.int().min(1).max(10000).default(1000).exactOptional(),
        page_token: z.string().exactOptional(),
        sort: z.intersection(SortSchema, z.string()).exactOptional(),
      }),
    )
    .output(OptionTradesRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1OptionsTradesLatest: t.procedure
    .input(z.object({ symbols: z.string(), feed: OptionFeedSchema.exactOptional() }))
    .output(OptionLatestTradesRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ScreenerMarketTypeMovers: t.procedure
    .input(
      z.object({
        market_type: MarketTypeSchema,
        top: z.int32().min(1).max(50).default(10).exactOptional(),
      }),
    )
    .output(MoversRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ScreenerStocksMostActives: t.procedure
    .input(
      z.object({
        by: z.enum(['volume', 'trades']).default('volume').exactOptional(),
        top: z.int32().min(1).max(100).default(10).exactOptional(),
      }),
    )
    .output(MostActivesRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
