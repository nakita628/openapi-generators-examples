import { os } from '@orpc/server'
import * as v from 'valibot'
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

export const getV2StocksSymbolAuctions = os
  .route({
    method: 'GET',
    path: '/v2/stocks/{symbol}/auctions',
    tags: ['Stock'],
    summary: 'Historical auctions (single)',
    description:
      'The historical auctions endpoint provides auction prices for the given stock symbol between the specified dates.\n',
  })
  .input(
    v.object({
      symbol: v.string(),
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
      asof: v.optional(v.string()),
      feed: v.optional(StockAuctionFeedSchema),
      currency: v.optional(v.string()),
      page_token: v.optional(v.string()),
      sort: v.optional(v.intersect([SortSchema, v.string()])),
    }),
  )
  .output(StockAuctionsRespSingleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2StocksSymbolBars = os
  .route({
    method: 'GET',
    path: '/v2/stocks/{symbol}/bars',
    tags: ['Stock'],
    summary: 'Historical bars (single symbol)',
    description:
      'The historical stock bars API provides aggregates for the stock symbol between the specified dates.',
  })
  .input(
    v.object({
      symbol: v.string(),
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
      adjustment: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(StockAdjustmentSchema),
              v.minLength(1),
            ),
            ['raw'],
          ),
        ),
      ),
      asof: v.optional(v.string()),
      feed: v.optional(StockHistoricalFeedSchema),
      currency: v.optional(v.string()),
      page_token: v.optional(v.string()),
      sort: v.optional(v.intersect([SortSchema, v.string()])),
    }),
  )
  .output(StockBarsRespSingleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2StocksSymbolBarsLatest = os
  .route({
    method: 'GET',
    path: '/v2/stocks/{symbol}/bars/latest',
    tags: ['Stock'],
    summary: 'Latest bar (single symbol)',
    description:
      'The latest bar endpoint returns the latest minute bar for the given ticker symbol.\n',
  })
  .input(
    v.object({
      symbol: v.string(),
      feed: v.optional(StockLatestFeedSchema),
      currency: v.optional(v.string()),
    }),
  )
  .output(StockLatestBarsRespSingleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2StocksSymbolQuotes = os
  .route({
    method: 'GET',
    path: '/v2/stocks/{symbol}/quotes',
    tags: ['Stock'],
    summary: 'Historical quotes (single symbol)',
    description:
      'The historical stock quotes API provides quote data for a stock symbol between the specified dates.',
  })
  .input(
    v.object({
      symbol: v.string(),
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
      asof: v.optional(v.string()),
      feed: v.optional(StockHistoricalFeedSchema),
      currency: v.optional(v.string()),
      page_token: v.optional(v.string()),
      sort: v.optional(v.intersect([SortSchema, v.string()])),
    }),
  )
  .output(StockQuotesRespSingleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2StocksSymbolQuotesLatest = os
  .route({
    method: 'GET',
    path: '/v2/stocks/{symbol}/quotes/latest',
    tags: ['Stock'],
    summary: 'Latest quote (single symbol)',
    description:
      'The latest quote endpoint provides the latest best bid and ask prices for a given ticker symbol.\n',
  })
  .input(
    v.object({
      symbol: v.string(),
      feed: v.optional(StockLatestFeedSchema),
      currency: v.optional(v.string()),
    }),
  )
  .output(StockLatestQuotesRespSingleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2StocksSymbolSnapshot = os
  .route({
    method: 'GET',
    path: '/v2/stocks/{symbol}/snapshot',
    tags: ['Stock'],
    summary: 'Snapshot (single symbol)',
    description:
      'The snapshot endpoint provides the latest trade, latest quote, minute bar, daily bar, and previous daily bar data for a given ticker symbol.\n',
  })
  .input(
    v.object({
      symbol: v.string(),
      feed: v.optional(StockLatestFeedSchema),
      currency: v.optional(v.string()),
    }),
  )
  .output(StockSnapshotsRespSingleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2StocksSymbolTrades = os
  .route({
    method: 'GET',
    path: '/v2/stocks/{symbol}/trades',
    tags: ['Stock'],
    summary: 'Historical trades (single symbol)',
    description:
      'The historical stock trades API provides trade data for a stock symbol between the specified dates.',
  })
  .input(
    v.object({
      symbol: v.string(),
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
      asof: v.optional(v.string()),
      feed: v.optional(StockHistoricalFeedSchema),
      currency: v.optional(v.string()),
      page_token: v.optional(v.string()),
      sort: v.optional(v.intersect([SortSchema, v.string()])),
    }),
  )
  .output(StockTradesRespSingleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2StocksSymbolTradesLatest = os
  .route({
    method: 'GET',
    path: '/v2/stocks/{symbol}/trades/latest',
    tags: ['Stock'],
    summary: 'Latest trade (single symbol)',
    description:
      'The latest trade endpoint provides the latest trade for the given ticker symbol.\n\nTrades with any conditions that causes them to not update the bar price are excluded. For example a trade with condition `I` (odd lot) will never appear on this endpoint. You can find the complete list of excluded conditions in [this FAQ](https://docs.alpaca.markets/docs/market-data-faq#how-are-bars-aggregated).',
  })
  .input(
    v.object({
      symbol: v.string(),
      feed: v.optional(StockLatestFeedSchema),
      currency: v.optional(v.string()),
    }),
  )
  .output(StockLatestTradesRespSingleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2StocksAuctions = os
  .route({
    method: 'GET',
    path: '/v2/stocks/auctions',
    tags: ['Stock'],
    summary: 'Historical auctions',
    description:
      'The historical auctions endpoint provides auction prices for a list of stock symbols between the specified dates.\n',
  })
  .input(
    v.object({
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
      asof: v.optional(v.string()),
      feed: v.optional(StockAuctionFeedSchema),
      currency: v.optional(v.string()),
      page_token: v.optional(v.string()),
      sort: v.optional(v.intersect([SortSchema, v.string()])),
    }),
  )
  .output(StockAuctionsRespSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2StocksBars = os
  .route({
    method: 'GET',
    path: '/v2/stocks/bars',
    tags: ['Stock'],
    summary: 'Historical bars',
    description:
      'The historical stock bars API provides aggregates for a list of stock symbols between the specified dates.\n\nThe returned results are sorted by symbol first, then by bar timestamp. This means that you are likely to see only one symbol in your first response if there are enough bars for that symbol to hit the limit you requested.\n\nIn these situations, if you keep requesting again with the `next_page_token` from the previous response, you will eventually reach the other symbols if any bars were found for them.',
  })
  .input(
    v.object({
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
      adjustment: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(StockAdjustmentSchema),
              v.minLength(1),
            ),
            ['raw'],
          ),
        ),
      ),
      asof: v.optional(v.string()),
      feed: v.optional(StockHistoricalFeedSchema),
      currency: v.optional(v.string()),
      page_token: v.optional(v.string()),
      sort: v.optional(v.intersect([SortSchema, v.string()])),
    }),
  )
  .output(StockBarsRespSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2StocksBarsLatest = os
  .route({
    method: 'GET',
    path: '/v2/stocks/bars/latest',
    tags: ['Stock'],
    summary: 'Latest bars',
    description:
      'The latest bars endpoint provides the latest minute bar for the given ticker symbols.\n',
  })
  .input(
    v.object({
      symbols: v.string(),
      feed: v.optional(StockLatestFeedSchema),
      currency: v.optional(v.string()),
    }),
  )
  .output(StockLatestBarsRespSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2StocksMetaConditionsTicktype = os
  .route({
    method: 'GET',
    path: '/v2/stocks/meta/conditions/{ticktype}',
    tags: ['Stock'],
    summary: 'Condition codes',
    description: 'Returns the mapping between the condition codes and names.',
  })
  .input(v.object({ ticktype: v.picklist(['trade', 'quote']), tape: v.picklist(['A', 'B', 'C']) }))
  .output(StockConditionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2StocksMetaExchanges = os
  .route({
    method: 'GET',
    path: '/v2/stocks/meta/exchanges',
    tags: ['Stock'],
    summary: 'Exchange codes',
    description:
      'Returns the mapping between the stock exchange codes and the corresponding exchange names.\n',
  })
  .output(StockExchangesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2StocksQuotes = os
  .route({
    method: 'GET',
    path: '/v2/stocks/quotes',
    tags: ['Stock'],
    summary: 'Historical quotes',
    description:
      'The historical stock quotes API provides quote data for a list of stock symbols between the specified dates.\n\nThe returned results are sorted by symbol first, then by the quote timestamp. This means that you are likely to see only one symbol in your first response if there are enough quotes for that symbol to hit the limit you requested.\n\nIn these situations, if you keep requesting again with the `next_page_token` from the previous response, you will eventually reach the other symbols if any quotes were found for them.',
  })
  .input(
    v.object({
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
      asof: v.optional(v.string()),
      feed: v.optional(StockHistoricalFeedSchema),
      currency: v.optional(v.string()),
      page_token: v.optional(v.string()),
      sort: v.optional(v.intersect([SortSchema, v.string()])),
    }),
  )
  .output(StockQuotesRespSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2StocksQuotesLatest = os
  .route({
    method: 'GET',
    path: '/v2/stocks/quotes/latest',
    tags: ['Stock'],
    summary: 'Latest quotes',
    description:
      'The latest quotes endpoint provides the latest best bid and ask prices for the given ticker symbols.\n',
  })
  .input(
    v.object({
      symbols: v.string(),
      feed: v.optional(StockLatestFeedSchema),
      currency: v.optional(v.string()),
    }),
  )
  .output(StockLatestQuotesRespSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2StocksSnapshots = os
  .route({
    method: 'GET',
    path: '/v2/stocks/snapshots',
    tags: ['Stock'],
    summary: 'Snapshots',
    description:
      'The snapshot endpoint for multiple tickers provides the latest trade, latest quote, minute bar, daily bar, and previous daily bar data for each given ticker symbol.\n',
  })
  .input(
    v.object({
      symbols: v.string(),
      feed: v.optional(StockLatestFeedSchema),
      currency: v.optional(v.string()),
    }),
  )
  .output(StockSnapshotsRespSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2StocksTrades = os
  .route({
    method: 'GET',
    path: '/v2/stocks/trades',
    tags: ['Stock'],
    summary: 'Historical trades',
    description:
      'The historical stock trades API provides trade data for a list of stock symbols between the specified dates.\n\nThe returned results are sorted by symbol first then by trade timestamp. This means that you are likely to see only one symbol in your first response if there are enough trades for that symbol to hit the limit you requested.\n\nIn these situations, if you keep requesting again with the `next_page_token` from the previous response, you will eventually reach the other symbols if any trades were found for them.',
  })
  .input(
    v.object({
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
      asof: v.optional(v.string()),
      feed: v.optional(StockHistoricalFeedSchema),
      currency: v.optional(v.string()),
      page_token: v.optional(v.string()),
      sort: v.optional(v.intersect([SortSchema, v.string()])),
    }),
  )
  .output(StockTradesRespSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2StocksTradesLatest = os
  .route({
    method: 'GET',
    path: '/v2/stocks/trades/latest',
    tags: ['Stock'],
    summary: 'Latest trades',
    description:
      'The latest trades endpoint provides the latest trades for the given ticker symbols.\n\nTrades with any conditions that causes them to not update the bar price are excluded. For example a trade with condition `I` (odd lot) will never appear on this endpoint. You can find the complete list of excluded conditions in [this FAQ](https://docs.alpaca.markets/docs/market-data-faq#how-are-bars-aggregated).',
  })
  .input(
    v.object({
      symbols: v.string(),
      feed: v.optional(StockLatestFeedSchema),
      currency: v.optional(v.string()),
    }),
  )
  .output(StockLatestTradesRespSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
