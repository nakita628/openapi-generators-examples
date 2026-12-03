import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CryptoBarsRespSchema,
  CryptoHistoricalLocSchema,
  CryptoLatestBarsRespSchema,
  CryptoLatestLocSchema,
  CryptoLatestOrderbooksRespSchema,
  CryptoLatestQuotesRespSchema,
  CryptoLatestTradesRespSchema,
  CryptoQuotesRespSchema,
  CryptoSnapshotsRespSchema,
  CryptoTradesRespSchema,
  SortSchema,
} from '../components'

export const getV1beta3CryptoLocBars = os
  .route({
    method: 'GET',
    path: '/v1beta3/crypto/{loc}/bars',
    tags: ['Crypto'],
    summary: 'Historical bars',
    description:
      'The crypto bars API provides historical aggregates for a list of crypto symbols between the specified dates.\n',
  })
  .input(
    z.object({
      loc: CryptoHistoricalLocSchema,
      symbols: z.string(),
      timeframe: z.string(),
      start: z.iso.datetime({ offset: true }).exactOptional(),
      end: z.iso.datetime({ offset: true }).exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(10000),
        )
        .default(1000)
        .exactOptional(),
      page_token: z.string().exactOptional(),
      sort: z.intersection(SortSchema, z.string()).exactOptional(),
    }),
  )
  .output(CryptoBarsRespSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta3CryptoLocLatestBars = os
  .route({
    method: 'GET',
    path: '/v1beta3/crypto/{loc}/latest/bars',
    tags: ['Crypto'],
    summary: 'Latest bars',
    description:
      'The latest multi-bars endpoint returns the latest minute-aggregated historical bar data for each of the crypto symbols provided.\n',
  })
  .input(z.object({ loc: CryptoLatestLocSchema, symbols: z.string() }))
  .output(CryptoLatestBarsRespSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta3CryptoLocLatestOrderbooks = os
  .route({
    method: 'GET',
    path: '/v1beta3/crypto/{loc}/latest/orderbooks',
    tags: ['Crypto'],
    summary: 'Latest orderbook',
    description:
      'The latest orderbook endpoint returns the latest bid and ask orderbook for the crypto symbols provided.\n',
  })
  .input(z.object({ loc: CryptoLatestLocSchema, symbols: z.string() }))
  .output(CryptoLatestOrderbooksRespSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta3CryptoLocLatestQuotes = os
  .route({
    method: 'GET',
    path: '/v1beta3/crypto/{loc}/latest/quotes',
    tags: ['Crypto'],
    summary: 'Latest quotes',
    description:
      'The latest quotes endpoint returns the latest bid and ask prices for the crypto symbols provided.\n',
  })
  .input(z.object({ loc: CryptoLatestLocSchema, symbols: z.string() }))
  .output(CryptoLatestQuotesRespSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta3CryptoLocLatestTrades = os
  .route({
    method: 'GET',
    path: '/v1beta3/crypto/{loc}/latest/trades',
    tags: ['Crypto'],
    summary: 'Latest trades',
    description:
      'The latest trades endpoint returns the latest trade data for the crypto symbols provided.\n',
  })
  .input(z.object({ loc: CryptoLatestLocSchema, symbols: z.string() }))
  .output(CryptoLatestTradesRespSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta3CryptoLocQuotes = os
  .route({
    method: 'GET',
    path: '/v1beta3/crypto/{loc}/quotes',
    tags: ['Crypto'],
    summary: 'Historical quotes',
    description:
      'The crypto quotes API provides historical quote data for a list of crypto symbols between the specified dates.\nThe oldest date to retrieve historical quotes of us-1 location is 14th October, 2025 12AM UTC.',
  })
  .input(
    z.object({
      loc: CryptoHistoricalLocSchema,
      symbols: z.string(),
      start: z.iso.datetime({ offset: true }).exactOptional(),
      end: z.iso.datetime({ offset: true }).exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(10000),
        )
        .default(1000)
        .exactOptional(),
      page_token: z.string().exactOptional(),
      sort: z.intersection(SortSchema, z.string()).exactOptional(),
    }),
  )
  .output(CryptoQuotesRespSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta3CryptoLocSnapshots = os
  .route({
    method: 'GET',
    path: '/v1beta3/crypto/{loc}/snapshots',
    tags: ['Crypto'],
    summary: 'Snapshots',
    description:
      'The snapshots endpoint returns the latest trade, latest quote, latest minute bar, latest daily bar, and previous daily bar data for crypto symbols.\n',
  })
  .input(z.object({ loc: CryptoLatestLocSchema, symbols: z.string() }))
  .output(CryptoSnapshotsRespSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta3CryptoLocTrades = os
  .route({
    method: 'GET',
    path: '/v1beta3/crypto/{loc}/trades',
    tags: ['Crypto'],
    summary: 'Historical trades',
    description:
      'The crypto trades API provides historical trade data for a list of crypto symbols between the specified dates.\n',
  })
  .input(
    z.object({
      loc: CryptoHistoricalLocSchema,
      symbols: z.string(),
      start: z.iso.datetime({ offset: true }).exactOptional(),
      end: z.iso.datetime({ offset: true }).exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(10000),
        )
        .default(1000)
        .exactOptional(),
      page_token: z.string().exactOptional(),
      sort: z.intersection(SortSchema, z.string()).exactOptional(),
    }),
  )
  .output(CryptoTradesRespSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
