import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      loc: CryptoHistoricalLocSchema,
      symbols: type('string'),
      timeframe: type('string'),
      'start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 10000'),
      'page_token?': type('string'),
      'sort?': type(SortSchema).and('string'),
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
  .input(type({ loc: CryptoLatestLocSchema, symbols: type('string') }))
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
  .input(type({ loc: CryptoLatestLocSchema, symbols: type('string') }))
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
  .input(type({ loc: CryptoLatestLocSchema, symbols: type('string') }))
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
  .input(type({ loc: CryptoLatestLocSchema, symbols: type('string') }))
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
    type({
      loc: CryptoHistoricalLocSchema,
      symbols: type('string'),
      'start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 10000'),
      'page_token?': type('string'),
      'sort?': type(SortSchema).and('string'),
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
  .input(type({ loc: CryptoLatestLocSchema, symbols: type('string') }))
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
    type({
      loc: CryptoHistoricalLocSchema,
      symbols: type('string'),
      'start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 10000'),
      'page_token?': type('string'),
      'sort?': type(SortSchema).and('string'),
    }),
  )
  .output(CryptoTradesRespSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
