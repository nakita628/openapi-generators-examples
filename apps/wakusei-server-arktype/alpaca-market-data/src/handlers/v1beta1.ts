import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'type?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(CorporateActionEventTypeSchema).array(),
        ),
      ),
      'region?': type("'all' | 'us' | 'non_us'"),
      'since?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'until?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'since_id?': EventIdSchema,
      'until_id?': EventIdSchema,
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
  .input(type({ isins: type('string') }))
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
    type({
      isins: type('string'),
      'trade_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      symbol: type('string'),
      'placeholder?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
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
    type({
      'start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'sort?': type("'asc' | 'desc'"),
      'symbols?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50'),
      'include_content?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'exclude_contentless?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page_token?': type('string'),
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
    type({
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
  .input(type({ ticktype: type("'trade' | 'quote'") }))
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
  .input(type({ symbols: type('string'), 'feed?': OptionFeedSchema }))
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
    type({
      symbols: type('string'),
      'feed?': OptionFeedSchema,
      'updated_since?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'page_token?': type('string'),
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
    type({
      underlying_symbol: type('string'),
      'feed?': OptionFeedSchema,
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'updated_since?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'page_token?': type('string'),
      'type?': type("'call' | 'put'"),
      'strike_price_gte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'strike_price_lte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'expiration_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'expiration_date_gte?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'expiration_date_lte?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'root_symbol?': type('string'),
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
    type({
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
  .input(type({ symbols: type('string'), 'feed?': OptionFeedSchema }))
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
    type({
      market_type: MarketTypeSchema,
      'top?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 50',
        ),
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
    type({
      'by?': type("'volume' | 'trades'"),
      'top?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
    }),
  )
  .output(MostActivesRespSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
