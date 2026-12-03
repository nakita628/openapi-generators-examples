import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  CorporateActionEventTypeSchema,
  CorporateActionsRespSchema,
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
  DataQualitySchema,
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
  RegionSchema,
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
  StockV3BarsRespSchema,
  StockV3HistoricalFeedSchema,
  StockV3LatestBarsRespSchema,
  StockV3LatestFeedSchema,
  StockV3LatestQuotesRespSchema,
  StockV3LatestTradesRespSchema,
  StockV3QuotesRespSchema,
  StockV3SnapshotsRespSchema,
  StockV3TradesRespSchema,
} from './components'

export const contract = {
  getV1beta1EventsCorporateActions: oc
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
      v.object({
        type: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(CorporateActionEventTypeSchema),
          ),
        ),
        region: v.optional(v.optional(v.picklist(['all', 'us', 'non_us']), 'all')),
        since: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        until: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        since_id: v.optional(EventIdSchema),
        until_id: v.optional(EventIdSchema),
      }),
    ),
  getV1beta1FixedIncomeLatestPrices: oc
    .route({
      method: 'GET',
      path: '/v1beta1/fixed_income/latest/prices',
      tags: ['Fixed income'],
      summary: 'Latest prices',
      description:
        'This endpoint returns the latest prices for the given fixed income securities.\n',
    })
    .input(v.object({ isins: v.string() }))
    .output(FixedIncomeLatestPricesRespSchema),
  getV1beta1FixedIncomeLatestQuotes: oc
    .route({
      method: 'GET',
      path: '/v1beta1/fixed_income/latest/quotes',
      tags: ['Fixed income'],
      summary: 'Latest quotes',
      description:
        'This endpoint returns the latest quotes for the given fixed income securities.\n',
    })
    .input(
      v.object({
        isins: v.string(),
        trade_size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    )
    .output(FixedIncomeLatestQuotesRespSchema),
  getV1beta1LogosSymbol: oc
    .route({
      method: 'GET',
      path: '/v1beta1/logos/{symbol}',
      tags: ['Logos'],
      summary: 'Logos',
      description: 'Get the image of the company logo for the given symbol.',
    })
    .input(
      v.object({
        symbol: v.string(),
        placeholder: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
      }),
    ),
  getV1beta1News: oc
    .route({
      method: 'GET',
      path: '/v1beta1/news',
      tags: ['News'],
      summary: 'News articles',
      description:
        'Returns the latest news articles across stocks and crypto. By default, returns the latest 10 news articles.\n',
    })
    .input(
      v.object({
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
        sort: v.optional(v.optional(v.picklist(['asc', 'desc']), 'desc')),
        symbols: v.optional(v.pipe(v.string(), v.metadata({ examples: ['AAPL,TSLA,BTCUSD'] }))),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(50),
          ),
        ),
        include_content: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        exclude_contentless: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        page_token: v.optional(v.string()),
      }),
    )
    .output(NewsRespSchema),
  getV1beta1OptionsBars: oc
    .route({
      method: 'GET',
      path: '/v1beta1/options/bars',
      tags: ['Option'],
      summary: 'Historical bars',
      description:
        'The historical option bars API provides aggregates for a list of option symbols between the specified dates.\n\nThe returned results are sorted by symbol first, then by bar timestamp.\nThis means that you are likely to see only one symbol in your first response if there are enough bars for that symbol to hit the limit you requested.\n\nIn these situations, if you keep requesting again with the `next_page_token` from the previous response, you will eventually reach the other symbols if any bars were found for them.',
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
        page_token: v.optional(v.string()),
        sort: v.optional(v.intersect([SortSchema, v.string()])),
      }),
    )
    .output(OptionBarsRespSchema),
  getV1beta1OptionsMetaConditionsTicktype: oc
    .route({
      method: 'GET',
      path: '/v1beta1/options/meta/conditions/{ticktype}',
      tags: ['Option'],
      summary: 'Condition codes',
      description: 'Returns the mapping between the condition codes and names.',
    })
    .input(v.object({ ticktype: v.picklist(['trade', 'quote']) }))
    .output(OptionConditionsSchema),
  getV1beta1OptionsMetaExchanges: oc
    .route({
      method: 'GET',
      path: '/v1beta1/options/meta/exchanges',
      tags: ['Option'],
      summary: 'Exchange codes',
      description:
        'Returns the mapping between the option exchange codes and the corresponding exchange names.',
    })
    .output(OptionExchangesSchema),
  getV1beta1OptionsQuotesLatest: oc
    .route({
      method: 'GET',
      path: '/v1beta1/options/quotes/latest',
      tags: ['Option'],
      summary: 'Latest quotes',
      description:
        'The latest multi-quotes endpoint provides the latest bid and ask prices for each given contract symbol.\n',
    })
    .input(v.object({ symbols: v.string(), feed: v.optional(OptionFeedSchema) }))
    .output(OptionLatestQuotesRespSchema),
  getV1beta1OptionsSnapshots: oc
    .route({
      method: 'GET',
      path: '/v1beta1/options/snapshots',
      tags: ['Option'],
      summary: 'Snapshots',
      description:
        'The snapshots endpoint provides the latest trade, latest quote and greeks for each given contract symbol.\n',
    })
    .input(
      v.object({
        symbols: v.string(),
        feed: v.optional(OptionFeedSchema),
        updated_since: v.optional(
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
                v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(1000),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        page_token: v.optional(v.string()),
      }),
    )
    .output(OptionSnapshotsRespSchema),
  getV1beta1OptionsSnapshotsUnderlyingSymbol: oc
    .route({
      method: 'GET',
      path: '/v1beta1/options/snapshots/{underlying_symbol}',
      tags: ['Option'],
      summary: 'Option chain',
      description:
        'The option chain endpoint provides the latest trade, latest quote, and greeks for each contract symbol of the underlying symbol.\n',
    })
    .input(
      v.object({
        underlying_symbol: v.string(),
        feed: v.optional(OptionFeedSchema),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(1000),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        updated_since: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        page_token: v.optional(v.string()),
        type: v.optional(v.picklist(['call', 'put'])),
        strike_price_gte: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        strike_price_lte: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        expiration_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        expiration_date_gte: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        expiration_date_lte: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        root_symbol: v.optional(v.string()),
      }),
    )
    .output(OptionSnapshotsRespSchema),
  getV1beta1OptionsTrades: oc
    .route({
      method: 'GET',
      path: '/v1beta1/options/trades',
      tags: ['Option'],
      summary: 'Historical trades',
      description:
        'The historical option trades API provides trade data for a list of contract symbols between the specified dates.\n\nThe returned results are sorted by symbol first then by trade timestamp.\nThis means that you are likely to see only one symbol in your first response if there are enough trades for that symbol to hit the limit you requested.\n\nIn these situations, if you keep requesting again with the `next_page_token` from the previous response, you will eventually reach the other symbols if any trades were found for them.',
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
        page_token: v.optional(v.string()),
        sort: v.optional(v.intersect([SortSchema, v.string()])),
      }),
    )
    .output(OptionTradesRespSchema),
  getV1beta1OptionsTradesLatest: oc
    .route({
      method: 'GET',
      path: '/v1beta1/options/trades/latest',
      tags: ['Option'],
      summary: 'Latest trades',
      description:
        'The latest multi-trades endpoint provides the latest historical trade data for multiple given contract symbols.\n',
    })
    .input(v.object({ symbols: v.string(), feed: v.optional(OptionFeedSchema) }))
    .output(OptionLatestTradesRespSchema),
  getV1beta1ScreenerMarketTypeMovers: oc
    .route({
      method: 'GET',
      path: '/v1beta1/screener/{market_type}/movers',
      tags: ['Screener'],
      summary: 'Top market movers',
      description:
        "Returns the top market movers (gainers and losers) based on real time SIP data.\nThe change for each symbol is calculated from the previous closing price and the latest closing price.\n\nFor stocks, the endpoint resets at market open. Until then, it shows the previous market day's movers.\nThe data is split-adjusted. Only tradable symbols in exchanges are included.\n\nFor crypto, the endpoint resets at midnight.",
    })
    .input(
      v.object({
        market_type: MarketTypeSchema,
        top: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
                v.maxValue(50),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
      }),
    )
    .output(MoversRespSchema),
  getV1beta1ScreenerStocksMostActives: oc
    .route({
      method: 'GET',
      path: '/v1beta1/screener/stocks/most-actives',
      tags: ['Screener'],
      summary: 'Most active stocks',
      description:
        'Returns the most active stocks by volume or trade count based on real time SIP data. By default, returns the top 10 symbols by volume.\n',
    })
    .input(
      v.object({
        by: v.optional(v.optional(v.picklist(['volume', 'trades']), 'volume')),
        top: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
                v.maxValue(100),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
      }),
    )
    .output(MostActivesRespSchema),
  getV1beta3CryptoLocBars: oc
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
    .output(CryptoBarsRespSchema),
  getV1beta3CryptoLocLatestBars: oc
    .route({
      method: 'GET',
      path: '/v1beta3/crypto/{loc}/latest/bars',
      tags: ['Crypto'],
      summary: 'Latest bars',
      description:
        'The latest multi-bars endpoint returns the latest minute-aggregated historical bar data for each of the crypto symbols provided.\n',
    })
    .input(v.object({ loc: CryptoLatestLocSchema, symbols: v.string() }))
    .output(CryptoLatestBarsRespSchema),
  getV1beta3CryptoLocLatestOrderbooks: oc
    .route({
      method: 'GET',
      path: '/v1beta3/crypto/{loc}/latest/orderbooks',
      tags: ['Crypto'],
      summary: 'Latest orderbook',
      description:
        'The latest orderbook endpoint returns the latest bid and ask orderbook for the crypto symbols provided.\n',
    })
    .input(v.object({ loc: CryptoLatestLocSchema, symbols: v.string() }))
    .output(CryptoLatestOrderbooksRespSchema),
  getV1beta3CryptoLocLatestQuotes: oc
    .route({
      method: 'GET',
      path: '/v1beta3/crypto/{loc}/latest/quotes',
      tags: ['Crypto'],
      summary: 'Latest quotes',
      description:
        'The latest quotes endpoint returns the latest bid and ask prices for the crypto symbols provided.\n',
    })
    .input(v.object({ loc: CryptoLatestLocSchema, symbols: v.string() }))
    .output(CryptoLatestQuotesRespSchema),
  getV1beta3CryptoLocLatestTrades: oc
    .route({
      method: 'GET',
      path: '/v1beta3/crypto/{loc}/latest/trades',
      tags: ['Crypto'],
      summary: 'Latest trades',
      description:
        'The latest trades endpoint returns the latest trade data for the crypto symbols provided.\n',
    })
    .input(v.object({ loc: CryptoLatestLocSchema, symbols: v.string() }))
    .output(CryptoLatestTradesRespSchema),
  getV1beta3CryptoLocQuotes: oc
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
    .output(CryptoQuotesRespSchema),
  getV1beta3CryptoLocSnapshots: oc
    .route({
      method: 'GET',
      path: '/v1beta3/crypto/{loc}/snapshots',
      tags: ['Crypto'],
      summary: 'Snapshots',
      description:
        'The snapshots endpoint returns the latest trade, latest quote, latest minute bar, latest daily bar, and previous daily bar data for crypto symbols.\n',
    })
    .input(v.object({ loc: CryptoLatestLocSchema, symbols: v.string() }))
    .output(CryptoSnapshotsRespSchema),
  getV1beta3CryptoLocTrades: oc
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
    .output(CryptoTradesRespSchema),
  getV1CorporateActions: oc
    .route({
      method: 'GET',
      path: '/v1/corporate-actions',
      tags: ['Corporate actions'],
      summary: 'Corporate actions',
      description:
        'This endpoint provides data about the corporate actions for each given symbol over a specified time period.\n\nBy default (`data_quality=complete`), corporate actions that are still incomplete (for example, missing required fields such as ex-date or CUSIP/ISIN) and have not yet been processed are excluded from the response. Pass `data_quality=all` to also receive those early, incomplete records. Already-processed corporate actions are always returned when `data_quality=complete`, even if they would otherwise be considered incomplete.\n\n> ⚠️ Warning\n>\n> Currently Alpaca has no guarantees on the creation time of corporate actions. There may be delays in receiving corporate actions from our data providers, and there may be delays in processing and making them available via this API. As a result, corporate actions may not be available immediately after they are announced.\n',
    })
    .input(
      v.object({
        symbols: v.optional(v.string()),
        cusips: v.optional(v.string()),
        types: v.optional(v.string()),
        region: v.optional(RegionSchema),
        start: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        ids: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(1000),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        data_quality: v.optional(DataQualitySchema),
        page_token: v.optional(v.string()),
        sort: v.optional(v.intersect([SortSchema, v.string()])),
      }),
    )
    .output(CorporateActionsRespSchema),
  getV2StocksSymbolAuctions: oc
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
    .output(StockAuctionsRespSingleSchema),
  getV2StocksSymbolBars: oc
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
    .output(StockBarsRespSingleSchema),
  getV2StocksSymbolBarsLatest: oc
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
    .output(StockLatestBarsRespSingleSchema),
  getV2StocksSymbolQuotes: oc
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
    .output(StockQuotesRespSingleSchema),
  getV2StocksSymbolQuotesLatest: oc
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
    .output(StockLatestQuotesRespSingleSchema),
  getV2StocksSymbolSnapshot: oc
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
    .output(StockSnapshotsRespSingleSchema),
  getV2StocksSymbolTrades: oc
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
    .output(StockTradesRespSingleSchema),
  getV2StocksSymbolTradesLatest: oc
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
    .output(StockLatestTradesRespSingleSchema),
  getV2StocksAuctions: oc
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
    .output(StockAuctionsRespSchema),
  getV2StocksBars: oc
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
    .output(StockBarsRespSchema),
  getV2StocksBarsLatest: oc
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
    .output(StockLatestBarsRespSchema),
  getV2StocksMetaConditionsTicktype: oc
    .route({
      method: 'GET',
      path: '/v2/stocks/meta/conditions/{ticktype}',
      tags: ['Stock'],
      summary: 'Condition codes',
      description: 'Returns the mapping between the condition codes and names.',
    })
    .input(
      v.object({ ticktype: v.picklist(['trade', 'quote']), tape: v.picklist(['A', 'B', 'C']) }),
    )
    .output(StockConditionsSchema),
  getV2StocksMetaExchanges: oc
    .route({
      method: 'GET',
      path: '/v2/stocks/meta/exchanges',
      tags: ['Stock'],
      summary: 'Exchange codes',
      description:
        'Returns the mapping between the stock exchange codes and the corresponding exchange names.\n',
    })
    .output(StockExchangesSchema),
  getV2StocksQuotes: oc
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
    .output(StockQuotesRespSchema),
  getV2StocksQuotesLatest: oc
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
    .output(StockLatestQuotesRespSchema),
  getV2StocksSnapshots: oc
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
    .output(StockSnapshotsRespSchema),
  getV2StocksTrades: oc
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
    .output(StockTradesRespSchema),
  getV2StocksTradesLatest: oc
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
    .output(StockLatestTradesRespSchema),
  getV3StocksFeedBars: oc
    .route({
      method: 'GET',
      path: '/v3/stocks/{feed}/bars',
      tags: ['Stock v3'],
      summary: 'Historical bars',
      description:
        "The historical bars API provides aggregates for a list of symbols between the specified times.\n\nBars are not adjusted after splits or dividends. Symbol mapping is also not supported: in case of a name change the symbol active at the time must be used. Bars may include prints that were later corrected or cancelled. Corrections and cancel/error events are not applied.\n\nDaily, weekly and monthly bars start at midnight in the market's time zone. Weekly bars start on the market's first trading day of the week.\n\nThe bars of each symbol are sorted by timestamp. The order of symbols is not guaranteed. Continue with `next_page_token`.\n",
    })
    .input(
      v.object({
        feed: StockV3HistoricalFeedSchema,
        symbols: v.string(),
        timeframe: v.string(),
        start: v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ]),
        end: v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ]),
        ),
        sort: v.optional(v.intersect([SortSchema, v.string()])),
        page_size: v.optional(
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
      }),
    )
    .output(StockV3BarsRespSchema),
  getV3StocksFeedLatestBars: oc
    .route({
      method: 'GET',
      path: '/v3/stocks/{feed}/latest/bars',
      tags: ['Stock v3'],
      summary: 'Latest bars',
      description:
        'The latest bars endpoint provides the latest minute bar for the given symbols.\n\nBars are not adjusted after splits or dividends. Symbol mapping is also not supported: in case of a name change the symbol active at the time must be used. Latest bars may include prints that were later corrected or cancelled. Corrections and cancel/error events are not applied.\n',
    })
    .input(v.object({ feed: StockV3LatestFeedSchema, symbols: v.string() }))
    .output(StockV3LatestBarsRespSchema),
  getV3StocksFeedLatestQuotes: oc
    .route({
      method: 'GET',
      path: '/v3/stocks/{feed}/latest/quotes',
      tags: ['Stock v3'],
      summary: 'Latest quotes',
      description:
        'The latest quotes endpoint provides the latest best bid and ask prices for the given symbols.\n',
    })
    .input(v.object({ feed: StockV3LatestFeedSchema, symbols: v.string() }))
    .output(StockV3LatestQuotesRespSchema),
  getV3StocksFeedLatestTrades: oc
    .route({
      method: 'GET',
      path: '/v3/stocks/{feed}/latest/trades',
      tags: ['Stock v3'],
      summary: 'Latest trades',
      description: 'The latest trades endpoint provides the latest trade for the given symbols.\n',
    })
    .input(v.object({ feed: StockV3LatestFeedSchema, symbols: v.string() }))
    .output(StockV3LatestTradesRespSchema),
  getV3StocksFeedQuotes: oc
    .route({
      method: 'GET',
      path: '/v3/stocks/{feed}/quotes',
      tags: ['Stock v3'],
      summary: 'Historical quotes',
      description:
        'The historical quotes API provides quote data for a list of symbols between the specified times.\n\nThe quotes of each symbol are sorted by timestamp. The order of symbols is not guaranteed. Continue with `next_page_token`.\n',
    })
    .input(
      v.object({
        feed: StockV3HistoricalFeedSchema,
        symbols: v.string(),
        start: v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ]),
        end: v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ]),
        ),
        sort: v.optional(v.intersect([SortSchema, v.string()])),
        page_size: v.optional(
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
      }),
    )
    .output(StockV3QuotesRespSchema),
  getV3StocksFeedSnapshots: oc
    .route({
      method: 'GET',
      path: '/v3/stocks/{feed}/snapshots',
      tags: ['Stock v3'],
      summary: 'Snapshots',
      description:
        'The snapshot endpoint provides the latest trade, latest quote, minute bar, daily bar, and previous daily bar for each requested symbol.\n\nBars are not adjusted after splits or dividends. Symbol mapping is also not supported: in case of a name change the symbol active at the time must be used. Trades, bars, and snapshots may include prints that were later corrected or cancelled. Corrections and cancel/error events are not applied.\n',
    })
    .input(v.object({ feed: StockV3LatestFeedSchema, symbols: v.string() }))
    .output(StockV3SnapshotsRespSchema),
  getV3StocksFeedTrades: oc
    .route({
      method: 'GET',
      path: '/v3/stocks/{feed}/trades',
      tags: ['Stock v3'],
      summary: 'Historical trades',
      description:
        'The historical trades API provides trade data for a list of symbols between the specified times.\n\nThe trades of each symbol are sorted by timestamp. The order of symbols is not guaranteed. A page can contain one symbol when that symbol fills `page_size`. Continue with `next_page_token`.\n',
    })
    .input(
      v.object({
        feed: StockV3HistoricalFeedSchema,
        symbols: v.string(),
        start: v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ]),
        end: v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ]),
        ),
        sort: v.optional(v.intersect([SortSchema, v.string()])),
        page_size: v.optional(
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
      }),
    )
    .output(StockV3TradesRespSchema),
}
