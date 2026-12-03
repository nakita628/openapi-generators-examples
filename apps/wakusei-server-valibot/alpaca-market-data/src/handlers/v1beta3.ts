import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      loc: CryptoHistoricalLocSchema,
      symbols: v.string(),
      timeframe: v.string(),
      start: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      end: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 10000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(10000),
            ),
            '1000',
          ),
          v.metadata({ default: 1000 }),
        ),
      ),
      page_token: v.optional(v.string()),
      sort: v.optional(v.intersect([SortSchema, v.string()])),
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
  .input(v.object({ loc: CryptoLatestLocSchema, symbols: v.string() }))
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
  .input(v.object({ loc: CryptoLatestLocSchema, symbols: v.string() }))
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
  .input(v.object({ loc: CryptoLatestLocSchema, symbols: v.string() }))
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
  .input(v.object({ loc: CryptoLatestLocSchema, symbols: v.string() }))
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
    v.object({
      loc: CryptoHistoricalLocSchema,
      symbols: v.string(),
      start: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      end: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 10000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(10000),
            ),
            '1000',
          ),
          v.metadata({ default: 1000 }),
        ),
      ),
      page_token: v.optional(v.string()),
      sort: v.optional(v.intersect([SortSchema, v.string()])),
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
  .input(v.object({ loc: CryptoLatestLocSchema, symbols: v.string() }))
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
    v.object({
      loc: CryptoHistoricalLocSchema,
      symbols: v.string(),
      start: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      end: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 10000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(10000),
            ),
            '1000',
          ),
          v.metadata({ default: 1000 }),
        ),
      ),
      page_token: v.optional(v.string()),
      sort: v.optional(v.intersect([SortSchema, v.string()])),
    }),
  )
  .output(CryptoTradesRespSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
