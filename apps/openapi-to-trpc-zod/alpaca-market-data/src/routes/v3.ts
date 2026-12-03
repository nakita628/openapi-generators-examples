import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  SortSchema,
  StockV3BarsRespSchema,
  StockV3HistoricalFeedSchema,
  StockV3LatestBarsRespSchema,
  StockV3LatestFeedSchema,
  StockV3LatestQuotesRespSchema,
  StockV3LatestTradesRespSchema,
  StockV3QuotesRespSchema,
  StockV3SnapshotsRespSchema,
  StockV3TradesRespSchema,
} from '../components'

const t = initTRPC.create()

export const v3Router = t.router({
  getV3StocksFeedBars: t.procedure
    .input(
      z.object({
        feed: StockV3HistoricalFeedSchema,
        symbols: z.string(),
        timeframe: z.string(),
        start: z.union([z.iso.datetime({ offset: true }), z.iso.date()]),
        end: z.union([z.iso.datetime({ offset: true }), z.iso.date()]).exactOptional(),
        sort: z.intersection(SortSchema, z.string()).exactOptional(),
        page_size: z.int().min(1).max(10000).default(1000).exactOptional(),
        page_token: z.string().exactOptional(),
      }),
    )
    .output(StockV3BarsRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3StocksFeedLatestBars: t.procedure
    .input(z.object({ feed: StockV3LatestFeedSchema, symbols: z.string() }))
    .output(StockV3LatestBarsRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3StocksFeedLatestQuotes: t.procedure
    .input(z.object({ feed: StockV3LatestFeedSchema, symbols: z.string() }))
    .output(StockV3LatestQuotesRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3StocksFeedLatestTrades: t.procedure
    .input(z.object({ feed: StockV3LatestFeedSchema, symbols: z.string() }))
    .output(StockV3LatestTradesRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3StocksFeedQuotes: t.procedure
    .input(
      z.object({
        feed: StockV3HistoricalFeedSchema,
        symbols: z.string(),
        start: z.union([z.iso.datetime({ offset: true }), z.iso.date()]),
        end: z.union([z.iso.datetime({ offset: true }), z.iso.date()]).exactOptional(),
        sort: z.intersection(SortSchema, z.string()).exactOptional(),
        page_size: z.int().min(1).max(10000).default(1000).exactOptional(),
        page_token: z.string().exactOptional(),
      }),
    )
    .output(StockV3QuotesRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3StocksFeedSnapshots: t.procedure
    .input(z.object({ feed: StockV3LatestFeedSchema, symbols: z.string() }))
    .output(StockV3SnapshotsRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3StocksFeedTrades: t.procedure
    .input(
      z.object({
        feed: StockV3HistoricalFeedSchema,
        symbols: z.string(),
        start: z.union([z.iso.datetime({ offset: true }), z.iso.date()]),
        end: z.union([z.iso.datetime({ offset: true }), z.iso.date()]).exactOptional(),
        sort: z.intersection(SortSchema, z.string()).exactOptional(),
        page_size: z.int().min(1).max(10000).default(1000).exactOptional(),
        page_token: z.string().exactOptional(),
      }),
    )
    .output(StockV3TradesRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
