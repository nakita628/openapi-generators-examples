import { os } from '@orpc/server'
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

export const getV1beta1EventsCorporateActions = os
  .route({
    method: 'GET',
    path: '/v1beta1/events/corporate-actions',
    tags: ['Corporate actions'],
    summary: 'Subscribe to Corporate Actions Events (SSE)',
    description:
      'Server-Sent Events (SSE) stream that delivers every corporate-action mutation (`insert` / `update` / `delete`) across all supported CA types on a single long-lived `text/event-stream` connection. When `since`, `since_id`, or the `Last-Event-Id` reconnect header is provided, historical events are replayed first; otherwise only live events are pushed.\n\nEach event carries an `event_type` discriminator that selects the shape of the `ca` payload -- see the [`corporate_action_event`](#/components/schemas/corporate_action_event) schema for the mapping to each per-type schema. The same underlying data is available on demand via [`GET /v1/corporate-actions`](#operation/CorporateActions).\n',
    successDescription:
      'Connected. Corporate-action events will now start streaming as long as you keep the connection open.',
  })
  .input(
    z.object({
      type: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(CorporateActionEventTypeSchema),
          ),
        )
        .exactOptional(),
      region: z.enum(['all', 'us', 'non_us']).default('all').exactOptional(),
      since: z.iso.datetime({ offset: true }).exactOptional(),
      until: z.iso.datetime({ offset: true }).exactOptional(),
      since_id: EventIdSchema.exactOptional(),
      until_id: EventIdSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1FixedIncomeLatestPrices = os
  .route({
    method: 'GET',
    path: '/v1beta1/fixed_income/latest/prices',
    tags: ['Fixed income'],
    summary: 'Latest prices',
    description: 'This endpoint returns the latest prices for the given fixed income securities.\n',
  })
  .input(z.object({ isins: z.string() }))
  .output(FixedIncomeLatestPricesRespSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1FixedIncomeLatestQuotes = os
  .route({
    method: 'GET',
    path: '/v1beta1/fixed_income/latest/quotes',
    tags: ['Fixed income'],
    summary: 'Latest quotes',
    description: 'This endpoint returns the latest quotes for the given fixed income securities.\n',
  })
  .input(
    z.object({
      isins: z.string(),
      trade_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(FixedIncomeLatestQuotesRespSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1LogosSymbol = os
  .route({
    method: 'GET',
    path: '/v1beta1/logos/{symbol}',
    tags: ['Logos'],
    summary: 'Logos',
    description: 'Get the image of the company logo for the given symbol.',
  })
  .input(
    z.object({ symbol: z.string(), placeholder: z.stringbool().default(true).exactOptional() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1News = os
  .route({
    method: 'GET',
    path: '/v1beta1/news',
    tags: ['News'],
    summary: 'News articles',
    description:
      'Returns the latest news articles across stocks and crypto. By default, returns the latest 10 news articles.\n',
  })
  .input(
    z.object({
      start: z.iso.datetime({ offset: true }).exactOptional(),
      end: z.iso.datetime({ offset: true }).exactOptional(),
      sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
      symbols: z
        .string()
        .meta({ examples: ['AAPL,TSLA,BTCUSD'] })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(50),
        )
        .exactOptional(),
      include_content: z.stringbool().exactOptional(),
      exclude_contentless: z.stringbool().exactOptional(),
      page_token: z.string().exactOptional(),
    }),
  )
  .output(NewsRespSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1OptionsBars = os
  .route({
    method: 'GET',
    path: '/v1beta1/options/bars',
    tags: ['Option'],
    summary: 'Historical bars',
    description:
      'The historical option bars API provides aggregates for a list of option symbols between the specified dates.\n\nThe returned results are sorted by symbol first, then by bar timestamp.\nThis means that you are likely to see only one symbol in your first response if there are enough bars for that symbol to hit the limit you requested.\n\nIn these situations, if you keep requesting again with the `next_page_token` from the previous response, you will eventually reach the other symbols if any bars were found for them.',
  })
  .input(
    z.object({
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
  .output(OptionBarsRespSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1OptionsMetaConditionsTicktype = os
  .route({
    method: 'GET',
    path: '/v1beta1/options/meta/conditions/{ticktype}',
    tags: ['Option'],
    summary: 'Condition codes',
    description: 'Returns the mapping between the condition codes and names.',
  })
  .input(z.object({ ticktype: z.enum(['trade', 'quote']) }))
  .output(OptionConditionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1OptionsMetaExchanges = os
  .route({
    method: 'GET',
    path: '/v1beta1/options/meta/exchanges',
    tags: ['Option'],
    summary: 'Exchange codes',
    description:
      'Returns the mapping between the option exchange codes and the corresponding exchange names.',
  })
  .output(OptionExchangesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1OptionsQuotesLatest = os
  .route({
    method: 'GET',
    path: '/v1beta1/options/quotes/latest',
    tags: ['Option'],
    summary: 'Latest quotes',
    description:
      'The latest multi-quotes endpoint provides the latest bid and ask prices for each given contract symbol.\n',
  })
  .input(z.object({ symbols: z.string(), feed: OptionFeedSchema.exactOptional() }))
  .output(OptionLatestQuotesRespSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1OptionsSnapshots = os
  .route({
    method: 'GET',
    path: '/v1beta1/options/snapshots',
    tags: ['Option'],
    summary: 'Snapshots',
    description:
      'The snapshots endpoint provides the latest trade, latest quote and greeks for each given contract symbol.\n',
  })
  .input(
    z.object({
      symbols: z.string(),
      feed: OptionFeedSchema.exactOptional(),
      updated_since: z.iso.datetime({ offset: true }).exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .default(100)
        .exactOptional(),
      page_token: z.string().exactOptional(),
    }),
  )
  .output(OptionSnapshotsRespSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1OptionsSnapshotsUnderlyingSymbol = os
  .route({
    method: 'GET',
    path: '/v1beta1/options/snapshots/{underlying_symbol}',
    tags: ['Option'],
    summary: 'Option chain',
    description:
      'The option chain endpoint provides the latest trade, latest quote, and greeks for each contract symbol of the underlying symbol.\n',
  })
  .input(
    z.object({
      underlying_symbol: z.string(),
      feed: OptionFeedSchema.exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .default(100)
        .exactOptional(),
      updated_since: z.iso.datetime({ offset: true }).exactOptional(),
      page_token: z.string().exactOptional(),
      type: z.enum(['call', 'put']).exactOptional(),
      strike_price_gte: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      strike_price_lte: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      expiration_date: z.iso.date().exactOptional(),
      expiration_date_gte: z.iso.date().exactOptional(),
      expiration_date_lte: z.iso.date().exactOptional(),
      root_symbol: z.string().exactOptional(),
    }),
  )
  .output(OptionSnapshotsRespSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1OptionsTrades = os
  .route({
    method: 'GET',
    path: '/v1beta1/options/trades',
    tags: ['Option'],
    summary: 'Historical trades',
    description:
      'The historical option trades API provides trade data for a list of contract symbols between the specified dates.\n\nThe returned results are sorted by symbol first then by trade timestamp.\nThis means that you are likely to see only one symbol in your first response if there are enough trades for that symbol to hit the limit you requested.\n\nIn these situations, if you keep requesting again with the `next_page_token` from the previous response, you will eventually reach the other symbols if any trades were found for them.',
  })
  .input(
    z.object({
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
  .output(OptionTradesRespSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1OptionsTradesLatest = os
  .route({
    method: 'GET',
    path: '/v1beta1/options/trades/latest',
    tags: ['Option'],
    summary: 'Latest trades',
    description:
      'The latest multi-trades endpoint provides the latest historical trade data for multiple given contract symbols.\n',
  })
  .input(z.object({ symbols: z.string(), feed: OptionFeedSchema.exactOptional() }))
  .output(OptionLatestTradesRespSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1ScreenerMarketTypeMovers = os
  .route({
    method: 'GET',
    path: '/v1beta1/screener/{market_type}/movers',
    tags: ['Screener'],
    summary: 'Top market movers',
    description:
      "Returns the top market movers (gainers and losers) based on real time SIP data.\nThe change for each symbol is calculated from the previous closing price and the latest closing price.\n\nFor stocks, the endpoint resets at market open. Until then, it shows the previous market day's movers.\nThe data is split-adjusted. Only tradable symbols in exchanges are included.\n\nFor crypto, the endpoint resets at midnight.",
  })
  .input(
    z.object({
      market_type: MarketTypeSchema,
      top: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(50),
        )
        .default(10)
        .exactOptional(),
    }),
  )
  .output(MoversRespSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1ScreenerStocksMostActives = os
  .route({
    method: 'GET',
    path: '/v1beta1/screener/stocks/most-actives',
    tags: ['Screener'],
    summary: 'Most active stocks',
    description:
      'Returns the most active stocks by volume or trade count based on real time SIP data. By default, returns the top 10 symbols by volume.\n',
  })
  .input(
    z.object({
      by: z.enum(['volume', 'trades']).default('volume').exactOptional(),
      top: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(100),
        )
        .default(10)
        .exactOptional(),
    }),
  )
  .output(MostActivesRespSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
