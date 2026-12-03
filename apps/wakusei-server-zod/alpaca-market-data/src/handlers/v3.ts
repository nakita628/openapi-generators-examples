import { os } from '@orpc/server'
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

export const getV3StocksFeedBars = os
  .route({
    method: 'GET',
    path: '/v3/stocks/{feed}/bars',
    tags: ['Stock v3'],
    summary: 'Historical bars',
    description:
      "The historical bars API provides aggregates for a list of symbols between the specified times.\n\nBars are not adjusted after splits or dividends. Symbol mapping is also not supported: in case of a name change the symbol active at the time must be used. Bars may include prints that were later corrected or cancelled. Corrections and cancel/error events are not applied.\n\nDaily, weekly and monthly bars start at midnight in the market's time zone. Weekly bars start on the market's first trading day of the week.\n\nThe bars of each symbol are sorted by timestamp. The order of symbols is not guaranteed. Continue with `next_page_token`.\n",
  })
  .input(
    z.object({
      feed: StockV3HistoricalFeedSchema,
      symbols: z.string(),
      timeframe: z.string(),
      start: z.union([z.iso.datetime({ offset: true }), z.iso.date()]),
      end: z.union([z.iso.datetime({ offset: true }), z.iso.date()]).exactOptional(),
      sort: z.intersection(SortSchema, z.string()).exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(10000),
        )
        .default(1000)
        .exactOptional(),
      page_token: z.string().exactOptional(),
    }),
  )
  .output(StockV3BarsRespSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3StocksFeedLatestBars = os
  .route({
    method: 'GET',
    path: '/v3/stocks/{feed}/latest/bars',
    tags: ['Stock v3'],
    summary: 'Latest bars',
    description:
      'The latest bars endpoint provides the latest minute bar for the given symbols.\n\nBars are not adjusted after splits or dividends. Symbol mapping is also not supported: in case of a name change the symbol active at the time must be used. Latest bars may include prints that were later corrected or cancelled. Corrections and cancel/error events are not applied.\n',
  })
  .input(z.object({ feed: StockV3LatestFeedSchema, symbols: z.string() }))
  .output(StockV3LatestBarsRespSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3StocksFeedLatestQuotes = os
  .route({
    method: 'GET',
    path: '/v3/stocks/{feed}/latest/quotes',
    tags: ['Stock v3'],
    summary: 'Latest quotes',
    description:
      'The latest quotes endpoint provides the latest best bid and ask prices for the given symbols.\n',
  })
  .input(z.object({ feed: StockV3LatestFeedSchema, symbols: z.string() }))
  .output(StockV3LatestQuotesRespSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3StocksFeedLatestTrades = os
  .route({
    method: 'GET',
    path: '/v3/stocks/{feed}/latest/trades',
    tags: ['Stock v3'],
    summary: 'Latest trades',
    description: 'The latest trades endpoint provides the latest trade for the given symbols.\n',
  })
  .input(z.object({ feed: StockV3LatestFeedSchema, symbols: z.string() }))
  .output(StockV3LatestTradesRespSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3StocksFeedQuotes = os
  .route({
    method: 'GET',
    path: '/v3/stocks/{feed}/quotes',
    tags: ['Stock v3'],
    summary: 'Historical quotes',
    description:
      'The historical quotes API provides quote data for a list of symbols between the specified times.\n\nThe quotes of each symbol are sorted by timestamp. The order of symbols is not guaranteed. Continue with `next_page_token`.\n',
  })
  .input(
    z.object({
      feed: StockV3HistoricalFeedSchema,
      symbols: z.string(),
      start: z.union([z.iso.datetime({ offset: true }), z.iso.date()]),
      end: z.union([z.iso.datetime({ offset: true }), z.iso.date()]).exactOptional(),
      sort: z.intersection(SortSchema, z.string()).exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(10000),
        )
        .default(1000)
        .exactOptional(),
      page_token: z.string().exactOptional(),
    }),
  )
  .output(StockV3QuotesRespSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3StocksFeedSnapshots = os
  .route({
    method: 'GET',
    path: '/v3/stocks/{feed}/snapshots',
    tags: ['Stock v3'],
    summary: 'Snapshots',
    description:
      'The snapshot endpoint provides the latest trade, latest quote, minute bar, daily bar, and previous daily bar for each requested symbol.\n\nBars are not adjusted after splits or dividends. Symbol mapping is also not supported: in case of a name change the symbol active at the time must be used. Trades, bars, and snapshots may include prints that were later corrected or cancelled. Corrections and cancel/error events are not applied.\n',
  })
  .input(z.object({ feed: StockV3LatestFeedSchema, symbols: z.string() }))
  .output(StockV3SnapshotsRespSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3StocksFeedTrades = os
  .route({
    method: 'GET',
    path: '/v3/stocks/{feed}/trades',
    tags: ['Stock v3'],
    summary: 'Historical trades',
    description:
      'The historical trades API provides trade data for a list of symbols between the specified times.\n\nThe trades of each symbol are sorted by timestamp. The order of symbols is not guaranteed. A page can contain one symbol when that symbol fills `page_size`. Continue with `next_page_token`.\n',
  })
  .input(
    z.object({
      feed: StockV3HistoricalFeedSchema,
      symbols: z.string(),
      start: z.union([z.iso.datetime({ offset: true }), z.iso.date()]),
      end: z.union([z.iso.datetime({ offset: true }), z.iso.date()]).exactOptional(),
      sort: z.intersection(SortSchema, z.string()).exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(10000),
        )
        .default(1000)
        .exactOptional(),
      page_token: z.string().exactOptional(),
    }),
  )
  .output(StockV3TradesRespSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
