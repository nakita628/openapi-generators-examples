import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  SortSchema,
  StockAdjustmentSchema,
  StockAuctionFeedSchema,
  StockAuctionsRespSchema,
  StockAuctionsRespSingleSchema,
  StockBarsRespSchema,
  StockBarsRespSingleSchema,
  StockConditionsSchema,
  StockExchangesSchema,
  StockHistoricalFeedSchema,
  StockLatestBarsRespSchema,
  StockLatestBarsRespSingleSchema,
  StockLatestFeedSchema,
  StockLatestQuotesRespSchema,
  StockLatestQuotesRespSingleSchema,
  StockLatestTradesRespSchema,
  StockLatestTradesRespSingleSchema,
  StockQuotesRespSchema,
  StockQuotesRespSingleSchema,
  StockSnapshotsRespSchema,
  StockSnapshotsRespSingleSchema,
  StockTradesRespSchema,
  StockTradesRespSingleSchema,
} from '../components'

const t = initTRPC.create()

export const v2Router = t.router({
  getV2StocksSymbolAuctions: t.procedure
    .input(
      z.object({
        symbol: z.string(),
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        limit: z.int().min(1).max(10000).default(1000).exactOptional(),
        asof: z.string().exactOptional(),
        feed: StockAuctionFeedSchema.exactOptional(),
        currency: z.string().exactOptional(),
        page_token: z.string().exactOptional(),
        sort: z.intersection(SortSchema, z.string()).exactOptional(),
      }),
    )
    .output(StockAuctionsRespSingleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2StocksSymbolBars: t.procedure
    .input(
      z.object({
        symbol: z.string(),
        timeframe: z.string(),
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        limit: z.int().min(1).max(10000).default(1000).exactOptional(),
        adjustment: z.array(StockAdjustmentSchema).min(1).default(['raw']).exactOptional(),
        asof: z.string().exactOptional(),
        feed: StockHistoricalFeedSchema.exactOptional(),
        currency: z.string().exactOptional(),
        page_token: z.string().exactOptional(),
        sort: z.intersection(SortSchema, z.string()).exactOptional(),
      }),
    )
    .output(StockBarsRespSingleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2StocksSymbolBarsLatest: t.procedure
    .input(
      z.object({
        symbol: z.string(),
        feed: StockLatestFeedSchema.exactOptional(),
        currency: z.string().exactOptional(),
      }),
    )
    .output(StockLatestBarsRespSingleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2StocksSymbolQuotes: t.procedure
    .input(
      z.object({
        symbol: z.string(),
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        limit: z.int().min(1).max(10000).default(1000).exactOptional(),
        asof: z.string().exactOptional(),
        feed: StockHistoricalFeedSchema.exactOptional(),
        currency: z.string().exactOptional(),
        page_token: z.string().exactOptional(),
        sort: z.intersection(SortSchema, z.string()).exactOptional(),
      }),
    )
    .output(StockQuotesRespSingleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2StocksSymbolQuotesLatest: t.procedure
    .input(
      z.object({
        symbol: z.string(),
        feed: StockLatestFeedSchema.exactOptional(),
        currency: z.string().exactOptional(),
      }),
    )
    .output(StockLatestQuotesRespSingleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2StocksSymbolSnapshot: t.procedure
    .input(
      z.object({
        symbol: z.string(),
        feed: StockLatestFeedSchema.exactOptional(),
        currency: z.string().exactOptional(),
      }),
    )
    .output(StockSnapshotsRespSingleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2StocksSymbolTrades: t.procedure
    .input(
      z.object({
        symbol: z.string(),
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        limit: z.int().min(1).max(10000).default(1000).exactOptional(),
        asof: z.string().exactOptional(),
        feed: StockHistoricalFeedSchema.exactOptional(),
        currency: z.string().exactOptional(),
        page_token: z.string().exactOptional(),
        sort: z.intersection(SortSchema, z.string()).exactOptional(),
      }),
    )
    .output(StockTradesRespSingleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2StocksSymbolTradesLatest: t.procedure
    .input(
      z.object({
        symbol: z.string(),
        feed: StockLatestFeedSchema.exactOptional(),
        currency: z.string().exactOptional(),
      }),
    )
    .output(StockLatestTradesRespSingleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2StocksAuctions: t.procedure
    .input(
      z.object({
        symbols: z.string(),
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        limit: z.int().min(1).max(10000).default(1000).exactOptional(),
        asof: z.string().exactOptional(),
        feed: StockAuctionFeedSchema.exactOptional(),
        currency: z.string().exactOptional(),
        page_token: z.string().exactOptional(),
        sort: z.intersection(SortSchema, z.string()).exactOptional(),
      }),
    )
    .output(StockAuctionsRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2StocksBars: t.procedure
    .input(
      z.object({
        symbols: z.string(),
        timeframe: z.string(),
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        limit: z.int().min(1).max(10000).default(1000).exactOptional(),
        adjustment: z.array(StockAdjustmentSchema).min(1).default(['raw']).exactOptional(),
        asof: z.string().exactOptional(),
        feed: StockHistoricalFeedSchema.exactOptional(),
        currency: z.string().exactOptional(),
        page_token: z.string().exactOptional(),
        sort: z.intersection(SortSchema, z.string()).exactOptional(),
      }),
    )
    .output(StockBarsRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2StocksBarsLatest: t.procedure
    .input(
      z.object({
        symbols: z.string(),
        feed: StockLatestFeedSchema.exactOptional(),
        currency: z.string().exactOptional(),
      }),
    )
    .output(StockLatestBarsRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2StocksMetaConditionsTicktype: t.procedure
    .input(z.object({ ticktype: z.enum(['trade', 'quote']), tape: z.enum(['A', 'B', 'C']) }))
    .output(StockConditionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2StocksMetaExchanges: t.procedure.output(StockExchangesSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2StocksQuotes: t.procedure
    .input(
      z.object({
        symbols: z.string(),
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        limit: z.int().min(1).max(10000).default(1000).exactOptional(),
        asof: z.string().exactOptional(),
        feed: StockHistoricalFeedSchema.exactOptional(),
        currency: z.string().exactOptional(),
        page_token: z.string().exactOptional(),
        sort: z.intersection(SortSchema, z.string()).exactOptional(),
      }),
    )
    .output(StockQuotesRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2StocksQuotesLatest: t.procedure
    .input(
      z.object({
        symbols: z.string(),
        feed: StockLatestFeedSchema.exactOptional(),
        currency: z.string().exactOptional(),
      }),
    )
    .output(StockLatestQuotesRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2StocksSnapshots: t.procedure
    .input(
      z.object({
        symbols: z.string(),
        feed: StockLatestFeedSchema.exactOptional(),
        currency: z.string().exactOptional(),
      }),
    )
    .output(StockSnapshotsRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2StocksTrades: t.procedure
    .input(
      z.object({
        symbols: z.string(),
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        limit: z.int().min(1).max(10000).default(1000).exactOptional(),
        asof: z.string().exactOptional(),
        feed: StockHistoricalFeedSchema.exactOptional(),
        currency: z.string().exactOptional(),
        page_token: z.string().exactOptional(),
        sort: z.intersection(SortSchema, z.string()).exactOptional(),
      }),
    )
    .output(StockTradesRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2StocksTradesLatest: t.procedure
    .input(
      z.object({
        symbols: z.string(),
        feed: StockLatestFeedSchema.exactOptional(),
        currency: z.string().exactOptional(),
      }),
    )
    .output(StockLatestTradesRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
