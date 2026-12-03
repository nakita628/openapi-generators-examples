import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  AccountSchema,
  AggTradeSchema,
  BnbBurnStatusSchema,
  BookTickerListSchema,
  BookTickerSchema,
  CanceledMarginOrderDetailSchema,
  DayTickerListSchema,
  DayTickerSchema,
  IsolatedMarginAccountInfoSchema,
  MarginOcoOrderSchema,
  MarginOrderDetailSchema,
  MarginOrderResponseAckSchema,
  MarginOrderResponseFullSchema,
  MarginOrderResponseResultSchema,
  MarginOrderSchema,
  MarginTradeSchema,
  MyTradeSchema,
  OcoOrderSchema,
  OrderDetailsSchema,
  OrderResponseAckSchema,
  OrderResponseFullSchema,
  OrderResponseResultSchema,
  OrderSchema,
  PriceTickerListSchema,
  PriceTickerSchema,
  RepaymentInfo2Schema,
  RepaymentInfoSchema,
  SnapshotFuturesSchema,
  SnapshotMarginSchema,
  SnapshotSpotSchema,
  SubAccountCOINFuturesDetailsSchema,
  SubAccountCOINFuturesPositionRiskSchema,
  SubAccountCOINFuturesSummarySchema,
  SubAccountUSDTFuturesDetailsSchema,
  SubAccountUSDTFuturesPositionRiskSchema,
  SubAccountUSDTFuturesSummarySchema,
  TickerListSchema,
  TickerSchema,
  TradeSchema,
} from './components'

export const contract = {
  getApiV3Ping: oc
    .route({
      method: 'GET',
      path: '/api/v3/ping',
      tags: ['Market'],
      summary: 'Test Connectivity',
      description: 'Test connectivity to the Rest API.\n\nWeight(IP): 1',
    })
    .output(type({})),
  getApiV3Time: oc
    .route({
      method: 'GET',
      path: '/api/v3/time',
      tags: ['Market'],
      summary: 'Check Server Time',
      description:
        'Test connectivity to the Rest API and get the current server time.\n\nWeight(IP): 1',
      successDescription: 'Binance server UTC timestamp',
    })
    .output(
      type({
        serverTime: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
  getApiV3ExchangeInfo: oc
    .route({
      method: 'GET',
      path: '/api/v3/exchangeInfo',
      tags: ['Market'],
      summary: 'Exchange Information',
      description:
        'Current exchange trading rules and symbol information\n\n- If any symbol provided in either symbol or symbols do not exist, the endpoint will throw an error.\n- All parameters are optional.\n- permissions can support single or multiple values (e.g. SPOT, ["MARGIN","LEVERAGED"])\n- If permissions parameter not provided, the default values will be ["SPOT","MARGIN","LEVERAGED"].\n  - To display all permissions you need to specify them explicitly. (e.g. SPOT, MARGIN,...)\n\nExamples of Symbol Permissions Interpretation from the Response:\n- [["A","B"]] means you may place an order if your account has either permission "A" or permission "B".\n- [["A"],["B"]] means you can place an order if your account has permission "A" and permission "B".\n- [["A"],["B","C"]] means you can place an order if your account has permission "A" and permission "B" or permission "C". (Inclusive or is applied here, not exclusive or, so your account may have both permission "B" and permission "C".)\n\nWeight(IP): 10',
      successDescription: 'Current exchange trading rules and symbol information',
    })
    .input(
      type({
        'symbol?': type('string'),
        'symbols?': type('string'),
        'permissions?': type('string'),
      }),
    )
    .output(
      type({
        timezone: 'string',
        serverTime: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        rateLimits: type(
          type({
            rateLimitType: 'string',
            interval: 'string',
            intervalNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
            limit: 'number.integer >= -2147483648 & number.integer <= 2147483647',
          }),
        ).array(),
        exchangeFilters: type(type({})).array(),
        symbols: type(
          type({
            symbol: 'string',
            status: 'string',
            baseAsset: 'string',
            baseAssetPrecision: 'number.integer >= -2147483648 & number.integer <= 2147483647',
            quoteAsset: 'string',
            quoteAssetPrecision: 'number.integer >= -2147483648 & number.integer <= 2147483647',
            baseCommissionPrecision: 'number.integer >= -2147483648 & number.integer <= 2147483647',
            quoteCommissionPrecision:
              'number.integer >= -2147483648 & number.integer <= 2147483647',
            orderTypes: 'string[]',
            icebergAllowed: 'boolean',
            ocoAllowed: 'boolean',
            otoAllowed: 'boolean',
            quoteOrderQtyMarketAllowed: 'boolean',
            allowTrailingStop: 'boolean',
            cancelReplaceAllowed: 'boolean',
            isSpotTradingAllowed: 'boolean',
            isMarginTradingAllowed: 'boolean',
            filters: type(
              type({
                filterType: 'string',
                minPrice: 'string',
                maxPrice: 'string',
                tickSize: 'string',
              }),
            ).array(),
            permissions: 'string[]',
            permissionSets: 'string[][]',
            defaultSelfTradePreventionMode: 'string',
            allowedSelfTradePreventionModes: 'string[]',
          }),
        ).array(),
      }),
    ),
  getApiV3Depth: oc
    .route({
      method: 'GET',
      path: '/api/v3/depth',
      tags: ['Market'],
      summary: 'Order Book',
      description:
        '| Limit               | Weight(IP)  |\n|---------------------|-------------|\n| 1-100               | 5           |\n| 101-500             | 25          |\n| 501-1000            | 50          |\n| 1001-5000           | 250         |',
      successDescription: 'Order book',
    })
    .input(
      type({
        symbol: type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer <= 5000',
          ),
      }),
    )
    .output(
      type({
        lastUpdateId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        bids: 'string[][]',
        asks: 'string[][]',
      }),
    ),
  getApiV3Trades: oc
    .route({
      method: 'GET',
      path: '/api/v3/trades',
      tags: ['Market'],
      summary: 'Recent Trades List',
      description: 'Get recent trades.\n\nWeight(IP): 10',
      successDescription: 'Trade list',
    })
    .input(
      type({
        symbol: type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(type(TradeSchema).array()),
  getApiV3HistoricalTrades: oc
    .route({
      method: 'GET',
      path: '/api/v3/historicalTrades',
      tags: ['Market'],
      summary: 'Old Trade Lookup',
      description: 'Get older market trades.\n\nWeight(IP): 10',
      successDescription: 'Trade list',
    })
    .input(
      type({
        symbol: type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'fromId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type(TradeSchema).array()),
  getApiV3AggTrades: oc
    .route({
      method: 'GET',
      path: '/api/v3/aggTrades',
      tags: ['Market'],
      summary: 'Compressed/Aggregate Trades List',
      description:
        "Get compressed, aggregate trades. Trades that fill at the time, from the same order, with the same price will have the quantity aggregated.\n- If `fromId`, `startTime`, and `endTime` are not sent, the most recent aggregate trades will be returned.\n- Note that if a trade has the following values, this was a duplicate aggregate trade and marked as invalid:\n\n  p = '0' // price\n\n  q = '0' // qty\n\n  f = -1 // ﬁrst_trade_id\n\n  l = -1 // last_trade_id\n\nWeight(IP): 2",
      successDescription: 'Trade list',
    })
    .input(
      type({
        symbol: type('string'),
        'fromId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(type(AggTradeSchema).array()),
  getApiV3Klines: oc
    .route({
      method: 'GET',
      path: '/api/v3/klines',
      tags: ['Market'],
      summary: 'Kline/Candlestick Data',
      description:
        'Kline/candlestick bars for a symbol.\nKlines are uniquely identified by their open time.\n\n- If `startTime` and `endTime` are not sent, the most recent klines are returned.\n\nWeight(IP): 2',
      successDescription: 'Kline data',
    })
    .input(
      type({
        symbol: type('string'),
        interval: type(
          "'1s' | '1m' | '3m' | '5m' | '15m' | '30m' | '1h' | '2h' | '4h' | '6h' | '8h' | '12h' | '1d' | '3d' | '1w' | '1M'",
        ),
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'timeZone?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(
      type(
        type(
          type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          ).or('string'),
        ).array(),
      ).array(),
    ),
  getApiV3UiKlines: oc
    .route({
      method: 'GET',
      path: '/api/v3/uiKlines',
      tags: ['Market'],
      summary: 'UIKlines',
      description:
        'The request is similar to klines having the same parameters and response.\n\nuiKlines return modified kline data, optimized for presentation of candlestick charts.\n\nWeight(IP): 2',
      successDescription: 'UIKline data',
    })
    .input(
      type({
        symbol: type('string'),
        interval: type(
          "'1s' | '1m' | '3m' | '5m' | '15m' | '30m' | '1h' | '2h' | '4h' | '6h' | '8h' | '12h' | '1d' | '3d' | '1w' | '1M'",
        ),
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'timeZone?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(
      type(
        type(
          type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          ).or('string'),
        ).array(),
      ).array(),
    ),
  getApiV3AvgPrice: oc
    .route({
      method: 'GET',
      path: '/api/v3/avgPrice',
      tags: ['Market'],
      summary: 'Current Average Price',
      description: 'Current average price for a symbol.\n\nWeight(IP): 2',
      successDescription: 'Average price',
    })
    .input(type({ symbol: type('string') }))
    .output(
      type({
        mins: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Average price interval (in minutes)'),
        price: type('string').describe('Average price'),
        closeTime: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Last trade time'),
      }),
    ),
  getApiV3Ticker24hr: oc
    .route({
      method: 'GET',
      path: '/api/v3/ticker/24hr',
      tags: ['Market'],
      summary: '24hr Ticker Price Change Statistics',
      description:
        '24 hour rolling window price change statistics. Careful when accessing this with no symbol.\n\n- If the symbol is not sent, tickers for all symbols will be returned in an array.\n\nWeight(IP):\n- `2` for a single symbol;\n- `80` when the symbol parameter is omitted;',
      successDescription: '24hr ticker',
    })
    .input(
      type({
        'symbol?': type('string'),
        'symbols?': type('string'),
        'type?': type("'FULL' | 'MINI'"),
      }),
    )
    .output(type(TickerSchema).or(TickerListSchema)),
  getApiV3TickerTradingDay: oc
    .route({
      method: 'GET',
      path: '/api/v3/ticker/tradingDay',
      tags: ['Market'],
      summary: 'Trading Day Ticker',
      description:
        'Price change statistics for a trading day.\n\nNotes:\n- Supported values for timeZone:\n  - Hours and minutes (e.g. -1:00, 05:45)\n  - Only hours (e.g. 0, 8, 4)\n\nWeight:\n- `4` for each requested symbol.\n- The weight for this request will cap at `200` once the number of symbols in the request is more than `50`.',
      successDescription: 'Trading day ticker',
    })
    .input(
      type({
        'symbol?': type('string'),
        'symbols?': type('string'),
        'timeZone?': type('string'),
        'type?': type("'FULL' | 'MINI'"),
      }),
    )
    .output(type(DayTickerSchema).or(DayTickerListSchema)),
  getApiV3TickerPrice: oc
    .route({
      method: 'GET',
      path: '/api/v3/ticker/price',
      tags: ['Market'],
      summary: 'Symbol Price Ticker',
      description:
        'Latest price for a symbol or symbols.\n\n- If the symbol is not sent, prices for all symbols will be returned in an array.\n\nWeight(IP):\n- `2` for a single symbol;\n- `4` when the symbol parameter is omitted;',
      successDescription: 'Price ticker',
    })
    .input(type({ 'symbol?': type('string'), 'symbols?': type('string') }))
    .output(type(PriceTickerSchema).or(PriceTickerListSchema)),
  getApiV3TickerBookTicker: oc
    .route({
      method: 'GET',
      path: '/api/v3/ticker/bookTicker',
      tags: ['Market'],
      summary: 'Symbol Order Book Ticker',
      description:
        'Best price/qty on the order book for a symbol or symbols.\n\n- If the symbol is not sent, bookTickers for all symbols will be returned in an array.\n\nWeight(IP):\n- `2` for a single symbol;\n- `4` when the symbol parameter is omitted;',
      successDescription: 'Order book ticker',
    })
    .input(type({ 'symbol?': type('string'), 'symbols?': type('string') }))
    .output(type(BookTickerSchema).or(BookTickerListSchema)),
  getApiV3Ticker: oc
    .route({
      method: 'GET',
      path: '/api/v3/ticker',
      tags: ['Market'],
      summary: 'Rolling window price change statistics',
      description:
        'The window used to compute statistics is typically slightly wider than requested windowSize.\n\nopenTime for /api/v3/ticker always starts on a minute, while the closeTime is the current time of the request. As such, the effective window might be up to 1 minute wider than requested.\n\nE.g. If the closeTime is 1641287867099 (January 04, 2022 09:17:47:099 UTC) , and the windowSize is 1d. the openTime will be: 1641201420000 (January 3, 2022, 09:17:00 UTC)\n\nWeight(IP): 4 for each requested symbol regardless of windowSize.\n\nThe weight for this request will cap at 200 once the number of symbols in the request is more than 50.',
      successDescription: 'Rolling price ticker',
    })
    .input(
      type({
        'symbol?': type('string'),
        'symbols?': type('string'),
        'windowSize?': type('string'),
        'type?': type('string'),
      }),
    )
    .output(
      type({
        symbol: 'string',
        priceChange: 'string',
        priceChangePercent: 'string',
        weightedAvgPrice: 'string',
        openPrice: 'string',
        highPrice: 'string',
        lowPrice: 'string',
        lastPrice: 'string',
        volume: 'string',
        quoteVolume: 'string',
        openTime: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        closeTime: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        firstId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        lastId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        count: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
  postApiV3OrderTest: oc
    .route({
      method: 'POST',
      path: '/api/v3/order/test',
      tags: ['Trade'],
      summary: 'Test New Order (TRADE)',
      description:
        'Test new order creation and signature/recvWindow long.\nCreates and validates a new order but does not send it into the matching engine.\n\nWeight(IP):\n  - Without computeCommissionRates: `1`\n  - With computeCommissionRates: `20`',
    })
    .input(
      type({
        symbol: type('string'),
        side: type("'SELL' | 'BUY'"),
        type: type(
          "'LIMIT' | 'MARKET' | 'STOP_LOSS' | 'STOP_LOSS_LIMIT' | 'TAKE_PROFIT' | 'TAKE_PROFIT_LIMIT' | 'LIMIT_MAKER'",
        ),
        'timeInForce?': type("'GTC' | 'IOC' | 'FOK'"),
        'quantity?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'quoteOrderQty?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'price?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'newClientOrderId?': type('string'),
        'strategyId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'strategyType?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'stopPrice?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'trailingDelta?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'icebergQty?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'newOrderRespType?': type("'ACK' | 'RESULT' | 'FULL'"),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'computeCommissionRates?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(type({})),
  getApiV3Order: oc
    .route({
      method: 'GET',
      path: '/api/v3/order',
      tags: ['Trade'],
      summary: 'Query Order (USER_DATA)',
      description:
        "Check an order's status.\n\n- Either `orderId` or `origClientOrderId` must be sent.\n- For some historical orders `cummulativeQuoteQty` will be < 0, meaning the data is not available at this time.\n\nWeight(IP): 4",
      successDescription: 'Order details',
    })
    .input(
      type({
        symbol: type('string'),
        'orderId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'origClientOrderId?': type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(OrderDetailsSchema),
  postApiV3Order: oc
    .route({
      method: 'POST',
      path: '/api/v3/order',
      tags: ['Trade'],
      summary: 'New Order (TRADE)',
      description:
        'Send in a new order.\n\n- `LIMIT_MAKER` are `LIMIT` orders that will be rejected if they would immediately match and trade as a taker.\n- `STOP_LOSS` and `TAKE_PROFIT` will execute a `MARKET` order when the `stopPrice` is reached.\n- Any `LIMIT` or `LIMIT_MAKER` type order can be made an iceberg order by sending an `icebergQty`.\n- Any order with an `icebergQty` MUST have `timeInForce` set to `GTC`.\n- `MARKET` orders using `quantity` specifies how much a user wants to buy or sell based on the market price.\n- `MARKET` orders using `quoteOrderQty` specifies the amount the user wants to spend (when buying) or receive (when selling) of the quote asset; the correct quantity will be determined based on the market liquidity and `quoteOrderQty`.\n- `MARKET` orders using `quoteOrderQty` will not break `LOT_SIZE` filter rules; the order will execute a quantity that will have the notional value as close as possible to `quoteOrderQty`.\n- same `newClientOrderId` can be accepted only when the previous one is filled, otherwise the order will be rejected.\n\nTrigger order price rules against market price for both `MARKET` and `LIMIT` versions:\n\n- Price above market price: `STOP_LOSS` `BUY`, `TAKE_PROFIT` `SELL`\n- Price below market price: `STOP_LOSS` `SELL`, `TAKE_PROFIT` `BUY`\n\n\nWeight(IP): 1',
      successDescription: 'Order result',
    })
    .input(
      type({
        symbol: type('string'),
        side: type("'SELL' | 'BUY'"),
        type: type(
          "'LIMIT' | 'MARKET' | 'STOP_LOSS' | 'STOP_LOSS_LIMIT' | 'TAKE_PROFIT' | 'TAKE_PROFIT_LIMIT' | 'LIMIT_MAKER'",
        ),
        'timeInForce?': type("'GTC' | 'IOC' | 'FOK'"),
        'quantity?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'quoteOrderQty?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'price?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'newClientOrderId?': type('string'),
        'strategyId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'strategyType?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'stopPrice?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'trailingDelta?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'icebergQty?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'newOrderRespType?': type("'ACK' | 'RESULT' | 'FULL'"),
        'selfTradePreventionMode?': type(
          "'EXPIRE_TAKER' | 'EXPIRE_MAKER' | 'EXPIRE_BOTH' | 'NONE'",
        ),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type(type(OrderResponseAckSchema).or(OrderResponseResultSchema)).or(OrderResponseFullSchema),
    ),
  deleteApiV3Order: oc
    .route({
      method: 'DELETE',
      path: '/api/v3/order',
      tags: ['Trade'],
      summary: 'Cancel Order (TRADE)',
      description:
        'Cancel an active order.\n\nEither `orderId` or `origClientOrderId` must be sent.\n\nWeight(IP): 1',
      successDescription: 'Cancelled order',
    })
    .input(
      type({
        symbol: type('string'),
        'orderId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'origClientOrderId?': type('string'),
        'newClientOrderId?': type('string'),
        'cancelRestrictions?': type("'ONLY_NEW' | 'ONLY_PARTIALLY_FILLED'"),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(OrderSchema),
  postApiV3OrderCancelReplace: oc
    .route({
      method: 'POST',
      path: '/api/v3/order/cancelReplace',
      tags: ['Trade'],
      summary: 'Cancel an Existing Order and Send a New Order (Trade)',
      description:
        'Cancels an existing order and places a new order on the same symbol.\n\nFilters and Order Count are evaluated before the processing of the cancellation and order placement occurs.\n\nA new order that was not attempted (i.e. when newOrderResult: NOT_ATTEMPTED), will still increase the order count by 1.\n\nWeight(IP): 1',
      successDescription: 'Operation details',
    })
    .input(
      type({
        symbol: type('string'),
        side: type("'SELL' | 'BUY'"),
        type: type(
          "'LIMIT' | 'MARKET' | 'STOP_LOSS' | 'STOP_LOSS_LIMIT' | 'TAKE_PROFIT' | 'TAKE_PROFIT_LIMIT' | 'LIMIT_MAKER'",
        ),
        cancelReplaceMode: type('string'),
        'cancelRestrictions?': type("'ONLY_NEW' | 'ONLY_PARTIALLY_FILLED'"),
        'timeInForce?': type("'GTC' | 'IOC' | 'FOK'"),
        'quantity?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'quoteOrderQty?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'price?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'cancelNewClientOrderId?': type('string'),
        'cancelOrigClientOrderId?': type('string'),
        'cancelOrderId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'newClientOrderId?': type('string'),
        'strategyId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'strategyType?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'stopPrice?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'trailingDelta?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'icebergQty?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'newOrderRespType?': type("'ACK' | 'RESULT' | 'FULL'"),
        'selfTradePreventionMode?': type(
          "'EXPIRE_TAKER' | 'EXPIRE_MAKER' | 'EXPIRE_BOTH' | 'NONE'",
        ),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        cancelResult: 'string',
        newOrderResult: 'string',
        cancelResponse: type({
          symbol: 'string',
          origClientOrderId: 'string',
          orderId: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          orderListId: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          clientOrderId: 'string',
          price: 'string',
          origQty: 'string',
          executedQty: 'string',
          cummulativeQuoteQty: 'string',
          status: 'string',
          timeInForce: 'string',
          type: 'string',
          side: 'string',
          selfTradePreventionMode: 'string',
          'transactTime?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        }),
        newOrderResponse: type({
          symbol: 'string',
          orderId: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          orderListId: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          clientOrderId: 'string',
          transactTime: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          price: 'string',
          origQty: 'string',
          executedQty: 'string',
          cummulativeQuoteQty: 'string',
          status: 'string',
          timeInForce: 'string',
          type: 'string',
          side: 'string',
          workingTime: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          fills: type('string[]').and(type('unknown[] <= 0')),
          selfTradePreventionMode: 'string',
        }),
      }),
    ),
  getApiV3OpenOrders: oc
    .route({
      method: 'GET',
      path: '/api/v3/openOrders',
      tags: ['Trade'],
      summary: 'Current Open Orders (USER_DATA)',
      description:
        'Get all open orders on a symbol. Careful when accessing this with no symbol.\n\nWeight(IP):\n- `6` for a single symbol;\n- `80` when the symbol parameter is omitted;',
      successDescription: 'Current open orders',
    })
    .input(
      type({
        'symbol?': type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(type(OrderDetailsSchema).array()),
  deleteApiV3OpenOrders: oc
    .route({
      method: 'DELETE',
      path: '/api/v3/openOrders',
      tags: ['Trade'],
      summary: 'Cancel all Open Orders on a Symbol (TRADE)',
      description:
        'Cancels all active orders on a symbol.\nThis includes OCO orders.\n\nWeight(IP): 1',
      successDescription: 'Cancelled orders',
    })
    .input(
      type({
        symbol: type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(type(type(OrderSchema).or(OcoOrderSchema)).array()),
  getApiV3AllOrders: oc
    .route({
      method: 'GET',
      path: '/api/v3/allOrders',
      tags: ['Trade'],
      summary: 'All Orders (USER_DATA)',
      description:
        'Get all account orders; active, canceled, or filled..\n\n- If `orderId` is set, it will get orders >= that `orderId`. Otherwise most recent orders are returned.\n- For some historical orders `cummulativeQuoteQty` will be < 0, meaning the data is not available at this time.\n- If `startTime` and/or `endTime` provided, `orderId` is not required\n\nWeight(IP): 20',
      successDescription: 'Current open orders',
    })
    .input(
      type({
        symbol: type('string'),
        'orderId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(type(OrderDetailsSchema).array()),
  postApiV3OrderListOco: oc
    .route({
      method: 'POST',
      path: '/api/v3/orderList/oco',
      tags: ['Trade'],
      summary: 'New Order list - OCO (TRADE)',
      description:
        'Send in an one-cancels-the-other (OCO) pair, where activation of one order immediately cancels the other.\n\n- An `OCO` has 2 orders called the above order and below order.\n- One of the orders must be a `LIMIT_MAKER` order and the other must be `STOP_LOSS` or`STOP_LOSS_LIMIT` order.\n- Price restrictions:\n    - If the `OCO` is on the `SELL` side: `LIMIT_MAKER` price > Last Traded Price > stopPrice\n    - If the `OCO` is on the `BUY` side: `LIMIT_MAKER` price < Last Traded Price < stopPrice\n- OCOs add 2 orders to the unfilled order count, `EXCHANGE_MAX_ORDERS` filter, and the `MAX_NUM_ORDERS` filter.\n\nWeight(IP): 1',
      successDescription: 'New OCO details',
    })
    .input(
      type({
        symbol: type('string'),
        'listClientOrderId?': type('string'),
        side: type("'SELL' | 'BUY'"),
        quantity: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        aboveType: type('string'),
        'aboveClientOrderId?': type('string'),
        'aboveIcebergQty?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'abovePrice?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'aboveStopPrice?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'aboveTrailingDelta?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'aboveTimeInForce?': type("'GTC' | 'IOC' | 'FOK'"),
        'aboveStrategyId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'aboveStrategyType?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        belowType: type('string'),
        'belowClientOrderId?': type('string'),
        'belowIcebergQty?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'belowPrice?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'belowStopPrice?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'belowTrailingDelta?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'belowTimeInForce?': type("'GTC' | 'IOC' | 'FOK'"),
        'belowStrategyId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'belowStrategyType?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'newOrderRespType?': type("'ACK' | 'RESULT' | 'FULL'"),
        'selfTradePreventionMode?': type(
          "'EXPIRE_TAKER' | 'EXPIRE_MAKER' | 'EXPIRE_BOTH' | 'NONE'",
        ),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        orderListId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        contingencyType: 'string',
        listStatusType: 'string',
        listOrderStatus: 'string',
        listClientOrderId: 'string',
        transactionTime: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        symbol: 'string',
        orders: type(
          type({
            symbol: 'string',
            orderId: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            clientOrderId: 'string',
          }),
        ).array(),
        orderReports: type(
          type({
            symbol: 'string',
            orderId: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            orderListId: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            clientOrderId: 'string',
            transactTime: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            price: 'string',
            origQty: 'string',
            executedQty: 'string',
            cummulativeQuoteQty: 'string',
            status: 'string',
            timeInForce: 'string',
            type: 'string',
            side: 'string',
            stopPrice: 'string',
            workingTime: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            selfTradePreventionMode: 'string',
          }),
        ).array(),
      }),
    ),
  postApiV3OrderListOto: oc
    .route({
      method: 'POST',
      path: '/api/v3/orderList/oto',
      tags: ['Trade'],
      summary: 'New Order List - OTO (TRADE)',
      description:
        'Places an `OTO`.\n- An `OTO` (One-Triggers-the-Other) is an order list comprised of 2 orders.\n- The first order is called the working order and must be `LIMIT` or `LIMIT_MAKER`. Initially, only the working order goes on the order book.\n- The second order is called the pending order. It can be any order type except for `MARKET` orders using parameter `quoteOrderQty`. The pending order is only placed on the order book when the working order gets fully filled.\n- If either the working order or the pending order is cancelled individually, the other order in the order list will also be canceled or expired.\n- When the order list is placed, if the working order gets immediately fully filled, the placement response will show the working order as `FILLED` but the pending order will still appear as `PENDING_NEW`. You need to query the status of the pending order again to see its updated status.\n- OTOs add 2 orders to the unfilled order count, `EXCHANGE_MAX_NUM_ORDERS` filter and `MAX_NUM_ORDERS` filter.\n\nWeight: 1',
      successDescription: 'New OTO details',
    })
    .input(
      type({
        symbol: type('string'),
        'listClientOrderId?': type('string'),
        'newOrderRespType?': type("'ACK' | 'RESULT' | 'FULL'"),
        'selfTradePreventionMode?': type(
          "'EXPIRE_TAKER' | 'EXPIRE_MAKER' | 'EXPIRE_BOTH' | 'NONE'",
        ),
        workingType: type("'LIMIT' | 'LIMIT_MAKER'"),
        workingSide: type("'BUY' | 'SELL'"),
        'workingClientOrderId?': type('string'),
        workingPrice: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        workingQuantity: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        workingIcebergQty: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'workingTimeInForce?': type("'GTC' | 'IOC' | 'FOK'"),
        'workingStrategyId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'workingStrategyType?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        pendingType: type(
          "'LIMIT' | 'MARKET' | 'STOP_LOSS' | 'STOP_LOSS_LIMIT' | 'TAKE_PROFIT' | 'TAKE_PROFIT_LIMIT' | 'LIMIT_MAKER'",
        ),
        pendingSide: type("'BUY' | 'SELL'"),
        'pendingClientOrderId?': type('string'),
        'pendingPrice?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'pendingStopPrice?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'pendingTrailingDelta?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        pendingQuantity: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'pendingIcebergQty?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'pendingTimeInForce?': type("'GTC' | 'IOC' | 'FOK'"),
        'pendingStrategyId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'pendingStrategyType?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        orderListId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        contingencyType: 'string',
        listStatusType: 'string',
        listOrderStatus: 'string',
        listClientOrderId: 'string',
        transactionTime: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        symbol: 'string',
        orders: type(
          type({
            symbol: 'string',
            orderId: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            clientOrderId: 'string',
          }),
        ).array(),
        orderReports: type(
          type({
            symbol: 'string',
            orderId: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            orderListId: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            clientOrderId: 'string',
            transactTime: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            price: 'string',
            origQty: 'string',
            executedQty: 'string',
            cummulativeQuoteQty: 'string',
            status: 'string',
            timeInForce: 'string',
            type: 'string',
            side: 'string',
            workingTime: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            selfTradePreventionMode: 'string',
          }),
        ).array(),
      }),
    ),
  postApiV3OrderListOtoco: oc
    .route({
      method: 'POST',
      path: '/api/v3/orderList/otoco',
      tags: ['Trade'],
      summary: 'New Order List - OTOCO (TRADE)',
      description:
        'Place an `OTOCO`.\n- An `OTOCO` (One-Triggers-One-Cancels-the-Other) is an order list comprised of 3 orders.\n- The first order is called the working order and must be `LIMIT` or `LIMIT_MAKER`. Initially, only the working order goes on the order book.\n  - The behavior of the working order is the same as the `OTO`.\n- `OTOCO` has 2 pending orders (pending above and pending below), forming an `OCO` pair. The pending orders are only placed on the order book when the working order gets fully filled.\n  - The rules of the pending above and pending below follow the same rules as the Order List `OCO`.\n- OTOCOs add 3 orders against the unfilled order count, `EXCHANGE_MAX_NUM_ORDERS` filter, and `MAX_NUM_ORDERS` filter.\n\nWeight: 1',
      successDescription: 'New OTOCO details',
    })
    .input(
      type({
        symbol: type('string'),
        'listClientOrderId?': type('string'),
        'newOrderRespType?': type("'ACK' | 'RESULT' | 'FULL'"),
        'selfTradePreventionMode?': type(
          "'EXPIRE_TAKER' | 'EXPIRE_MAKER' | 'EXPIRE_BOTH' | 'NONE'",
        ),
        workingType: type("'LIMIT' | 'LIMIT_MAKER'"),
        workingSide: type("'BUY' | 'SELL'"),
        'workingClientOrderId?': type('string'),
        workingPrice: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        workingQuantity: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        workingIcebergQty: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'workingTimeInForce?': type("'GTC' | 'IOC' | 'FOK'"),
        'workingStrategyId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'workingStrategyType?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        pendingSide: type("'BUY' | 'SELL'"),
        pendingQuantity: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        pendingAboveType: type("'LIMIT_MAKER' | 'STOP_LOSS' | 'STOP_LOSS_LIMIT'"),
        'pendingAboveClientOrderId?': type('string'),
        'pendingAbovePrice?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'pendingAboveStopPrice?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'pendingAboveTrailingDelta?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'pendingAboveIcebergQty?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'pendingAboveTimeInForce?': type("'GTC' | 'IOC' | 'FOK'"),
        'pendingAboveStrategyId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'pendingAboveStrategyType?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'pendingBelowType?': type("'LIMIT_MAKER' | 'STOP_LOSS' | 'STOP_LOSS_LIMIT'"),
        'pendingBelowClientOrderId?': type('string'),
        'pendingBelowPrice?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'pendingBelowStopPrice?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'pendingBelowTrailingDelta?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'pendingBelowIcebergQty?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'pendingBelowTimeInForce?': type("'GTC' | 'IOC' | 'FOK'"),
        'pendingBelowStrategyId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'pendingBelowStrategyType?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        orderListId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        contingencyType: 'string',
        listStatusType: 'string',
        listOrderStatus: 'string',
        listClientOrderId: 'string',
        transactionTime: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        symbol: 'string',
        orders: type(
          type({
            symbol: 'string',
            orderId: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            clientOrderId: 'string',
          }),
        ).array(),
        orderReports: type(
          type({
            symbol: 'string',
            orderId: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            orderListId: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            clientOrderId: 'string',
            transactTime: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            price: 'string',
            origQty: 'string',
            executedQty: 'string',
            cummulativeQuoteQty: 'string',
            status: 'string',
            timeInForce: 'string',
            type: 'string',
            side: 'string',
            workingTime: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            selfTradePreventionMode: 'string',
          }),
        ).array(),
      }),
    ),
  getApiV3OrderList: oc
    .route({
      method: 'GET',
      path: '/api/v3/orderList',
      tags: ['Trade'],
      summary: 'Query OCO (USER_DATA)',
      description:
        'Retrieves a specific OCO based on provided optional parameters\n\nWeight(IP): 4',
      successDescription: 'OCO details',
    })
    .input(
      type({
        'orderListId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'origClientOrderId?': type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        orderListId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        contingencyType: 'string',
        listStatusType: 'string',
        listOrderStatus: 'string',
        listClientOrderId: 'string',
        transactionTime: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        symbol: 'string',
        orders: type(
          type({
            symbol: 'string',
            orderId: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            clientOrderId: 'string',
          }),
        ).array(),
      }),
    ),
  deleteApiV3OrderList: oc
    .route({
      method: 'DELETE',
      path: '/api/v3/orderList',
      tags: ['Trade'],
      summary: 'Cancel OCO (TRADE)',
      description:
        'Cancel an entire Order List\n\nCanceling an individual leg will cancel the entire OCO\n\nWeight(IP): 1',
      successDescription: 'Report on deleted OCO',
    })
    .input(
      type({
        symbol: type('string'),
        'orderListId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'listClientOrderId?': type('string'),
        'newClientOrderId?': type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(OcoOrderSchema),
  getApiV3AllOrderList: oc
    .route({
      method: 'GET',
      path: '/api/v3/allOrderList',
      tags: ['Trade'],
      summary: 'Query all OCO (USER_DATA)',
      description: 'Retrieves all OCO based on provided optional parameters\n\nWeight(IP): 20',
      successDescription: 'List of OCO orders',
    })
    .input(
      type({
        'fromId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type(
        type({
          orderListId: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          contingencyType: 'string',
          listStatusType: 'string',
          listOrderStatus: 'string',
          listClientOrderId: 'string',
          transactionTime: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          symbol: 'string',
          isIsolated: 'boolean',
          orders: type(
            type({
              symbol: 'string',
              orderId: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                ),
              clientOrderId: 'string',
            }),
          ).array(),
        }),
      ).array(),
    ),
  getApiV3OpenOrderList: oc
    .route({
      method: 'GET',
      path: '/api/v3/openOrderList',
      tags: ['Trade'],
      summary: 'Query Open OCO (USER_DATA)',
      description: 'Weight(IP): 6',
      successDescription: 'List of OCO orders',
    })
    .input(
      type({
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type(
        type({
          orderListId: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          contingencyType: 'string',
          listStatusType: 'string',
          listOrderStatus: 'string',
          listClientOrderId: 'string',
          transactionTime: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          symbol: 'string',
          orders: type(
            type({
              symbol: 'string',
              orderId: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                ),
              clientOrderId: 'string',
            }),
          ).array(),
        }),
      ).array(),
    ),
  postApiV3SorOrder: oc
    .route({
      method: 'POST',
      path: '/api/v3/sor/order',
      tags: ['Trade'],
      summary: 'New order using SOR (TRADE)',
      description: 'Weight(IP): 6',
      successDescription: 'New order details',
    })
    .input(
      type({
        symbol: type('string'),
        side: type("'SELL' | 'BUY'"),
        type: type(
          "'LIMIT' | 'MARKET' | 'STOP_LOSS' | 'STOP_LOSS_LIMIT' | 'TAKE_PROFIT' | 'TAKE_PROFIT_LIMIT' | 'LIMIT_MAKER'",
        ),
        'timeInForce?': type("'GTC' | 'IOC' | 'FOK'"),
        quantity: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'price?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'newClientOrderId?': type('string'),
        'strategyId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'strategyType?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'icebergQty?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'newOrderRespType?': type("'ACK' | 'RESULT' | 'FULL'"),
        'selfTradePreventionMode?': type(
          "'EXPIRE_TAKER' | 'EXPIRE_MAKER' | 'EXPIRE_BOTH' | 'NONE'",
        ),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        symbol: 'string',
        orderId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        orderListId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        clientOrderId: 'string',
        transactTime: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        price: 'string',
        origQty: 'string',
        executedQty: 'string',
        cummulativeQuoteQty: 'string',
        status: 'string',
        timeInForce: 'string',
        type: 'string',
        side: 'string',
        workingTime: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        fills: type(
          type({
            matchType: 'string',
            price: 'string',
            qty: 'string',
            commission: 'string',
            commissionAsset: 'string',
            tradeId: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            allocId: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          }),
        ).array(),
        workingFloor: 'string',
        selfTradePreventionMode: 'string',
        usedSor: 'boolean',
      }),
    ),
  postApiV3SorOrderTest: oc
    .route({
      method: 'POST',
      path: '/api/v3/sor/order/test',
      tags: ['Trade'],
      summary: 'Test new order using SOR (TRADE)',
      description:
        'Test new order creation and signature/recvWindow using smart order routing (SOR).\nCreates and validates a new order but does not send it into the matching engine.\n\nWeight(IP):\n  - Without computeCommissionRates: `1`\n  - With computeCommissionRates: `20`',
      successDescription: 'Test new order',
    })
    .input(
      type({
        symbol: type('string'),
        side: type("'SELL' | 'BUY'"),
        type: type(
          "'LIMIT' | 'MARKET' | 'STOP_LOSS' | 'STOP_LOSS_LIMIT' | 'TAKE_PROFIT' | 'TAKE_PROFIT_LIMIT' | 'LIMIT_MAKER'",
        ),
        'timeInForce?': type("'GTC' | 'IOC' | 'FOK'"),
        quantity: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'price?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'newClientOrderId?': type('string'),
        'strategyId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'strategyType?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'icebergQty?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'newOrderRespType?': type("'ACK' | 'RESULT' | 'FULL'"),
        'selfTradePreventionMode?': type(
          "'EXPIRE_TAKER' | 'EXPIRE_MAKER' | 'EXPIRE_BOTH' | 'NONE'",
        ),
        'computeCommissionRates?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(type({})),
  getApiV3Account: oc
    .route({
      method: 'GET',
      path: '/api/v3/account',
      tags: ['Trade'],
      summary: 'Account Information (USER_DATA)',
      description: 'Get current account information.\n\nWeight(IP): 20',
      successDescription: 'Account details',
    })
    .input(
      type({
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(AccountSchema),
  getApiV3MyTrades: oc
    .route({
      method: 'GET',
      path: '/api/v3/myTrades',
      tags: ['Trade'],
      summary: 'Account Trade List (USER_DATA)',
      description:
        "Get trades for a specific account and symbol.\n\nIf `fromId` is set, it will get id >= that `fromId`. Otherwise most recent orders are returned.\n\nThe time between startTime and endTime can't be longer than 24 hours.\nThese are the supported combinations of all parameters:\n\n  symbol\n\n  symbol + orderId\n\n  symbol + startTime\n\n  symbol + endTime\n\n  symbol + fromId\n\n  symbol + startTime + endTime\n\n  symbol+ orderId + fromId\n\nWeight(IP): 20",
      successDescription: 'List of trades',
    })
    .input(
      type({
        symbol: type('string'),
        'orderId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'fromId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(type(MyTradeSchema).array()),
  getApiV3RateLimitOrder: oc
    .route({
      method: 'GET',
      path: '/api/v3/rateLimit/order',
      tags: ['Trade'],
      summary: 'Query Current Order Count Usage (TRADE)',
      description:
        "Displays the user's current order count usage for all intervals.\n\nWeight(IP): 40",
      successDescription: 'Order rate limits',
    })
    .input(
      type({
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type(
        type({
          rateLimitType: 'string',
          interval: 'string',
          intervalNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
          limit: 'number.integer >= -2147483648 & number.integer <= 2147483647',
          'count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        }),
      ).array(),
    ),
  getApiV3MyPreventedMatches: oc
    .route({
      method: 'GET',
      path: '/api/v3/myPreventedMatches',
      tags: ['Trade'],
      summary: 'Query Prevented Matches',
      description:
        'Displays the list of orders that were expired because of STP.\n\nFor additional information on what a Prevented match is, as well as Self Trade Prevention (STP), please refer to our STP FAQ page.\n\nThese are the combinations supported:\n\n* symbol + preventedMatchId\n* symbol + orderId\n* symbol + orderId + fromPreventedMatchId (limit will default to 500)\n* symbol + orderId + fromPreventedMatchId + limit\n\nWeight(IP):\n\nCase \t                          Weight\nIf symbol is invalid: \t        2\nQuerying by preventedMatchId: \t2\nQuerying by orderId: \t          20',
      successDescription: 'Order list that were expired due to STP',
    })
    .input(
      type({
        symbol: type('string'),
        'preventedMatchId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'orderId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'fromPreventedMatchId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type(
        type({
          symbol: 'string',
          preventedMatchId: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          takerOrderId: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          makerOrderId: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          tradeGroupId: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          selfTradePreventionMode: 'string',
          price: 'string',
          makerPreventedQuantity: 'string',
          transactTime: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        }),
      ).array(),
    ),
  getApiV3MyAllocations: oc
    .route({
      method: 'GET',
      path: '/api/v3/myAllocations',
      tags: ['Trade'],
      summary: 'Query Allocations (USER_DATA)',
      description:
        "Retrieves allocations resulting from SOR order placement.\n\nWeight: 20\n\nSupported parameter combinations:\nParameters \t                          Response\nsymbol \t                              allocations from oldest to newest\nsymbol + startTime \t                  oldest allocations since startTime\nsymbol + endTime \t                    newest allocations until endTime\nsymbol + startTime + endTime \t        allocations within the time range\nsymbol + fromAllocationId \t          allocations by allocation ID\nsymbol + orderId \t                    allocations related to an order starting with oldest\nsymbol + orderId + fromAllocationId \tallocations related to an order by allocation ID\n\nNote: The time between startTime and endTime can't be longer than 24 hours.",
      successDescription: 'Allocations resulting from SOR order placement',
    })
    .input(
      type({
        symbol: type('string'),
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'fromAllocationId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'orderId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type(
        type({
          symbol: 'string',
          allocationId: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          allocationType: 'string',
          orderId: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          orderListId: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          price: 'string',
          qty: 'string',
          quoteQty: 'string',
          commission: 'string',
          commissionAsset: 'string',
          time: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          isBuyer: 'boolean',
          isMaker: 'boolean',
          isAllocator: 'boolean',
        }),
      ).array(),
    ),
  getApiV3AccountCommission: oc
    .route({
      method: 'GET',
      path: '/api/v3/account/commission',
      tags: ['Trade'],
      summary: 'Query Commission Rates (USER_DATA)',
      description: 'Get current account commission rates.\n\nWeight: 20',
      successDescription: 'Current account commission rates.',
    })
    .input(
      type({
        symbol: type('string'),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        symbol: 'string',
        standardCommission: type({
          maker: 'string',
          taker: 'string',
          buyer: 'string',
          seller: 'string',
        }).describe('Standard commission rates on trades from the order.'),
        taxCommission: type({
          maker: 'string',
          taker: 'string',
          buyer: 'string',
          seller: 'string',
        }).describe('Tax commission rates for trades from the order.'),
        discount: type({
          'enabledForAccount?': 'boolean',
          'enabledForSymbol?': 'boolean',
          'discountAsset?': 'string',
          'discount?': type('string').describe(
            'Standard commission is reduced by this rate when paying commission in BNB.',
          ),
        }).describe('Discount commission when paying in BNB.'),
      }),
    ),
  getSapiV1MarginBorrowRepay: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/margin/borrow-repay',
      tags: ['Margin'],
      summary: 'Query borrow/repay records in Margin account(USER_DATA)',
      description:
        'Query borrow/repay records in Margin account\n\n- txId or startTime must be sent. txId takes precedence. Response in descending order\n- If an asset is sent, data within 30 days before endTime; If an asset is not sent, data within 7 days before endTime\n- If neither startTime nor endTime is sent, the recent 7-day data will be returned.\n- startTime set as endTime - 7 days by default, endTime set as current time by default\n\nWeight(IP): 10',
      successDescription: 'Margin account borrow/repay',
    })
    .input(
      type({
        asset: type('string'),
        'isolatedSymbol?': type('string'),
        'txId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'current?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        type: type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        rows: type(
          type({
            'isolatedSymbol?': type('string').describe(
              'Isolated symbol, will not be returned for crossed margin',
            ),
            'amount?': type('string').describe('Total amount borrowed/repaid'),
            asset: 'string',
            'interest?': type('string').describe('Interest repaid'),
            principal: type('string').describe('Principal repaid'),
            status: type('string').describe(
              'one of PENDING (pending execution), CONFIRMED (successfully execution), FAILED (execution failed, nothing happened to your account)',
            ),
            timestamp: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            txId: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          }),
        ).array(),
        total: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    ),
  postSapiV1MarginBorrowRepay: oc
    .route({
      method: 'POST',
      path: '/sapi/v1/margin/borrow-repay',
      tags: ['Margin'],
      summary: 'Margin account borrow/repay(MARGIN)',
      description: 'Margin account borrow/repay(MARGIN)\n\nWeight(UID): 3000',
      successDescription: 'Margin account borrow/repay',
    })
    .input(
      type({
        asset: type('string'),
        isIsolated: type('string'),
        symbol: type('string'),
        amount: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        type: type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        tranId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
  getSapiV1MarginTransfer: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/margin/transfer',
      tags: ['Margin'],
      summary: 'Get Cross Margin Transfer History (USER_DATA)',
      description:
        '- Response in descending order\n- Returns data for last 7 days by default\n- Set `archived` to `true` to query data from 6 months ago\n\nWeight(IP): 1',
      successDescription: 'Margin account transfer history, response in descending order',
    })
    .input(
      type({
        'asset?': type('string'),
        'type?': type("'ROLL_IN' | 'ROLL_OUT'"),
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'current?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'isolatedSymbol?': type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        rows: type(
          type({
            amount: 'string',
            asset: 'string',
            status: 'string',
            timestamp: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            txId: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            type: 'string',
          }),
        ).array(),
        total: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    ),
  getSapiV1MarginAllAssets: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/margin/allAssets',
      tags: ['Margin'],
      summary: 'Get All Margin Assets (MARKET_DATA)',
      description: 'Weight(IP): 1',
      successDescription: 'Assets details',
    })
    .input(type({ asset: type('string') }))
    .output(
      type(
        type({
          assetFullName: 'string',
          assetName: 'string',
          isBorrowable: 'boolean',
          isMortgageable: 'boolean',
          userMinBorrow: 'string',
          userMinRepay: 'string',
        }),
      ).array(),
    ),
  getSapiV1MarginAllPairs: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/margin/allPairs',
      tags: ['Margin'],
      summary: 'Get All Cross Margin Pairs (MARKET_DATA)',
      description: 'Weight(IP): 1',
      successDescription: 'Margin pairs',
    })
    .input(type({ symbol: type('string') }))
    .output(
      type(
        type({
          base: 'string',
          id: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          isBuyAllowed: 'boolean',
          isMarginTrade: 'boolean',
          isSellAllowed: 'boolean',
          quote: 'string',
          symbol: 'string',
        }),
      ).array(),
    ),
  getSapiV1MarginPriceIndex: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/margin/priceIndex',
      tags: ['Margin'],
      summary: 'Query Margin PriceIndex (MARKET_DATA)',
      description: 'Weight(IP): 10',
      successDescription: 'Price index',
    })
    .input(type({ symbol: type('string') }))
    .output(
      type({
        calcTime: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        price: 'string',
        symbol: 'string',
      }),
    ),
  getSapiV1MarginOrder: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/margin/order',
      tags: ['Margin'],
      summary: "Query Margin Account's Order (USER_DATA)",
      description:
        '- Either `orderId` or `origClientOrderId` must be sent.\n- For some historical orders `cummulativeQuoteQty` will be < 0, meaning the data is not available at this time.\n\nWeight(IP): 10',
      successDescription: 'Interest History, response in descending order',
    })
    .input(
      type({
        symbol: type('string'),
        'isIsolated?': type("'TRUE' | 'FALSE'"),
        'orderId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'origClientOrderId?': type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(MarginOrderDetailSchema),
  postSapiV1MarginOrder: oc
    .route({
      method: 'POST',
      path: '/sapi/v1/margin/order',
      tags: ['Margin'],
      summary: 'Margin Account New Order (TRADE)',
      description: 'Post a new order for margin account.\n\nWeight(UID): 6',
      successDescription: 'Margin order info',
    })
    .input(
      type({
        symbol: type('string'),
        'isIsolated?': type("'TRUE' | 'FALSE'"),
        side: type("'SELL' | 'BUY'"),
        type: type(
          "'LIMIT' | 'MARKET' | 'STOP_LOSS' | 'STOP_LOSS_LIMIT' | 'TAKE_PROFIT' | 'TAKE_PROFIT_LIMIT' | 'LIMIT_MAKER'",
        ),
        quantity: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'quoteOrderQty?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'price?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'stopPrice?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'newClientOrderId?': type('string'),
        'icebergQty?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'newOrderRespType?': type("'ACK' | 'RESULT' | 'FULL'"),
        'sideEffectType?': type("'NO_SIDE_EFFECT' | 'MARGIN_BUY' | 'AUTO_REPAY'"),
        'timeInForce?': type("'GTC' | 'IOC' | 'FOK'"),
        autoRepayAtCancel: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'selfTradePreventionMode?': type(
          "'EXPIRE_TAKER' | 'EXPIRE_MAKER' | 'EXPIRE_BOTH' | 'NONE'",
        ),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type(type(MarginOrderResponseAckSchema).or(MarginOrderResponseResultSchema)).or(
        MarginOrderResponseFullSchema,
      ),
    ),
  deleteSapiV1MarginOrder: oc
    .route({
      method: 'DELETE',
      path: '/sapi/v1/margin/order',
      tags: ['Margin'],
      summary: 'Margin Account Cancel Order (TRADE)',
      description:
        'Cancel an active order for margin account.\n\nEither `orderId` or `origClientOrderId` must be sent.\n\nWeight(IP): 10',
      successDescription: 'Cancelled margin order details',
    })
    .input(
      type({
        symbol: type('string'),
        'isIsolated?': type("'TRUE' | 'FALSE'"),
        'orderId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'origClientOrderId?': type('string'),
        'newClientOrderId?': type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(MarginOrderSchema),
  getSapiV1MarginInterestHistory: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/margin/interestHistory',
      tags: ['Margin'],
      summary: 'Get Interest History (USER_DATA)',
      description:
        '- Response in descending order\n- If `isolatedSymbol` is not sent, crossed margin data will be returned\n- Set `archived` to `true` to query data from 6 months ago\n- `type` in response has 4 enums:\n  - `PERIODIC` interest charged per hour\n  - `ON_BORROW` first interest charged on borrow\n  - `PERIODIC_CONVERTED` interest charged per hour converted into BNB\n  - `ON_BORROW_CONVERTED` first interest charged on borrow converted into BNB\n\nWeight(IP): 1',
      successDescription: 'Interest History, response in descending order',
    })
    .input(
      type({
        'asset?': type('string'),
        'isolatedSymbol?': type('string'),
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'current?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'archived?': type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        rows: type(
          type({
            isolatedSymbol: 'string',
            asset: 'string',
            interest: 'string',
            interestAccuredTime: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            interestRate: 'string',
            principal: 'string',
            type: 'string',
          }),
        ).array(),
        total: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    ),
  getSapiV1MarginForceLiquidationRec: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/margin/forceLiquidationRec',
      tags: ['Margin'],
      summary: 'Get Force Liquidation Record (USER_DATA)',
      description: '- Response in descending order\n\nWeight(IP): 1',
      successDescription: 'Force Liquidation History, response in descending order',
    })
    .input(
      type({
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'isolatedSymbol?': type('string'),
        'current?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        rows: type(
          type({
            avgPrice: 'string',
            executedQty: 'string',
            orderId: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            price: 'string',
            qty: 'string',
            side: 'string',
            symbol: 'string',
            timeInForce: 'string',
            isIsolated: 'boolean',
            updatedTime: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          }),
        ).array(),
        total: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    ),
  getSapiV1MarginAccount: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/margin/account',
      tags: ['Margin'],
      summary: 'Query Cross Margin Account Details (USER_DATA)',
      description: 'Weight(IP): 10',
      successDescription: 'Margin account details',
    })
    .input(
      type({
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        created: 'boolean',
        borrowEnabled: 'boolean',
        marginLevel: 'string',
        collateralMarginLevel: 'string',
        totalAssetOfBtc: 'string',
        totalLiabilityOfBtc: 'string',
        totalNetAssetOfBtc: 'string',
        TotalCollateralValueInUSDT: 'string',
        tradeEnabled: 'boolean',
        transferInEnabled: 'boolean',
        transferOutEnabled: 'boolean',
        accountType: 'string',
        userAssets: type(
          type({
            asset: 'string',
            borrowed: 'string',
            free: 'string',
            interest: 'string',
            locked: 'string',
            netAsset: 'string',
          }),
        ).array(),
      }),
    ),
  getSapiV1MarginOpenOrders: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/margin/openOrders',
      tags: ['Margin'],
      summary: "Query Margin Account's Open Orders (USER_DATA)",
      description:
        '- If the `symbol` is not sent, orders for all symbols will be returned in an array.\n- When all symbols are returned, the number of requests counted against the rate limiter is equal to the number of symbols currently trading on the exchange\n- If isIsolated ="TRUE", symbol must be sent.\n\nWeight(IP): 10',
      successDescription: 'Margin open orders list',
    })
    .input(
      type({
        'symbol?': type('string'),
        'isIsolated?': type("'TRUE' | 'FALSE'"),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(type(MarginOrderDetailSchema).array()),
  deleteSapiV1MarginOpenOrders: oc
    .route({
      method: 'DELETE',
      path: '/sapi/v1/margin/openOrders',
      tags: ['Margin'],
      summary: 'Margin Account Cancel all Open Orders on a Symbol (TRADE)',
      description:
        '- Cancels all active orders on a symbol for margin account.\n- This includes OCO orders.\n\nWeight(IP): 1\n',
      successDescription: 'Cancelled margin orders',
    })
    .input(
      type({
        symbol: type('string'),
        'isIsolated?': type("'TRUE' | 'FALSE'"),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(type(type(CanceledMarginOrderDetailSchema).or(MarginOcoOrderSchema)).array()),
  getSapiV1MarginAllOrders: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/margin/allOrders',
      tags: ['Margin'],
      summary: "Query Margin Account's All Orders (USER_DATA)",
      description:
        '- If `orderId` is set, it will get orders >= that orderId. Otherwise most recent orders are returned.\n- For some historical orders `cummulativeQuoteQty` will be < 0, meaning the data is not available at this time.\n\nWeight(IP): 200\n\nRequest Limit: 60 times/min per IP',
      successDescription: 'Margin order list',
    })
    .input(
      type({
        symbol: type('string'),
        'isIsolated?': type("'TRUE' | 'FALSE'"),
        'orderId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(type(MarginOrderDetailSchema).array()),
  postSapiV1MarginOrderOco: oc
    .route({
      method: 'POST',
      path: '/sapi/v1/margin/order/oco',
      tags: ['Margin'],
      summary: 'Margin Account New OCO (TRADE)',
      description:
        'Send in a new OCO for a margin account\n\n- Price Restrictions:\n  - SELL: Limit Price > Last Price > Stop Price\n  - BUY: Limit Price < Last Price < Stop Price\n- Quantity Restrictions:\n  - Both legs must have the same quantity\n  - ICEBERG quantities however do not have to be the same.\n- Order Rate Limit\n  - OCO counts as 2 orders against the order rate limit.\n\nWeight(UID): 6',
      successDescription: 'New Margin OCO details',
    })
    .input(
      type({
        symbol: type('string'),
        'isIsolated?': type("'TRUE' | 'FALSE'"),
        'listClientOrderId?': type('string'),
        side: type("'SELL' | 'BUY'"),
        quantity: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'limitClientOrderId?': type('string'),
        price: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'limitIcebergQty?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'stopClientOrderId?': type('string'),
        stopPrice: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'stopLimitPrice?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'stopIcebergQty?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'stopLimitTimeInForce?': type("'GTC' | 'FOK' | 'IOC'"),
        'newOrderRespType?': type("'ACK' | 'RESULT' | 'FULL'"),
        'sideEffectType?': type("'NO_SIDE_EFFECT' | 'MARGIN_BUY' | 'AUTO_REPAY'"),
        'selfTradePreventionMode?': type(
          "'EXPIRE_TAKER' | 'EXPIRE_MAKER' | 'EXPIRE_BOTH' | 'NONE'",
        ),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        orderListId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        contingencyType: 'string',
        listStatusType: 'string',
        listOrderStatus: 'string',
        listClientOrderId: 'string',
        transactionTime: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        symbol: 'string',
        marginBuyBorrowAmount: type('string').describe(
          'will not return if no margin trade happens',
        ),
        marginBuyBorrowAsset: type('string').describe('will not return if no margin trade happens'),
        isIsolated: 'boolean',
        orders: type(
          type({
            symbol: 'string',
            orderId: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            clientOrderId: 'string',
          }),
        ).array(),
        orderReports: type(
          type({
            symbol: 'string',
            orderId: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            orderListId: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            clientOrderId: 'string',
            transactTime: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            price: 'string',
            origQty: 'string',
            executedQty: 'string',
            cummulativeQuoteQty: 'string',
            status: 'string',
            timeInForce: 'string',
            type: 'string',
            side: 'string',
            stopPrice: 'string',
          }),
        ).array(),
      }),
    ),
  getSapiV1MarginOrderList: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/margin/orderList',
      tags: ['Margin'],
      summary: "Query Margin Account's OCO (USER_DATA)",
      description:
        'Retrieves a specific OCO based on provided optional parameters\n\n- Either `orderListId` or `origClientOrderId` must be provided\n\nWeight(IP): 10',
      successDescription: 'Margin OCO details',
    })
    .input(
      type({
        'isIsolated?': type("'TRUE' | 'FALSE'"),
        'symbol?': type('string'),
        'orderListId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'origClientOrderId?': type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        orderListId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        contingencyType: 'string',
        listStatusType: 'string',
        listOrderStatus: 'string',
        listClientOrderId: 'string',
        transactionTime: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        symbol: 'string',
        isIsolated: 'boolean',
        orders: type(
          type({
            symbol: 'string',
            orderId: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            clientOrderId: 'string',
          }),
        ).array(),
      }),
    ),
  deleteSapiV1MarginOrderList: oc
    .route({
      method: 'DELETE',
      path: '/sapi/v1/margin/orderList',
      tags: ['Margin'],
      summary: 'Margin Account Cancel OCO (TRADE)',
      description:
        'Cancel an entire Order List for a margin account\n\n- Canceling an individual leg will cancel the entire OCO\n- Either `orderListId` or `listClientOrderId` must be provided\n\nWeight(UID): 1',
      successDescription: 'Margin OCO details',
    })
    .input(
      type({
        symbol: type('string'),
        'isIsolated?': type("'TRUE' | 'FALSE'"),
        'orderListId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'listClientOrderId?': type('string'),
        'newClientOrderId?': type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(MarginOcoOrderSchema),
  getSapiV1MarginAllOrderList: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/margin/allOrderList',
      tags: ['Margin'],
      summary: "Query Margin Account's all OCO (USER_DATA)",
      description:
        'Retrieves all OCO for a specific margin account based on provided optional parameters\n\nWeight(IP): 200',
      successDescription: 'List of Margin OCO orders',
    })
    .input(
      type({
        'isIsolated?': type("'TRUE' | 'FALSE'"),
        'symbol?': type('string'),
        'fromId?': type('string'),
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type(
        type({
          orderListId: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          contingencyType: 'string',
          listStatusType: 'string',
          listOrderStatus: 'string',
          listClientOrderId: 'string',
          transactionTime: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          symbol: 'string',
          isIsolated: 'boolean',
          orders: type(
            type({
              symbol: 'string',
              orderId: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                ),
              clientOrderId: 'string',
            }),
          ).array(),
        }),
      ).array(),
    ),
  getSapiV1MarginOpenOrderList: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/margin/openOrderList',
      tags: ['Margin'],
      summary: "Query Margin Account's Open OCO (USER_DATA)",
      description: 'Weight(IP): 10',
      successDescription: 'List of Open Margin OCO orders',
    })
    .input(
      type({
        'isIsolated?': type("'TRUE' | 'FALSE'"),
        'symbol?': type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type(
        type({
          orderListId: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          contingencyType: 'string',
          listStatusType: 'string',
          listOrderStatus: 'string',
          listClientOrderId: 'string',
          transactionTime: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          symbol: 'string',
          isIsolated: 'boolean',
          orders: type(
            type({
              symbol: 'string',
              orderId: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                ),
              clientOrderId: 'string',
            }),
          ).array(),
        }),
      ).array(),
    ),
  getSapiV1MarginMyTrades: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/margin/myTrades',
      tags: ['Margin'],
      summary: "Query Margin Account's Trade List (USER_DATA)",
      description:
        '- If `fromId` is set, it will get orders >= that `fromId`. Otherwise most recent trades are returned.\n\nWeight(IP): 10',
      successDescription: 'List of margin trades',
    })
    .input(
      type({
        symbol: type('string'),
        'isIsolated?': type("'TRUE' | 'FALSE'"),
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'fromId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(type(MarginTradeSchema).array()),
  getSapiV1MarginMaxBorrowable: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/margin/maxBorrowable',
      tags: ['Margin'],
      summary: 'Query Max Borrow (USER_DATA)',
      description:
        '- If `isolatedSymbol` is not sent, crossed margin data will be sent.\n- `borrowLimit` is also available from https://www.binance.com/en/margin-fee\n\nWeight(IP): 50',
      successDescription: 'Details on max borrow amount',
    })
    .input(
      type({
        asset: type('string'),
        'isolatedSymbol?': type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        amount: type('string').describe(
          "account's currently max borrowable amount with sufficient system availability",
        ),
        borrowLimit: type('string').describe('max borrowable amount limited by the account level'),
      }),
    ),
  getSapiV1MarginMaxTransferable: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/margin/maxTransferable',
      tags: ['Margin'],
      summary: 'Query Max Transfer-Out Amount (USER_DATA)',
      description:
        '- If `isolatedSymbol` is not sent, crossed margin data will be sent.\n\nWeight(IP): 50',
      successDescription: 'Details on max transferable amount',
    })
    .input(
      type({
        asset: type('string'),
        'isolatedSymbol?': type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        amount: type('string').describe(
          "Account's currently max borrowable amount with sufficient system availability",
        ),
        borrowLimit: type('string').describe('Max borrowable amount limited by the account level'),
      }),
    ),
  getSapiV1MarginTradeCoeff: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/margin/tradeCoeff',
      tags: ['Margin'],
      summary: 'Get Summary of Margin account (USER_DATA)',
      description: 'Get personal margin level information\n\nWeight(IP): 10',
      successDescription: 'Summary of Margin Account',
    })
    .input(
      type({
        email: type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        'normalBar?': type('string').describe(
          "Account's currently max borrowable amount with sufficient system availability",
        ),
        'marginCallBar?': type('string').describe(
          'Max borrowable amount limited by the account level',
        ),
        'forceLiquidationBar?': type('string').describe('Liquidation Margin Ratio'),
        amount: 'unknown',
        borrowLimit: 'unknown',
      }),
    ),
  getSapiV1MarginIsolatedAccount: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/margin/isolated/account',
      tags: ['Margin'],
      summary: 'Query Isolated Margin Account Info (USER_DATA)',
      description:
        '- If "symbols" is not sent, all isolated assets will be returned.\n- If "symbols" is sent, only the isolated assets of the sent symbols will be returned.\n\nWeight(IP): 10',
      successDescription: 'Isolated Margin Account Info when "symbols" is not sent',
    })
    .input(
      type({
        'symbols?': type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(IsolatedMarginAccountInfoSchema),
  postSapiV1MarginIsolatedAccount: oc
    .route({
      method: 'POST',
      path: '/sapi/v1/margin/isolated/account',
      tags: ['Margin'],
      summary: 'Enable Isolated Margin Account (TRADE)',
      description: 'Enable isolated margin account for a specific symbol.\n\nWeight(UID): 300',
      successDescription: 'Isolated Margin Account status',
    })
    .input(
      type({
        symbol: type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(type({ success: 'boolean', symbol: 'string' })),
  deleteSapiV1MarginIsolatedAccount: oc
    .route({
      method: 'DELETE',
      path: '/sapi/v1/margin/isolated/account',
      tags: ['Margin'],
      summary: 'Disable Isolated Margin Account (TRADE)',
      description:
        'Disable isolated margin account for a specific symbol. Each trading pair can only be deactivated once every 24 hours .\n\nWeight(UID): 300',
      successDescription: 'Isolated Margin Account status',
    })
    .input(
      type({
        symbol: type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(type({ success: 'boolean', symbol: 'string' })),
  getSapiV1MarginIsolatedAccountLimit: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/margin/isolated/accountLimit',
      tags: ['Margin'],
      summary: 'Query Enabled Isolated Margin Account Limit (USER_DATA)',
      description: 'Query enabled isolated margin account limit.\n\nWeight(IP): 1',
      successDescription: 'Number of enabled Isolated Margin Account and its limit',
    })
    .input(
      type({
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        enabledAccount: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        maxAccount: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
  getSapiV1MarginIsolatedAllPairs: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/margin/isolated/allPairs',
      tags: ['Margin'],
      summary: 'Get All Isolated Margin Symbol(USER_DATA)',
      description: 'Weight(IP): 10',
      successDescription: 'All Isolated Margin Symbols',
    })
    .input(
      type({
        symbol: type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type(
        type({
          symbol: 'string',
          base: 'string',
          quote: 'string',
          isMarginTrade: 'boolean',
          isBuyAllowed: 'boolean',
          isSellAllowed: 'boolean',
        }),
      ).array(),
    ),
  getSapiV1BnbBurn: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/bnbBurn',
      tags: ['Margin'],
      summary: 'Get BNB Burn Status(USER_DATA)',
      description: 'Weight(IP): 1',
      successDescription: 'Status on BNB to pay for trading fees',
    })
    .input(
      type({
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(BnbBurnStatusSchema),
  postSapiV1BnbBurn: oc
    .route({
      method: 'POST',
      path: '/sapi/v1/bnbBurn',
      tags: ['Margin'],
      summary: 'Toggle BNB Burn On Spot Trade And Margin Interest (USER_DATA)',
      description:
        '- "spotBNBBurn" and "interestBNBBurn" should be sent at least one.\n\nWeight(IP): 1',
      successDescription: 'Status on BNB to pay for trading fees',
    })
    .input(
      type({
        'spotBNBBurn?': type("'true' | 'false'"),
        'interestBNBBurn?': type("'true' | 'false'"),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(BnbBurnStatusSchema),
  getSapiV1MarginInterestRateHistory: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/margin/interestRateHistory',
      tags: ['Margin'],
      summary: 'Margin Interest Rate History (USER_DATA)',
      description: 'The max interval between startTime and endTime is 30 days.\n\nWeight(IP): 1',
      successDescription: 'Margin Interest Rate History',
    })
    .input(
      type({
        asset: type('string'),
        'vipLevel?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type(
        type({
          asset: 'string',
          dailyInterestRate: 'string',
          timestamp: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          vipLevel: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        }),
      ).array(),
    ),
  getSapiV1MarginCrossMarginData: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/margin/crossMarginData',
      tags: ['Margin'],
      summary: 'Query Cross Margin Fee Data (USER_DATA)',
      description:
        "Get cross margin fee data collection with any vip level or user's current specific data as https://www.binance.com/en/margin-fee\n\nWeight(IP): 1 when coin is specified; 5 when the coin parameter is omitted",
      successDescription: 'Cross Margin Fee Data',
    })
    .input(
      type({
        'vipLevel?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'coin?': type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type(
        type({
          vipLevel: 'number.integer >= -2147483648 & number.integer <= 2147483647',
          coin: 'string',
          transferIn: 'boolean',
          borrowable: 'boolean',
          dailyInterest: 'string',
          yearlyInterest: 'string',
          borrowLimit: 'string',
          marginablePairs: 'string[]',
        }),
      ).array(),
    ),
  getSapiV1MarginIsolatedMarginData: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/margin/isolatedMarginData',
      tags: ['Margin'],
      summary: 'Query Isolated Margin Fee Data (USER_DATA)',
      description:
        "Get isolated margin fee data collection with any vip level or user's current specific data as https://www.binance.com/en/margin-fee\n\nWeight(IP): 1 when a single is specified; 10 when the symbol parameter is omitted",
      successDescription: 'Isolated Margin Fee Data',
    })
    .input(
      type({
        'vipLevel?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'symbol?': type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type(
        type({
          'vipLevel?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
          'symbol?': 'string',
          'leverage?': 'string',
          'data?': type(
            type({ 'coin?': 'string', 'dailyInterest?': 'string', 'borrowLimit?': 'string' }),
          ).array(),
        }),
      ).array(),
    ),
  getSapiV1MarginIsolatedMarginTier: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/margin/isolatedMarginTier',
      tags: ['Margin'],
      summary: 'Query Isolated Margin Tier Data (USER_DATA)',
      description:
        'Get isolated margin tier data collection with any tier as https://www.binance.com/en/margin-data\n\nWeight(IP): 1',
      successDescription: 'Isolated Margin Tier Data',
    })
    .input(
      type({
        symbol: type('string'),
        'tier?': type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type(
        type({
          'symbol?': 'string',
          'tier?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
          'effectiveMultiple?': 'string',
          'initialRiskRatio?': 'string',
          'liquidationRiskRatio?': 'string',
          'baseAssetMaxBorrowable?': 'string',
          'quoteAssetMaxBorrowable?': 'string',
        }),
      ).array(),
    ),
  getSapiV1MarginRateLimitOrder: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/margin/rateLimit/order',
      tags: ['Margin'],
      summary: 'Query Current Margin Order Count Usage (TRADE)',
      description:
        "Displays the user's current margin order count usage for all intervals.\n\nWeight(IP): 20",
      successDescription: 'Usage.',
    })
    .input(
      type({
        'isIsolated?': type('string'),
        'symbol?': type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type(
        type({
          rateLimitType: 'string',
          interval: 'string',
          intervalNum: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          limit: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          count: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        }),
      ).array(),
    ),
  getSapiV1MarginCrossMarginCollateralRatio: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/margin/crossMarginCollateralRatio',
      tags: ['Margin'],
      summary: 'Cross margin collateral ratio (MARKET_DATA)',
      description: '\nWeight(IP): 100',
      successDescription: 'Margin collateral ratio',
    })
    .output(
      type(
        type({
          collaterals: type(
            type({ minUsdValue: 'string', maxUsdValue: 'string', discountRate: 'string' }),
          ).array(),
          assetNames: 'string[]',
        }),
      ).array(),
    ),
  getSapiV1MarginExchangeSmallLiability: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/margin/exchange-small-liability',
      tags: ['Margin'],
      summary: 'Get Small Liability Exchange Coin List (USER_DATA)',
      description: 'Query the coins which can be small liability exchange\n\nWeight(UID): 100',
      successDescription: 'coin list',
    })
    .input(
      type({
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type(
        type({
          asset: 'string',
          interest: 'string',
          principal: 'string',
          liabilityAsset: 'string',
          liabilityQty: type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
        }),
      ).array(),
    ),
  getSapiV1MarginExchangeSmallLiabilityHistory: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/margin/exchange-small-liability-history',
      tags: ['Margin'],
      summary: 'Get Small Liability Exchange History (USER_DATA)',
      description: 'Get Small liability Exchange History\n\nWeight(UID): 100',
      successDescription: 'coin list',
    })
    .input(
      type({
        'current?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        total: 'number.integer',
        rows: type(
          type({
            asset: 'string',
            amount: 'string',
            targetAsset: 'string',
            targetAmount: 'string',
            bizType: 'string',
            timestamp: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          }),
        ).array(),
      }),
    ),
  getSapiV1MarginNextHourlyInterestRate: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/margin/next-hourly-interest-rate',
      tags: ['Margin'],
      summary: 'Get a future hourly interest rate (USER_DATA)',
      description: 'Get user the next hourly estimate interest\n\nWeight(UID): 100',
      successDescription: 'hourly interest',
    })
    .input(
      type({
        'assets?': type('string'),
        'isIsolated?': type("'TRUE' | 'FALSE'"),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(type(type({ asset: 'string', nextHourlyInterestRate: 'string' })).array()),
  getSapiV1MarginCapitalFlow: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/margin/capital-flow',
      tags: ['Margin'],
      summary: 'Get cross or isolated margin capital flow(USER_DATA)',
      description: 'Get cross or isolated margin capital flow\n\nWeight(IP): 100',
      successDescription: 'Margin capital flow',
    })
    .input(
      type({
        'asset?': type('string'),
        'symbol?': type('string'),
        'type?': type(
          "'TRANSFER' | 'BORROW' | 'REPAY' | 'BUY_INCOME' | 'BUY_EXPENSE' | 'SELL_INCOME' | 'SELL_EXPENSE' | 'TRADING_COMMISSION' | 'BUY_LIQUIDATION' | 'SELL_LIQUIDATION' | 'REPAY_LIQUIDATION' | 'OTHER_LIQUIDATION' | 'LIQUIDATION_FEE' | 'SMALL_BALANCE_CONVERT' | 'COMMISSION_RETURN' | 'SMALL_CONVERT'",
        ),
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'fromId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type(
        type({
          id: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          tranId: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          timestamp: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          asset: 'string',
          symbol: 'string',
          type: 'string',
          amount: 'string',
        }),
      ).array(),
    ),
  getSapiV1MarginDelistSchedule: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/margin/delist-schedule',
      tags: ['Margin'],
      summary:
        'Get tokens or symbols delist schedule for cross margin and isolated margin (MARKET_DATA)',
      description:
        'Get tokens or symbols delist schedule for cross margin and isolated margin\n\nWeight(IP): 100',
      successDescription: 'tokens or symbols delist schedule',
    })
    .input(
      type({
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type(
        type({
          'delistTime?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          'crossMarginAssets?': 'string[]',
          'isolatedMarginSymbols?': 'string[]',
        }),
      ).array(),
    ),
  getSapiV1MarginAvailableInventory: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/margin/available-inventory',
      tags: ['Margin'],
      summary: 'Query Margin Available Inventory (USER_DATA)',
      description: 'Margin available Inventory query\n\nWeight(UID): 50',
      successDescription: 'Margin available Inventory',
    })
    .input(
      type({
        type: type("'MARGIN' | 'ISOLATED'"),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        assets: type({ MATIC: 'string', STPT: 'string', TVK: 'string', SHIB: 'string' }),
        updateTime: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
  postSapiV1MarginManualLiquidation: oc
    .route({
      method: 'POST',
      path: '/sapi/v1/margin/manual-liquidation',
      tags: ['Margin'],
      summary: 'Margin manual liquidation(MARGIN)',
      description: 'Margin manual liquidation\n\nWeight(UID): 3000',
      successDescription: 'Margin manual liquidation',
    })
    .input(
      type({
        type: type("'MARGIN' | 'ISOLATED'"),
        'symbol?': type('string'),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type(
        type({
          asset: 'string',
          interest: 'string',
          principal: 'string',
          liabilityAsset: 'string',
          liabilityQty: type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
        }),
      ).array(),
    ),
  postSapiV1MarginOrderOto: oc
    .route({
      method: 'POST',
      path: '/sapi/v1/margin/order/oto',
      tags: ['Margin'],
      summary: 'Margin Account New OTO (TRADE)',
      description:
        'Post a new `OTO` order for margin account:\n- An `OTO` (One-Triggers-the-Other) is an order list comprised of 2 orders\n- The first order is called the working order and must be `LIMIT` or `LIMIT_MAKER`. Initially, only the working order goes on the order book.\n- The second order is called the pending order. It can be any order type except for `MARKET` orders using parameter `quoteOrderQty`. The pending order is only placed on the order book when the working order gets fully filled.\n- If either the working order or the pending order is cancelled individually, the other order in the order list will also be canceled or expired.\n- When the order list is placed, if the working order gets immediately fully filled, the placement response will show the working order as `FILLED` but the pending order will still appear as `PENDING_NEW`. You need to query the status of the pending order again to see its updated status.\n- OTOs add 2 orders to the unfilled order count, `EXCHANGE_MAX_NUM_ORDERS` filter and `MAX_NUM_ORDERS` filter.\n\nWeight(UID): 6',
      successDescription: 'OTO order',
    })
    .input(
      type({
        symbol: type('string'),
        'isIsolated?': type("'TRUE' | 'FALSE'"),
        'listClientOrderId?': type('string'),
        'newOrderRespType?': type("'ACK' | 'RESULT' | 'FULL'"),
        'sideEffectType?': type("'NO_SIDE_EFFECT' | 'MARGIN_BUY'"),
        'selfTradePreventionMode?': type(
          "'EXPIRE_TAKER' | 'EXPIRE_MAKER' | 'EXPIRE_BOTH' | 'NONE'",
        ),
        'autoRepayAtCancel?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        workingType: type("'LIMIT' | 'LIMIT_MAKER'"),
        workingSide: type("'BUY' | 'SELL'"),
        'workingClientOrderId?': type('string'),
        workingPrice: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        workingQuantity: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        workingIcebergQty: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'workingTimeInForce?': type("'GTC' | 'IOC' | 'FOK'"),
        pendingType: type(
          "'LIMIT' | 'MARKET' | 'STOP_LOSS' | 'STOP_LOSS_LIMIT' | 'TAKE_PROFIT' | 'TAKE_PROFIT_LIMIT' | 'LIMIT_MAKER'",
        ),
        pendingSide: type("'BUY' | 'SELL'"),
        'pendingClientOrderId?': type('string'),
        'pendingPrice?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'pendingStopPrice?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'pendingTrailingDelta?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        pendingQuantity: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'pendingIcebergQty?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'pendingTimeInForce?': type("'GTC' | 'IOC' | 'FOK'"),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        orderListId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        contingencyType: 'string',
        listStatusType: 'string',
        listOrderStatus: 'string',
        listClientOrderId: 'string',
        transactionTime: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        symbol: 'string',
        isIsolated: 'boolean',
        orders: type(
          type({
            symbol: 'string',
            orderId: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            clientOrderId: 'string',
          }),
        ).array(),
        orderReports: type(
          type({
            symbol: 'string',
            orderId: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            orderListId: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            clientOrderId: 'string',
            transactTime: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            price: 'string',
            origQty: 'string',
            executedQty: 'string',
            cummulativeQuoteQty: 'string',
            status: 'string',
            timeInForce: 'string',
            type: 'string',
            side: 'string',
            selfTradePreventionMode: 'string',
          }),
        ).array(),
      }),
    ),
  postSapiV1MarginOrderOtoco: oc
    .route({
      method: 'POST',
      path: '/sapi/v1/margin/order/otoco',
      tags: ['Margin'],
      summary: 'Margin Account New OTOCO (TRADE)',
      description:
        'Post a new `OTOCO` order for margin account:\n- An `OTOCO` (One-Triggers-the-Other-Cancel-the-Other) is an order list comprised of 3 orders\n- The first order is called the working order and must be `LIMIT` or `LIMIT_MAKER`. Initially, only the working order goes on the order book.\n  - The behavior of the working order is the same as the `OTO`.\n- `OTOCO` has 2 pending orders (pending above and pending below), forming an `OCO` pair. The pending orders are only placed on the order book when the working order gets fully filled.\n  - The rules of the pending above and pending below follow the same rules as the Order List `OCO`.\n- OTOCOs add 3 orders to the unfilled order count, `EXCHANGE_MAX_NUM_ORDERS` filter and `MAX_NUM_ORDERS` filter.\n\nWeight(UID): 6',
      successDescription: 'OTOCO order',
    })
    .input(
      type({
        symbol: type('string'),
        'isIsolated?': type("'TRUE' | 'FALSE'"),
        'sideEffectType?': type("'NO_SIDE_EFFECT' | 'MARGIN_BUY'"),
        'autoRepayAtCancel?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'listClientOrderId?': type('string'),
        'newOrderRespType?': type("'ACK' | 'RESULT' | 'FULL'"),
        'selfTradePreventionMode?': type(
          "'EXPIRE_TAKER' | 'EXPIRE_MAKER' | 'EXPIRE_BOTH' | 'NONE'",
        ),
        workingType: type("'LIMIT' | 'LIMIT_MAKER'"),
        workingSide: type("'BUY' | 'SELL'"),
        'workingClientOrderId?': type('string'),
        workingPrice: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        workingQuantity: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        workingIcebergQty: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'workingTimeInForce?': type("'GTC' | 'IOC' | 'FOK'"),
        pendingSide: type("'BUY' | 'SELL'"),
        pendingQuantity: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        pendingAboveType: type("'LIMIT_MAKER' | 'STOP_LOSS' | 'STOP_LOSS_LIMIT'"),
        'pendingAboveClientOrderId?': type('string'),
        'pendingAbovePrice?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'pendingAboveStopPrice?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'pendingAboveTrailingDelta?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'pendingAboveIcebergQty?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'pendingAboveTimeInForce?': type("'GTC' | 'IOC' | 'FOK'"),
        'pendingBelowType?': type("'LIMIT_MAKER' | 'STOP_LOSS' | 'STOP_LOSS_LIMIT'"),
        'pendingBelowClientOrderId?': type('string'),
        'pendingBelowPrice?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'pendingBelowStopPrice?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'pendingBelowTrailingDelta?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'pendingBelowIcebergQty?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'pendingBelowTimeInForce?': type("'GTC' | 'IOC' | 'FOK'"),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        orderListId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        contingencyType: 'string',
        listStatusType: 'string',
        listOrderStatus: 'string',
        listClientOrderId: 'string',
        transactionTime: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        symbol: 'string',
        isIsolated: 'boolean',
        orders: type(
          type({
            symbol: 'string',
            orderId: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            clientOrderId: 'string',
          }),
        ).array(),
        orderReports: type(
          type({
            symbol: 'string',
            orderId: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            orderListId: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            clientOrderId: 'string',
            transactTime: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            price: 'string',
            origQty: 'string',
            executedQty: 'string',
            cummulativeQuoteQty: 'string',
            status: 'string',
            timeInForce: 'string',
            type: 'string',
            side: 'string',
            selfTradePreventionMode: 'string',
          }),
        ).array(),
      }),
    ),
  postSapiV1MarginMaxLeverage: oc
    .route({
      method: 'POST',
      path: '/sapi/v1/margin/max-leverage',
      tags: ['Margin'],
      summary: 'Adjust cross margin max leverage (USER_DATA)',
      description: 'Adjust cross margin max leverage\n\nWeight(UID): 3000',
      successDescription: 'Adjust result',
    })
    .input(
      type({
        maxLeverage: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(type({ success: 'boolean' })),
  getSapiV1MarginLeverageBracket: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/margin/leverageBracket',
      tags: ['Margin'],
      summary: 'Query Liability Coin Leverage Bracket in Cross Margin Pro Mode (MARKET_DATA)',
      description: 'Liability Coin Leverage Bracket in Cross Margin Pro Mode\n\nWeight(IP): 1',
      successDescription: 'Leverage info',
    })
    .output(
      type(
        type({
          assetNames: 'string[]',
          rank: 'number.integer',
          brackets: type(
            type({
              'leverage?': 'number.integer',
              'maxDebt?': 'number',
              'maintenanceMarginRate?': 'number',
              'initialMarginRate?': 'number',
              'fastNum?': 'number',
            }),
          ).array(),
        }),
      ).array(),
    ),
  getSapiV1SystemStatus: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/system/status',
      tags: ['Wallet'],
      summary: 'System Status (System)',
      description: 'Fetch system status.\n\nWeight(IP): 1',
    })
    .output(
      type({
        status: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          '0: normal, 1：system maintenance',
        ),
        msg: type('string').describe('"normal", "system_maintenance"'),
      }),
    ),
  getSapiV1CapitalConfigGetall: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/capital/config/getall',
      tags: ['Wallet'],
      summary: "All Coins' Information (USER_DATA)",
      description:
        'Get information of coins (available for deposit and withdraw) for user.\n\nWeight(IP): 10',
      successDescription: 'All coins details information',
    })
    .input(
      type({
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type(
        type({
          coin: 'string',
          depositAllEnable: 'boolean',
          free: 'string',
          freeze: 'string',
          ipoable: 'string',
          ipoing: 'string',
          isLegalMoney: 'boolean',
          locked: 'string',
          name: 'string',
          networkList: type(
            type({
              addressRegex: 'string',
              coin: 'string',
              depositDesc: type('string').describe('shown only when "depositEnable" is false.'),
              depositEnable: 'boolean',
              isDefault: 'boolean',
              memoRegex: 'string',
              minConfirm: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('min number for balance confirmation.'),
              name: 'string',
              network: 'string',
              specialTips: 'string',
              unLockConfirm: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('confirmation number for balance unlock.'),
              withdrawDesc: type('string').describe('shown only when "withdrawEnable" is false'),
              withdrawEnable: 'boolean',
              withdrawFee: 'string',
              withdrawIntegerMultiple: 'string',
              withdrawMax: 'string',
              withdrawMin: 'string',
              sameAddress: 'boolean',
            }),
          ).array(),
          storage: 'string',
          trading: 'boolean',
          withdrawAllEnable: 'boolean',
          withdrawing: 'string',
        }),
      ).array(),
    ),
  getSapiV1AccountSnapshot: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/accountSnapshot',
      tags: ['Wallet'],
      summary: 'Daily Account Snapshot (USER_DATA)',
      description:
        '- The query time period must be less than 30 days\n- Support query within the last one month only\n- If startTimeand endTime not sent, return records of the last 7 days by default\n\nWeight(IP): 2400',
      successDescription: 'Account Snapshot',
    })
    .input(
      type({
        type: type("'SPOT' | 'MARGIN' | 'FUTURES'"),
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 7 & number.integer <= 30',
          ),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(type(type(SnapshotSpotSchema).or(SnapshotMarginSchema)).or(SnapshotFuturesSchema)),
  postSapiV1AccountDisableFastWithdrawSwitch: oc
    .route({
      method: 'POST',
      path: '/sapi/v1/account/disableFastWithdrawSwitch',
      tags: ['Wallet'],
      summary: 'Disable Fast Withdraw Switch (USER_DATA)',
      description:
        '- This request will disable fastwithdraw switch under your account.\n- You need to enable "trade" option for the api key which requests this endpoint.\n\nWeight(IP): 1',
    })
    .input(
      type({
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(type({})),
  postSapiV1AccountEnableFastWithdrawSwitch: oc
    .route({
      method: 'POST',
      path: '/sapi/v1/account/enableFastWithdrawSwitch',
      tags: ['Wallet'],
      summary: 'Enable Fast Withdraw Switch (USER_DATA)',
      description:
        '- This request will enable fastwithdraw switch under your account. You need to enable "trade" option for the api key which requests this endpoint.\n- When Fast Withdraw Switch is on, transferring funds to a Binance account will be done instantly. There is no on-chain transaction, no transaction ID and no withdrawal fee.\n\nWeight(IP): 1',
    })
    .input(
      type({
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(type({})),
  postSapiV1CapitalWithdrawApply: oc
    .route({
      method: 'POST',
      path: '/sapi/v1/capital/withdraw/apply',
      tags: ['Wallet'],
      summary: 'Withdraw (USER_DATA)',
      description:
        'Submit a withdraw request.\n\n- If `network` not send, return with default network of the coin.\n- You can get `network` and `isDefault` in `networkList` of a coin in the response of `Get /sapi/v1/capital/config/getall (HMAC SHA256)`.\n\nWeight(IP): 1',
      successDescription: 'Transafer Id',
    })
    .input(
      type({
        coin: type('string'),
        'withdrawOrderId?': type('string'),
        'network?': type('string'),
        address: type('string'),
        'addressTag?': type('string'),
        amount: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'transactionFeeFlag?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'name?': type('string'),
        'walletType?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(type({ id: 'string' })),
  getSapiV1CapitalDepositHisrec: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/capital/deposit/hisrec',
      tags: ['Wallet'],
      summary: 'Deposit History(supporting network) (USER_DATA)',
      description:
        'Fetch deposit history.\n\n- Please notice the default `startTime` and `endTime` to make sure that time interval is within 0-90 days.\n- If both `startTime` and `endTime` are sent, time between `startTime` and `endTime` must be less than 90 days.\n\nWeight(IP): 1',
      successDescription: 'List of deposits',
    })
    .input(
      type({
        'coin?': type('string'),
        'status?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type(
        type({
          amount: 'string',
          coin: 'string',
          network: 'string',
          status: 'number.integer >= -2147483648 & number.integer <= 2147483647',
          address: 'string',
          addressTag: 'string',
          txId: 'string',
          insertTime: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          transferType: 'number.integer >= -2147483648 & number.integer <= 2147483647',
          unlockConfirm: type('string').describe('confirm times for unlocking'),
          confirmTimes: 'string',
        }),
      ).array(),
    ),
  getSapiV1CapitalWithdrawHistory: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/capital/withdraw/history',
      tags: ['Wallet'],
      summary: 'Withdraw History (supporting network) (USER_DATA)',
      description:
        "Fetch withdraw history.\n\nThis endpoint specifically uses per second UID rate limit, user's total second level IP rate limit is 180000/second. Response from the endpoint contains header key X-SAPI-USED-UID-WEIGHT-1S, which defines weight used by the current IP.\n\n- `network` may not be in the response for old withdraw.\n- Please notice the default `startTime` and `endTime` to make sure that time interval is within 0-90 days.\n- If both `startTime` and `endTime` are sent, time between `startTime` and `endTime` must be less than 90 days\n- If withdrawOrderId is sent, time between startTime and endTime must be less than 7 days.\n- If withdrawOrderId is sent, startTime and endTime are not sent, will return last 7 days records by default.\n\nWeight(UID): 18000\nRequest Limit: 10 requests per second",
      successDescription: 'List of withdraw history',
    })
    .input(
      type({
        'coin?': type('string'),
        'withdrawOrderId?': type('string'),
        'status?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 6',
          ),
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type(
        type({
          address: 'string',
          amount: 'string',
          applyTime: 'string',
          coin: 'string',
          id: 'string',
          withdrawOrderId: type('string').describe(
            "will not be returned if there's no withdrawOrderId for this withdraw.",
          ),
          network: 'string',
          transferType: type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe('1 for internal transfer, 0 for external transfer'),
          status: 'number.integer >= -2147483648 & number.integer <= 2147483647',
          transactionFee: 'string',
          'confirmNo?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
          'info?': type('string').describe('Reason for withdrawal failure'),
          txId: 'string',
        }),
      ).array(),
    ),
  getSapiV1CapitalDepositAddress: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/capital/deposit/address',
      tags: ['Wallet'],
      summary: 'Deposit Address (supporting network) (USER_DATA)',
      description:
        'Fetch deposit address with network.\n\n- If network is not send, return with default network of the coin.\n- You can get network and isDefault in networkList in the response of Get /sapi/v1/capital/config/getall (HMAC SHA256).\n\nWeight(IP): 10',
      successDescription: 'Deposit address info',
    })
    .input(
      type({
        coin: type('string'),
        'network?': type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(type({ address: 'string', coin: 'string', tag: 'string', url: 'string' })),
  getSapiV1AccountStatus: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/account/status',
      tags: ['Wallet'],
      summary: 'Account Status (USER_DATA)',
      description: 'Fetch account status detail.\n\nWeight(IP): 1',
    })
    .input(
      type({
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(type({ data: 'string' })),
  getSapiV1AccountApiTradingStatus: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/account/apiTradingStatus',
      tags: ['Wallet'],
      summary: 'Account API Trading Status (USER_DATA)',
      description: 'Fetch account API trading status with details.\n\nWeight(IP): 1',
      successDescription: 'Account API trading status',
    })
    .input(
      type({
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        data: type({
          isLocked: type('boolean').describe('API trading function is locked or not'),
          plannedRecoverTime: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('If API trading function is locked, this is the planned recover time'),
          triggerCondition: type({
            GCR: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Number of GTC orders'),
            IFER: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Number of FOK/IOC orders'),
            UFR: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Number of orders'),
          }),
          indicators: type({
            BTCUSDT: type(
              type({
                i: type('string').describe('Unfilled Ratio (UFR)'),
                c: type('bigint | number.integer')
                  .or(/^-?\d+$/)
                  .pipe((data) => BigInt(data))
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .describe('Count of all orders'),
                v: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('Current UFR value'),
                t: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('Trigger UFR value'),
              }),
            ).array(),
          }).describe('The indicators updated every 30 seconds'),
          updateTime: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        }),
      }),
    ),
  getSapiV1AssetDribblet: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/asset/dribblet',
      tags: ['Wallet'],
      summary: 'DustLog(USER_DATA)',
      description: 'Weight(IP): 1',
      successDescription: 'Dust log records',
    })
    .input(
      type({
        'accountType?': type("'SPOT' | 'MARGIN'"),
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        total: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Total counts of exchange'),
        userAssetDribblets: type(
          type({
            operateTime: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            totalTransferedAmount: type('string').describe(
              'Total transfered BNB amount for this exchange.',
            ),
            totalServiceChargeAmount: type('string').describe(
              'Total service charge amount for this exchange.',
            ),
            transId: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            userAssetDribbletDetails: type(
              type({
                transId: type('bigint | number.integer')
                  .or(/^-?\d+$/)
                  .pipe((data) => BigInt(data))
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  ),
                serviceChargeAmount: 'string',
                amount: 'string',
                operateTime: type('bigint | number.integer')
                  .or(/^-?\d+$/)
                  .pipe((data) => BigInt(data))
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  ),
                transferedAmount: 'string',
                fromAsset: 'string',
              }),
            ).array(),
          }),
        ).array(),
      }),
    ),
  postSapiV1AssetDustBtc: oc
    .route({
      method: 'POST',
      path: '/sapi/v1/asset/dust-btc',
      tags: ['Wallet'],
      summary: 'Get Assets That Can Be Converted Into BNB (USER_DATA)',
      description: 'Weight(IP): 1',
      successDescription: 'Account assets available to be converted to BNB',
    })
    .input(
      type({
        'accountType?': type("'SPOT' | 'MARGIN'"),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        details: type(
          type({
            asset: 'string',
            assetFullName: 'string',
            amountFree: type('string').describe('Convertible amount'),
            toBTC: type('string').describe('BTC amount'),
            toBNB: type('string').describe('BNB amount(Not deducted commission fee'),
            toBNBOffExchange: type('string').describe('BNB amount(Deducted commission fee'),
            exchange: type('string').describe('Commission fee'),
          }),
        ).array(),
        totalTransferBtc: 'string',
        totalTransferBNB: 'string',
        dribbletPercentage: type('string').describe('Commission fee'),
      }),
    ),
  postSapiV1AssetDust: oc
    .route({
      method: 'POST',
      path: '/sapi/v1/asset/dust',
      tags: ['Wallet'],
      summary: 'Dust Transfer (USER_DATA)',
      description: 'Convert dust assets to BNB.\n\nWeight(UID): 10',
      successDescription: 'Dust log records',
    })
    .input(
      type({
        asset: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'accountType?': type("'SPOT' | 'MARGIN'"),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        totalServiceCharge: 'string',
        totalTransfered: 'string',
        transferResult: type(
          type({
            amount: 'string',
            fromAsset: 'string',
            operateTime: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            serviceChargeAmount: 'string',
            tranId: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            transferedAmount: 'string',
          }),
        ).array(),
      }),
    ),
  getSapiV1AssetAssetDividend: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/asset/assetDividend',
      tags: ['Wallet'],
      summary: 'Asset Dividend Record (USER_DATA)',
      description: 'Query asset Dividend Record\n\nWeight(IP): 10',
      successDescription: 'Records of asset devidend',
    })
    .input(
      type({
        'asset?': type('string'),
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer <= 500',
          ),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        rows: type(
          type({
            id: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            amount: 'string',
            asset: 'string',
            divTime: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            enInfo: 'string',
            tranId: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          }),
        ).array(),
        total: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    ),
  getSapiV1AssetAssetDetail: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/asset/assetDetail',
      tags: ['Wallet'],
      summary: 'Asset Detail (USER_DATA)',
      description:
        'Fetch details of assets supported on Binance.\n\n- Please get network and other deposit or withdraw details from `GET /sapi/v1/capital/config/getall`.\n\nWeight(IP): 1',
      successDescription: 'Asset detail',
    })
    .input(
      type({
        'asset?': type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        CTR: type({
          minWithdrawAmount: 'string',
          depositStatus: type('boolean').describe(
            "deposit status (false if ALL of networks' are false)",
          ),
          withdrawFee: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          withdrawStatus: type('boolean').describe(
            "withdrawStatus status (false if ALL of networks' are false)",
          ),
          depositTip: 'string',
        }),
      }),
    ),
  getSapiV1AssetTradeFee: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/asset/tradeFee',
      tags: ['Wallet'],
      summary: 'Trade Fee (USER_DATA)',
      description: 'Fetch trade fee\n\nWeight(IP): 1',
      successDescription: 'Trade fee info per symbol',
    })
    .input(
      type({
        'symbol?': type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type(
        type({ symbol: 'string', makerCommission: 'string', takerCommission: 'string' }),
      ).array(),
    ),
  getSapiV1AssetTransfer: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/asset/transfer',
      tags: ['Wallet'],
      summary: 'Query User Universal Transfer History (USER_DATA)',
      description:
        '- `fromSymbol` must be sent when type are ISOLATEDMARGIN_MARGIN and ISOLATEDMARGIN_ISOLATEDMARGIN\n- `toSymbol` must be sent when type are MARGIN_ISOLATEDMARGIN and ISOLATEDMARGIN_ISOLATEDMARGIN\n- Support query within the last 6 months only\n- If `startTime` and `endTime` not sent, return records of the last 7 days by default\n\nWeight(IP): 1',
      successDescription: 'Universal transfer history',
    })
    .input(
      type({
        type: type.enumerated(
          'MAIN_C2C',
          'MAIN_UMFUTURE',
          'MAIN_CMFUTURE',
          'MAIN_MARGIN',
          'MAIN_MINING',
          'C2C_MAIN',
          'C2C_UMFUTURE',
          'C2C_MINING',
          'C2C_MARGIN',
          'UMFUTURE_MAIN',
          'UMFUTURE_C2C',
          'UMFUTURE_MARGIN',
          'CMFUTURE_MAIN',
          'CMFUTURE_MARGIN',
          'MARGIN_MAIN',
          'MARGIN_UMFUTURE',
          'MARGIN_CMFUTURE',
          'MARGIN_MINING',
          'MARGIN_C2C',
          'MINING_MAIN',
          'MINING_UMFUTURE',
          'MINING_C2C',
          'MINING_MARGIN',
          'MAIN_PAY',
          'PAY_MAIN',
          'ISOLATEDMARGIN_MARGIN',
          'MARGIN_ISOLATEDMARGIN',
          'ISOLATEDMARGIN_ISOLATEDMARGIN',
        ),
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'current?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'fromSymbol?': type('string'),
        'toSymbol?': type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        total: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        rows: type(
          type({
            asset: 'string',
            amount: 'string',
            type: 'string',
            status: 'string',
            tranId: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            timestamp: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          }),
        ).array(),
      }),
    ),
  postSapiV1AssetTransfer: oc
    .route({
      method: 'POST',
      path: '/sapi/v1/asset/transfer',
      tags: ['Wallet'],
      summary: 'User Universal Transfer (USER_DATA)',
      description:
        'You need to enable `Permits Universal Transfer` option for the api key which requests this endpoint.\n\n- `fromSymbol` must be sent when type are ISOLATEDMARGIN_MARGIN and ISOLATEDMARGIN_ISOLATEDMARGIN\n- `toSymbol` must be sent when type are MARGIN_ISOLATEDMARGIN and ISOLATEDMARGIN_ISOLATEDMARGIN\n\nENUM of transfer types:\n  - MAIN_UMFUTURE Spot account transfer to USDⓈ-M Futures account\n  - MAIN_CMFUTURE Spot account transfer to COIN-M Futures account\n  - MAIN_MARGIN Spot account transfer to Margin(cross)account\n  - UMFUTURE_MAIN USDⓈ-M Futures account transfer to Spot account\n  - UMFUTURE_MARGIN USDⓈ-M Futures account transfer to Margin(cross)account\n  - CMFUTURE_MAIN COIN-M Futures account transfer to Spot account\n  - CMFUTURE_MARGIN COIN-M Futures account transfer to Margin(cross) account\n  - MARGIN_MAIN Margin(cross)account transfer to Spot account\n  - MARGIN_UMFUTURE Margin(cross)account transfer to USDⓈ-M Futures\n  - MARGIN_CMFUTURE Margin(cross)account transfer to COIN-M Futures\n  - ISOLATEDMARGIN_MARGIN Isolated margin account transfer to Margin(cross) account\n  - MARGIN_ISOLATEDMARGIN Margin(cross) account transfer to Isolated margin account\n  - ISOLATEDMARGIN_ISOLATEDMARGIN Isolated margin account transfer to Isolated margin account\n  - MAIN_FUNDING Spot account transfer to Funding account\n  - FUNDING_MAIN Funding account transfer to Spot account\n  - FUNDING_UMFUTURE Funding account transfer to UMFUTURE account\n  - UMFUTURE_FUNDING UMFUTURE account transfer to Funding account\n  - MARGIN_FUNDING MARGIN account transfer to Funding account\n  - FUNDING_MARGIN Funding account transfer to Margin account\n  - FUNDING_CMFUTURE Funding account transfer to CMFUTURE account\n  - CMFUTURE_FUNDING CMFUTURE account transfer to Funding account\n  - MAIN_OPTION Spot account transfer to Options account\n  - OPTION_MAIN Options account transfer to Spot account\n  - UMFUTURE_OPTION USDⓈ-M Futures account transfer to Options account\n  - OPTION_UMFUTURE Options account transfer to USDⓈ-M Futures account\n  - MARGIN_OPTION Margin(cross)account transfer to Options account\n  - OPTION_MARGIN Options account transfer to Margin(cross)account\n  - FUNDING_OPTION Funding account transfer to Options account\n  - OPTION_FUNDING Options account transfer to Funding account\n  - MAIN_PORTFOLIO_MARGIN Spot account transfer to Portfolio Margin account\n  - PORTFOLIO_MARGIN_MAIN Portfolio Margin account transfer to Spot account\n  - MAIN_ISOLATED_MARGIN Spot account transfer to Isolated margin account\n  - ISOLATED_MARGIN_MAIN Isolated margin account transfer to Spot account\n\nWeight(IP): 1',
      successDescription: 'Transfer id',
    })
    .input(
      type({
        type: type.enumerated(
          'MAIN_C2C',
          'MAIN_UMFUTURE',
          'MAIN_CMFUTURE',
          'MAIN_MARGIN',
          'MAIN_MINING',
          'C2C_MAIN',
          'C2C_UMFUTURE',
          'C2C_MINING',
          'C2C_MARGIN',
          'UMFUTURE_MAIN',
          'UMFUTURE_C2C',
          'UMFUTURE_MARGIN',
          'CMFUTURE_MAIN',
          'CMFUTURE_MARGIN',
          'MARGIN_MAIN',
          'MARGIN_UMFUTURE',
          'MARGIN_CMFUTURE',
          'MARGIN_MINING',
          'MARGIN_C2C',
          'MINING_MAIN',
          'MINING_UMFUTURE',
          'MINING_C2C',
          'MINING_MARGIN',
          'MAIN_PAY',
          'PAY_MAIN',
          'ISOLATEDMARGIN_MARGIN',
          'MARGIN_ISOLATEDMARGIN',
          'ISOLATEDMARGIN_ISOLATEDMARGIN',
        ),
        asset: type('string'),
        amount: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'fromSymbol?': type('string'),
        'toSymbol?': type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        tranId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
  postSapiV1AssetGetFundingAsset: oc
    .route({
      method: 'POST',
      path: '/sapi/v1/asset/get-funding-asset',
      tags: ['Wallet'],
      summary: 'Funding Wallet (USER_DATA)',
      description:
        '- Currently supports querying the following business assets：Binance Pay, Binance Card, Binance Gift Card, Stock Token\n\nWeight(IP): 1',
      successDescription: 'Funding asset detail',
    })
    .input(
      type({
        'asset?': type('string'),
        'needBtcValuation?': type("'true' | 'false'"),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type(
        type({
          asset: 'string',
          free: 'string',
          locked: 'string',
          freeze: 'string',
          withdrawing: 'string',
          btcValuation: 'string',
        }),
      ).array(),
    ),
  postSapiV3AssetGetUserAsset: oc
    .route({
      method: 'POST',
      path: '/sapi/v3/asset/getUserAsset',
      tags: ['Wallet'],
      summary: 'User Asset (USER_DATA)',
      description: 'Get user assets, just for positive data.\n\nWeight(IP): 5',
      successDescription: 'User assets',
    })
    .input(
      type({
        'asset?': type('string'),
        'needBtcValuation?': type("'true' | 'false'"),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type(
        type({
          asset: 'string',
          free: 'string',
          locked: 'string',
          freeze: 'string',
          withdrawing: 'string',
          ipoable: 'string',
          btcValuation: 'string',
        }),
      ).array(),
    ),
  postSapiV1AssetConvertTransfer: oc
    .route({
      method: 'POST',
      path: '/sapi/v1/asset/convert-transfer',
      tags: ['Wallet'],
      summary: 'Convert Transfer (USER_DATA)',
      description:
        'Convert transfer, convert between BUSD and stablecoins.\nIf the clientId has been used before, will not do the convert transfer, the original transfer will be returned.\n\nWeight(UID): 5',
      successDescription: 'Conversion Information',
    })
    .input(
      type({
        clientTranId: type('string'),
        asset: type('string'),
        amount: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        targetAsset: type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        tranId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        status: 'string',
      }),
    ),
  getSapiV1AssetConvertTransferQueryByPage: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/asset/convert-transfer/queryByPage',
      tags: ['Wallet'],
      summary: 'Query Convert Transfer (USER_DATA)',
      description: 'Weight(UID): 5',
      successDescription: 'Query Convert Transfer',
    })
    .input(
      type({
        'tranId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'asset?': type('string'),
        startTime: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        endTime: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'accountType?': type("'MAIN' | 'CARD'"),
        'current?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        total: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        rows: type(
          type({
            tranId: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            type: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            time: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            deductedAsset: 'string',
            deductedAmount: 'string',
            targetAsset: 'string',
            targetAmount: 'string',
            status: 'string',
            accountType: 'string',
          }),
        ).array(),
      }),
    ),
  getSapiV1AssetLedgerTransferCloudMiningQueryByPage: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/asset/ledger-transfer/cloud-mining/queryByPage',
      tags: ['Wallet'],
      summary: 'Get Cloud-Mining payment and refund history (USER_DATA)',
      description: 'The query of Cloud-Mining payment and refund history\n\nWeight(UID): 600',
      successDescription: 'Cloud Mining Payment and Refund History',
    })
    .input(
      type({
        'tranId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'clientTranId?': type('string'),
        'asset?': type('string'),
        startTime: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        endTime: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'current?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        total: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        rows: type(
          type({
            createTime: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            tranId: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            type: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            asset: 'string',
            amount: 'string',
            status: 'string',
          }),
        ).array(),
      }),
    ),
  getSapiV1AccountApiRestrictions: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/account/apiRestrictions',
      tags: ['Wallet'],
      summary: 'Get API Key Permission (USER_DATA)',
      description: 'Weight(IP): 1',
      successDescription: 'API Key permissions',
    })
    .input(
      type({
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        ipRestrict: 'boolean',
        createTime: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        enableInternalTransfer: type('boolean').describe(
          'This option authorizes this key to transfer funds between your master account and your sub account instantly',
        ),
        enableFutures: type('boolean').describe(
          'API Key created before your futures account opened does not support futures API service',
        ),
        'enablePortfolioMarginTrading?': type('boolean').describe(
          'API Key created before your activate portfolio margin does not support portfolio margin API service',
        ),
        enableVanillaOptions: type('boolean').describe(
          'Authorizes this key to Vanilla options trading',
        ),
        permitsUniversalTransfer: type('boolean').describe(
          "Authorizes this key to be used for a dedicated universal transfer API to transfer multiple supported currencies. Each business's own transfer API rights are not affected by this authorization",
        ),
        enableReading: 'boolean',
        enableSpotAndMarginTrading: 'boolean',
        enableWithdrawals: type('boolean').describe(
          'This option allows you to withdraw via API. You must apply the IP Access Restriction filter in order to enable withdrawals',
        ),
        enableMargin: type('boolean').describe(
          'This option can be adjusted after the Cross Margin account transfer is completed',
        ),
        tradingAuthorityExpirationTime: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Expiration time for spot and margin trading permission'),
      }),
    ),
  getSapiV1CapitalContractConvertibleCoins: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/capital/contract/convertible-coins',
      tags: ['Wallet'],
      summary: 'Query auto-converting stable coins (USER_DATA)',
      description:
        "Get a user's auto-conversion settings in deposit/withdrawal\n\nWeight(UID): 600'",
      successDescription: "User's auto-conversion settings i",
    })
    .output(
      type({
        convertEnabled: 'boolean',
        coins: 'string[]',
        exchangeRates: type({ USDC: 'string', TUSD: 'string', USDP: 'string' }),
      }),
    ),
  postSapiV1CapitalContractConvertibleCoins: oc
    .route({
      method: 'POST',
      path: '/sapi/v1/capital/contract/convertible-coins',
      tags: ['Wallet'],
      summary: 'Switch on/off BUSD and stable coins conversion (USER_DATA) (USER_DATA)',
      description:
        "User can use it to turn on or turn off the BUSD auto-conversion from/to a specific stable coin.\n\nWeight(UID): 600'",
    })
    .input(
      type({
        coin: type('string'),
        enable: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type({})),
  postSapiV1SubAccountVirtualSubAccount: oc
    .route({
      method: 'POST',
      path: '/sapi/v1/sub-account/virtualSubAccount',
      tags: ['Sub-Account'],
      summary: 'Create a Virtual Sub-account(For Master Account)',
      description:
        '- This request will generate a virtual sub account under your master account.\n- You need to enable "trade" option for the api key which requests this endpoint.\n\nWeight(IP): 1',
      successDescription: 'Return the created virtual email',
    })
    .input(
      type({
        subAccountString: type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(type({ email: 'string' })),
  getSapiV1SubAccountList: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/sub-account/list',
      tags: ['Sub-Account'],
      summary: 'Query Sub-account List (For Master Account)',
      description: 'Weight(IP): 1',
      successDescription: 'List of sub-accounts',
    })
    .input(
      type({
        'email?': type('string'),
        'isFreeze?': type("'true' | 'false'"),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        subAccounts: type(
          type({
            email: 'string',
            isFreeze: 'boolean',
            createTime: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            isManagedSubAccount: 'boolean',
            isAssetManagementSubAccount: 'boolean',
          }),
        ).array(),
      }),
    ),
  getSapiV1SubAccountSubTransferHistory: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/sub-account/sub/transfer/history',
      tags: ['Sub-Account'],
      summary: 'Sub-account Spot Asset Transfer History (For Master Account)',
      description:
        '- fromEmail and toEmail cannot be sent at the same time.\n- Return fromEmail equal master account email by default.\n\nWeight(IP): 1',
      successDescription: 'Sub-account Spot Asset Transfer History',
    })
    .input(
      type({
        'fromEmail?': type('string'),
        'toEmail?': type('string'),
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type(
        type({
          from: 'string',
          to: 'string',
          asset: 'string',
          qty: 'string',
          status: 'string',
          tranId: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          time: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        }),
      ).array(),
    ),
  getSapiV1SubAccountFuturesInternalTransfer: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/sub-account/futures/internalTransfer',
      tags: ['Sub-Account'],
      summary: 'Sub-account Futures Asset Transfer History (For Master Account)',
      description: 'Weight(IP): 1',
      successDescription: 'Sub-account Futures Asset Transfer History',
    })
    .input(
      type({
        email: type('string'),
        futuresType: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        success: 'boolean',
        futuresType: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        transfers: type(
          type({
            from: 'string',
            to: 'string',
            asset: 'string',
            qty: 'string',
            tranId: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            time: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          }),
        ).array(),
      }),
    ),
  postSapiV1SubAccountFuturesInternalTransfer: oc
    .route({
      method: 'POST',
      path: '/sapi/v1/sub-account/futures/internalTransfer',
      tags: ['Sub-Account'],
      summary: 'Sub-account Futures Asset Transfer (For Master Account)',
      description: '- Master account can transfer max 2000 times a minute\n\nWeight(IP): 1',
      successDescription: 'Futures Asset Transfer Info',
    })
    .input(
      type({
        fromEmail: type('string'),
        toEmail: type('string'),
        futuresType: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        asset: type('string'),
        amount: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(type({ success: 'boolean', txnId: 'string' })),
  getSapiV3SubAccountAssets: oc
    .route({
      method: 'GET',
      path: '/sapi/v3/sub-account/assets',
      tags: ['Sub-Account'],
      summary: 'Sub-account Assets (For Master Account)',
      description: 'Fetch sub-account assets\n\nWeight(IP): 1',
      successDescription: 'List of assets balances',
    })
    .input(
      type({
        email: type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        balances: type(
          type({
            asset: 'string',
            free: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            locked: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          }),
        ).array(),
      }),
    ),
  getSapiV1SubAccountSpotSummary: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/sub-account/spotSummary',
      tags: ['Sub-Account'],
      summary: 'Sub-account Spot Assets Summary (For Master Account)',
      description: 'Get BTC valued asset summary of subaccounts.\n\nWeight(IP): 1',
      successDescription: 'Summary of Sub-account Spot Assets',
    })
    .input(
      type({
        'email?': type('string'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        totalCount: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        masterAccountTotalAsset: 'string',
        spotSubUserAssetBtcVoList: type(type({ email: 'string', totalAsset: 'string' })).array(),
      }),
    ),
  getSapiV1CapitalDepositSubAddress: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/capital/deposit/subAddress',
      tags: ['Sub-Account'],
      summary: 'Sub-account Spot Assets Summary (For Master Account)',
      description: 'Fetch sub-account deposit address\n\nWeight(IP): 1',
      successDescription: 'Deposit address info',
    })
    .input(
      type({
        email: type('string'),
        coin: type('string'),
        'network?': type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(type({ address: 'string', coin: 'string', tag: 'string', url: 'string' })),
  getSapiV1CapitalDepositSubHisrec: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/capital/deposit/subHisrec',
      tags: ['Sub-Account'],
      summary: 'Sub-account Deposit History (For Master Account)',
      description: 'Fetch sub-account deposit history\n\nWeight(IP): 1',
      successDescription: 'Sub-account deposit history',
    })
    .input(
      type({
        email: type('string'),
        'coin?': type('string'),
        'status?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type(
        type({
          amount: 'string',
          coin: 'string',
          network: 'string',
          status: 'number.integer >= -2147483648 & number.integer <= 2147483647',
          address: 'string',
          addressTag: 'string',
          txId: 'string',
          insertTime: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          transferType: 'number.integer >= -2147483648 & number.integer <= 2147483647',
          confirmTimes: 'string',
        }),
      ).array(),
    ),
  postSapiV1CapitalDepositCreditApply: oc
    .route({
      method: 'POST',
      path: '/sapi/v1/capital/deposit/credit-apply',
      tags: ['Wallet'],
      summary: 'One click arrival deposit apply (USER_DATA)',
      description: 'Apply deposit credit for expired address (One click arrival)\n\nWeight(IP): 1',
      successDescription: 'deposit result',
    })
    .input(
      type({
        'depositId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'txId?': type('string'),
        'subAccountId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'subUserId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(type({ code: 'string', message: 'string', data: 'boolean', success: 'boolean' })),
  getSapiV1AssetWalletBalance: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/asset/wallet/balance',
      tags: ['Wallet'],
      summary: 'Query User Wallet Balance (USER_DATA)',
      description: 'Query User Wallet Balance\n\nWeight(IP): 60',
      successDescription: 'wallet balance',
    })
    .input(
      type({
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(type(type({ activate: 'boolean', balance: 'string', walletName: 'string' })).array()),
  getSapiV1AssetCustodyTransferHistory: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/asset/custody/transfer-history',
      tags: ['Wallet'],
      summary: 'Query User Delegation History(For Master Account) (USER_DATA)',
      description: 'Query User Delegation History\n\nWeight(IP): 60',
      successDescription: 'Delegation History',
    })
    .input(
      type({
        email: type('string'),
        startTime: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        endTime: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'type?': type('string'),
        asset: type('string'),
        'current?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        total: 'number.integer',
        rows: type(
          type({
            clientTranId: 'string',
            transferType: 'string',
            asset: 'string',
            amount: 'string',
            time: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          }),
        ).array(),
      }),
    ),
  getSapiV1CapitalDepositAddressList: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/capital/deposit/address/list',
      tags: ['Wallet'],
      summary: 'Fetch deposit address list with network (USER_DATA)',
      description: 'Fetch deposit address list with network.\n\nWeight(IP): 10',
      successDescription: 'Coin address',
    })
    .input(
      type({
        coin: type('string'),
        'network?': type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type(
        type({
          coin: 'string',
          address: 'string',
          isDefault: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        }),
      ).array(),
    ),
  getSapiV1SpotDelistSchedule: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/spot/delist-schedule',
      tags: ['Wallet'],
      summary: 'Get symbols delist schedule for spot (MARKET_DATA)',
      description: 'Get symbols delist schedule for spot\n\nWeight(IP): 100',
      successDescription: 'Symbols delist schedule',
    })
    .input(
      type({
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type(
        type({
          delistTime: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          symbol: 'string[]',
        }),
      ).array(),
    ),
  getSapiV1CapitalWithdrawAddressList: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/capital/withdraw/address/list',
      tags: ['Wallet'],
      summary: 'Fetch withdraw address list (USER_DATA)',
      description: 'Fetch withdraw address list\n\nWeight(IP): 10',
      successDescription: 'Withdraw address list',
    })
    .output(
      type(
        type({
          address: 'string',
          addressTag: 'string',
          coin: 'string',
          name: 'string',
          network: 'string',
          origin: 'string',
          originType: 'string',
          whiteStatus: 'boolean',
        }),
      ).array(),
    ),
  getSapiV1AccountInfo: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/account/info',
      tags: ['Wallet'],
      summary: 'Account info (USER_DATA)',
      description: 'Fetch account info detail.\n\nWeight(IP): 1',
      successDescription: 'Account info detail',
    })
    .input(
      type({
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        vipLevel: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        isMarginEnabled: type('boolean').describe('true or false for margin.'),
        isFutureEnabled: type('boolean').describe('true or false for futures.'),
      }),
    ),
  getSapiV1SubAccountStatus: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/sub-account/status',
      tags: ['Sub-Account'],
      summary: "Sub-account's Status on Margin/Futures (For Master Account)",
      description:
        "- If no `email` sent, all sub-accounts' information will be returned.\n\nWeight(IP): 10",
      successDescription: 'Status on Margin/Futures',
    })
    .input(
      type({
        'email?': type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type(
        type({
          email: 'string',
          isSubUserEnabled: 'boolean',
          isUserActive: 'boolean',
          insertTime: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('sub account create time'),
          isMarginEnabled: 'boolean',
          isFutureEnabled: 'boolean',
          mobile: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('user mobile number'),
        }),
      ).array(),
    ),
  postSapiV1SubAccountMarginEnable: oc
    .route({
      method: 'POST',
      path: '/sapi/v1/sub-account/margin/enable',
      tags: ['Sub-Account'],
      summary: 'Enable Margin for Sub-account (For Master Account)',
      description: 'Weight(IP): 1',
      successDescription: 'Margin status',
    })
    .input(
      type({
        email: type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(type({ email: 'string', isMarginEnabled: 'boolean' })),
  getSapiV1SubAccountMarginAccount: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/sub-account/margin/account',
      tags: ['Sub-Account'],
      summary: "Detail on Sub-account's Margin Account (For Master Account)",
      description: 'Weight(IP): 10',
      successDescription: 'Margin sub-account details',
    })
    .input(
      type({
        email: type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        email: 'string',
        marginLevel: 'string',
        totalAssetOfBtc: 'string',
        totalLiabilityOfBtc: 'string',
        totalNetAssetOfBtc: 'string',
        marginTradeCoeffVo: type({
          forceLiquidationBar: type('string').describe('Liquidation margin ratio'),
          marginCallBar: type('string').describe('Margin call margin ratio'),
          normalBar: type('string').describe('Initial margin ratio'),
        }),
        marginUserAssetVoList: type(
          type({
            asset: 'string',
            borrowed: 'string',
            free: 'string',
            interest: 'string',
            locked: 'string',
            netAsset: 'string',
          }),
        ).array(),
      }),
    ),
  getSapiV1SubAccountMarginAccountSummary: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/sub-account/margin/accountSummary',
      tags: ['Sub-Account'],
      summary: "Summary of Sub-account's Margin Account (For Master Account)",
      description: 'Weight(IP): 10',
      successDescription: 'Margin sub-account details',
    })
    .input(
      type({
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        totalAssetOfBtc: 'string',
        totalLiabilityOfBtc: 'string',
        totalNetAssetOfBtc: 'string',
        subAccountList: type(
          type({
            email: 'string',
            totalAssetOfBtc: 'string',
            totalLiabilityOfBtc: 'string',
            totalNetAssetOfBtc: 'string',
          }),
        ).array(),
      }),
    ),
  postSapiV1SubAccountFuturesEnable: oc
    .route({
      method: 'POST',
      path: '/sapi/v1/sub-account/futures/enable',
      tags: ['Sub-Account'],
      summary: 'Enable Futures for Sub-account (For Master Account)',
      description: 'Weight(IP): 1',
      successDescription: 'Futures status',
    })
    .input(
      type({
        email: type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(type({ email: 'string', isFuturesEnabled: 'boolean' })),
  getSapiV1SubAccountFuturesAccount: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/sub-account/futures/account',
      tags: ['Sub-Account'],
      summary: "Detail on Sub-account's Futures Account (For Master Account)",
      description: 'Weight(IP): 10',
      successDescription: 'Futures account details',
    })
    .input(
      type({
        email: type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        email: 'string',
        asset: 'string',
        assets: type(
          type({
            asset: 'string',
            initialMargin: 'string',
            maintenanceMargin: 'string',
            marginBalance: 'string',
            maxWithdrawAmount: 'string',
            openOrderInitialMargin: 'string',
            positionInitialMargin: 'string',
            unrealizedProfit: 'string',
            walletBalance: 'string',
          }),
        ).array(),
        canDeposit: 'boolean',
        canTrade: 'boolean',
        canWithdraw: 'boolean',
        feeTier: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        maxWithdrawAmount: 'string',
        totalInitialMargin: 'string',
        totalMaintenanceMargin: 'string',
        totalMarginBalance: 'string',
        totalOpenOrderInitialMargin: 'string',
        totalPositionInitialMargin: 'string',
        totalUnrealizedProfit: 'string',
        totalWalletBalance: 'string',
        updateTime: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
  getSapiV1SubAccountFuturesAccountSummary: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/sub-account/futures/accountSummary',
      tags: ['Sub-Account'],
      summary: "Summary of Sub-account's Futures Account (For Master Account)",
      description: 'Weight(IP): 1',
      successDescription: 'Futures account summary',
    })
    .input(
      type({
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        totalInitialMargin: 'string',
        totalMaintenanceMargin: 'string',
        totalMarginBalance: 'string',
        totalOpenOrderInitialMargin: 'string',
        totalPositionInitialMargin: 'string',
        totalUnrealizedProfit: 'string',
        totalWalletBalance: 'string',
        asset: 'string',
        subAccountList: type(
          type({
            email: 'string',
            totalInitialMargin: 'string',
            totalMaintenanceMargin: 'string',
            totalMarginBalance: 'string',
            totalOpenOrderInitialMargin: 'string',
            totalPositionInitialMargin: 'string',
            totalUnrealizedProfit: 'string',
            totalWalletBalance: 'string',
            asset: 'string',
          }),
        ).array(),
      }),
    ),
  getSapiV1SubAccountFuturesPositionRisk: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/sub-account/futures/positionRisk',
      tags: ['Sub-Account'],
      summary: 'Futures Position-Risk of Sub-account (For Master Account)',
      description: 'Weight(IP): 10',
      successDescription: 'Futures account summary',
    })
    .input(
      type({
        email: type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type(
        type({
          entryPrice: 'string',
          leverage: type('string').describe('current initial leverage'),
          maxNotional: type('string').describe('notional value limit of current initial leverage'),
          liquidationPrice: 'string',
          markPrice: 'string',
          positionAmount: 'string',
          symbol: 'string',
          unrealizedProfit: 'string',
        }),
      ).array(),
    ),
  postSapiV1SubAccountFuturesTransfer: oc
    .route({
      method: 'POST',
      path: '/sapi/v1/sub-account/futures/transfer',
      tags: ['Sub-Account'],
      summary: 'Transfer for Sub-account (For Master Account)',
      description: 'Weight(IP): 1',
      successDescription: 'Transfer id',
    })
    .input(
      type({
        email: type('string'),
        asset: type('string'),
        amount: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        type: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 4',
          ),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(type({ txnId: 'string' })),
  postSapiV1SubAccountMarginTransfer: oc
    .route({
      method: 'POST',
      path: '/sapi/v1/sub-account/margin/transfer',
      tags: ['Sub-Account'],
      summary: 'Margin Transfer for Sub-account (For Master Account)',
      description: 'Weight(IP): 1',
      successDescription: 'Transfer id',
    })
    .input(
      type({
        email: type('string'),
        asset: type('string'),
        amount: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        type: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2',
          ),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(type({ txnId: 'string' })),
  postSapiV1SubAccountTransferSubToSub: oc
    .route({
      method: 'POST',
      path: '/sapi/v1/sub-account/transfer/subToSub',
      tags: ['Sub-Account'],
      summary: 'Transfer to Sub-account of Same Master (For Sub-account)',
      description: 'Weight(IP): 1',
      successDescription: 'Transfer id',
    })
    .input(
      type({
        toEmail: type('string'),
        asset: type('string'),
        amount: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(type({ txnId: 'string' })),
  postSapiV1SubAccountTransferSubToMaster: oc
    .route({
      method: 'POST',
      path: '/sapi/v1/sub-account/transfer/subToMaster',
      tags: ['Sub-Account'],
      summary: 'Transfer to Master (For Sub-account)',
      description: 'Weight(IP): 1',
      successDescription: 'Transfer id',
    })
    .input(
      type({
        asset: type('string'),
        amount: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(type({ txnId: 'string' })),
  getSapiV1SubAccountTransferSubUserHistory: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/sub-account/transfer/subUserHistory',
      tags: ['Sub-Account'],
      summary: 'Sub-account Transfer History (For Sub-account)',
      description:
        '- If `type` is not sent, the records of type 2: transfer out will be returned by default.\n- If `startTime` and `endTime` are not sent, the recent 30-day data will be returned.\n\nWeight(IP): 1',
      successDescription: 'Transfer id',
    })
    .input(
      type({
        'asset?': type('string'),
        'type?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type(
        type({
          counterParty: 'string',
          email: 'string',
          type: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
            '1 for transfer in, 2 for transfer out',
          ),
          asset: 'string',
          qty: 'string',
          fromAccountType: 'string',
          toAccountType: 'string',
          status: 'string',
          tranId: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          time: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        }),
      ).array(),
    ),
  getSapiV1SubAccountUniversalTransfer: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/sub-account/universalTransfer',
      tags: ['Sub-Account'],
      summary: 'Universal Transfer History (For Master Account)',
      description:
        '- `fromEmail` and `toEmail` cannot be sent at the same time.\n- Return `fromEmail` equal master account email by default.\n- The query time period must be less then 30 days.\n- If startTime and endTime not sent, return records of the last 30 days by default.\n\nWeight(IP): 1',
      successDescription: 'Transfer History',
    })
    .input(
      type({
        'fromEmail?': type('string'),
        'toEmail?': type('string'),
        'clientTranId?': type('string'),
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type(
        type({
          tranId: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          fromEmail: 'string',
          toEmail: 'string',
          asset: 'string',
          amount: 'string',
          fromAccountType: 'string',
          toAccountType: 'string',
          status: 'string',
          createTimeStamp: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          clientTranId: 'string',
        }),
      ).array(),
    ),
  postSapiV1SubAccountUniversalTransfer: oc
    .route({
      method: 'POST',
      path: '/sapi/v1/sub-account/universalTransfer',
      tags: ['Sub-Account'],
      summary: 'Universal Transfer (For Master Account)',
      description:
        '- You need to enable "internal transfer" option for the api key which requests this endpoint.\n- Transfer from master account by default if fromEmail is not sent.\n- Transfer to master account by default if toEmail is not sent.\n- Supported transfer scenarios:\n  - Master account SPOT transfer to sub-account SPOT,USDT_FUTURE,COIN_FUTURE,MARGIN(Cross),ISOLATED_MARGIN\n  - Sub-account SPOT,USDT_FUTURE,COIN_FUTURE,MARGIN(Cross),ISOLATED_MARGIN transfer to master account SPOT\n  - Transfer between two sub-account SPOT accounts\n\nWeight(IP): 1',
      successDescription: 'Transfer id',
    })
    .input(
      type({
        'fromEmail?': type('string'),
        'toEmail?': type('string'),
        fromAccountType: type(
          "'SPOT' | 'USDT_FUTURE' | 'COIN_FUTURE' | 'MARGIN' | 'ISOLATED_MARGIN'",
        ),
        toAccountType: type(
          "'SPOT' | 'USDT_FUTURE' | 'COIN_FUTURE' | 'MARGIN' | 'ISOLATED_MARGIN'",
        ),
        'clientTranId?': type('string'),
        'symbol?': type('string'),
        asset: type('string'),
        amount: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        tranId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        clientTranId: 'string',
      }),
    ),
  getSapiV2SubAccountFuturesAccount: oc
    .route({
      method: 'GET',
      path: '/sapi/v2/sub-account/futures/account',
      tags: ['Sub-Account'],
      summary: "Detail on Sub-account's Futures Account V2 (For Master Account)",
      description: 'Weight(IP): 1',
      successDescription: 'USDT or COIN Margined Futures Details',
    })
    .input(
      type({
        email: type('string'),
        futuresType: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(type(SubAccountUSDTFuturesDetailsSchema).or(SubAccountCOINFuturesDetailsSchema)),
  getSapiV2SubAccountFuturesAccountSummary: oc
    .route({
      method: 'GET',
      path: '/sapi/v2/sub-account/futures/accountSummary',
      tags: ['Sub-Account'],
      summary: "Summary of Sub-account's Futures Account V2 (For Master Account)",
      description: 'Weight(IP): 10',
      successDescription: 'USDT or COIN Margined Futures Summary',
    })
    .input(
      type({
        futuresType: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(type(SubAccountUSDTFuturesSummarySchema).or(SubAccountCOINFuturesSummarySchema)),
  getSapiV2SubAccountFuturesPositionRisk: oc
    .route({
      method: 'GET',
      path: '/sapi/v2/sub-account/futures/positionRisk',
      tags: ['Sub-Account'],
      summary: 'Futures Position-Risk of Sub-account V2 (For Master Account)',
      description: 'Weight(IP): 1',
      successDescription: 'USDT or COIN Margined Futures Position Risk',
    })
    .input(
      type({
        email: type('string'),
        futuresType: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type(SubAccountUSDTFuturesPositionRiskSchema).or(SubAccountCOINFuturesPositionRiskSchema),
    ),
  postSapiV1SubAccountBlvtEnable: oc
    .route({
      method: 'POST',
      path: '/sapi/v1/sub-account/blvt/enable',
      tags: ['Sub-Account'],
      summary: 'Enable Leverage Token for Sub-account (For Master Account)',
      description: 'Weight(IP): 1',
      successDescription: 'BLVT status',
    })
    .input(
      type({
        email: type('string'),
        enableBlvt: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(type({ email: 'string', enableBlvt: 'boolean' })),
  postSapiV1ManagedSubaccountDeposit: oc
    .route({
      method: 'POST',
      path: '/sapi/v1/managed-subaccount/deposit',
      tags: ['Sub-Account'],
      summary: 'Deposit assets into the managed sub-account(For Investor Master Account)',
      description: 'Weight(IP): 1',
      successDescription: 'Transfer id',
    })
    .input(
      type({
        toEmail: type('string'),
        asset: type('string'),
        amount: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        tranId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
  getSapiV1ManagedSubaccountAsset: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/managed-subaccount/asset',
      tags: ['Sub-Account'],
      summary: 'Managed sub-account asset details(For Investor Master Account)',
      description: 'Weight(IP): 1',
      successDescription: 'List of asset details',
    })
    .input(
      type({
        email: type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type(
        type({
          coin: 'string',
          name: 'string',
          totalBalance: 'string',
          availableBalance: 'string',
          inOrder: 'string',
          btcValue: 'string',
        }),
      ).array(),
    ),
  postSapiV1ManagedSubaccountWithdraw: oc
    .route({
      method: 'POST',
      path: '/sapi/v1/managed-subaccount/withdraw',
      tags: ['Sub-Account'],
      summary: 'Withdrawl assets from the managed sub-account(For Investor Master Account)',
      description: 'Weight(IP): 1',
      successDescription: 'Transfer id',
    })
    .input(
      type({
        fromEmail: type('string'),
        asset: type('string'),
        amount: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'transferDate?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        tranId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
  getSapiV1ManagedSubaccountAccountSnapshot: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/managed-subaccount/accountSnapshot',
      tags: ['Sub-Account'],
      summary: 'Managed sub-account snapshot (For Investor Master Account)',
      description:
        '- The query time period must be less then 30 days\n- Support query within the last one month only\n- If `startTime` and `endTime` not sent, return records of the last 7 days by default\n\nWeight(IP): 2400',
      successDescription: 'Sub-account spot snapshot',
    })
    .input(
      type({
        email: type('string'),
        type: type('string'),
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        code: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        msg: 'string',
        snapshotVos: type(
          type({
            data: type({
              balances: type(type({ asset: 'string', free: 'string', locked: 'string' })).array(),
              totalAssetOfBtc: 'string',
            }),
            type: 'string',
            updateTime: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          }),
        ).array(),
      }),
    ),
  getSapiV1ManagedSubaccountQueryTransLogForInvestor: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/managed-subaccount/queryTransLogForInvestor',
      tags: ['Sub-Account'],
      summary: 'Query Managed Sub Account Transfer Log (For Investor Master Account)',
      description:
        'Investor can use this api to query managed sub account transfer log. This endpoint is available for investor of Managed Sub-Account. A Managed Sub-Account is an account type for investors who value flexibility in asset allocation and account application, while delegating trades to a professional trading team.\n\nWeight(IP): 1',
      successDescription: 'Managed sub account transfer logs (for invest account)',
    })
    .input(
      type({
        email: type('string'),
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'transfers?': type('string'),
        'transferFunctionAccountType?': type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        count: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        managerSubTransferHistoryVos: type(
          type({
            fromEmail: 'string',
            fromAccountType: 'string',
            toEmail: 'string',
            toAccountType: 'string',
            asset: 'string',
            amount: 'string',
            scheduledData: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            createTime: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            status: 'string',
            tranId: 'number.integer',
          }),
        ).array(),
      }),
    ),
  getSapiV1ManagedSubaccountQueryTransLogForTradeParent: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/managed-subaccount/queryTransLogForTradeParent',
      tags: ['Sub-Account'],
      summary: 'Query Managed Sub Account Transfer Log (For Trading Team Master Account)',
      description:
        'Trading team can use this api to query managed sub account transfer log. This endpoint is available for trading team of Managed Sub-Account. A Managed Sub-Account is an account type for investors who value flexibility in asset allocation and account application, while delegating trades to a professional trading team\n\nWeight(IP): 60',
      successDescription: 'Managed sub account transfer logs (for trading team)',
    })
    .input(
      type({
        email: type('string'),
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'transfers?': type('string'),
        'transferFunctionAccountType?': type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        count: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        managerSubTransferHistoryVos: type(
          type({
            fromEmail: 'string',
            fromAccountType: 'string',
            toEmail: 'string',
            toAccountType: 'string',
            asset: 'string',
            amount: 'string',
            scheduledData: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            createTime: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            status: 'string',
            tranId: 'number.integer',
          }),
        ).array(),
      }),
    ),
  getSapiV1ManagedSubaccountFetchFutureAsset: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/managed-subaccount/fetch-future-asset',
      tags: ['Sub-Account'],
      summary: 'Query Managed Sub-account Futures Asset Details (For Investor Master Account)',
      description: 'Investor can use this api to query managed sub account futures asset details',
      successDescription: 'Sub account futures assset details',
    })
    .input(
      type({
        email: type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        code: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        message: 'string',
        snapshotVos: type(
          type({
            type: 'string',
            updateTime: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            data: type({
              assets: type(
                type({
                  asset: 'string',
                  marginBalance: type('number')
                    .atLeast(-3.4028234663852886e38)
                    .atMost(3.4028234663852886e38),
                  walletBalance: type('number')
                    .atLeast(-3.4028234663852886e38)
                    .atMost(3.4028234663852886e38),
                }),
              ).array(),
              position: type(
                type({
                  symbol: 'string',
                  entryPrice: type('number')
                    .atLeast(-3.4028234663852886e38)
                    .atMost(3.4028234663852886e38),
                  markPrice: type('number')
                    .atLeast(-3.4028234663852886e38)
                    .atMost(3.4028234663852886e38),
                  positionAmt: type('number')
                    .atLeast(-3.4028234663852886e38)
                    .atMost(3.4028234663852886e38),
                }),
              ).array(),
            }),
          }),
        ).array(),
      }),
    ),
  getSapiV1ManagedSubaccountMarginAsset: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/managed-subaccount/marginAsset',
      tags: ['Sub-Account'],
      summary: 'Query Managed Sub-account Margin Asset Details (For Investor Master Account)',
      description: 'Investor can use this api to query managed sub account margin asset details',
      successDescription: 'Sub account margin assset details',
    })
    .input(
      type({
        email: type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        marginLevel: 'string',
        totalAssetOfBtc: 'string',
        totalLiabilityOfBtc: 'string',
        totalNetAssetOfBtc: 'string',
        userAssets: type(
          type({
            asset: 'string',
            borrowed: 'string',
            free: 'string',
            interest: 'string',
            locked: 'string',
            netAsset: 'string',
          }),
        ).array(),
      }),
    ),
  getSapiV1ManagedSubaccountInfo: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/managed-subaccount/info',
      tags: ['Sub-Account'],
      summary: 'Query Managed Sub-account List (For Investor)',
      description: "Get investor's managed sub-account list.\n\nWeight(UID): 60",
      successDescription: 'Managed sub account list',
    })
    .input(
      type({
        email: type('string'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        total: 'number.integer',
        managerSubUserInfoVoList: type(
          type({
            rootUserId: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            managersubUserId: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            bindParentUserId: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            'email?': 'string',
            insertTimeStamp: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            bindParentEmail: 'string',
            isSubUserEnabled: 'boolean',
            isUserActive: 'boolean',
            isMarginEnabled: 'boolean',
            isFutureEnabled: 'boolean',
            isSignedLVTRiskAgreement: 'boolean',
          }),
        ).array(),
      }),
    ),
  getSapiV1ManagedSubaccountDepositAddress: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/managed-subaccount/deposit/address',
      tags: ['Sub-Account'],
      summary: 'Get Managed Sub-account Deposit Address (For Investor Master Account)',
      description: "Get investor's managed sub-account deposit address\n\nWeight(UID): 1",
      successDescription: 'Managed sub deposit address',
    })
    .input(
      type({
        email: type('string'),
        coin: type('string'),
        'network?': type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(type({ coin: 'string', address: 'string', tag: 'string', url: 'string' })),
  getSapiV1ManagedSubaccountQueryTransLog: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/managed-subaccount/query-trans-log',
      tags: ['Sub-Account'],
      summary: 'Query Managed Sub Account Transfer Log (For Trading Team Sub Account)(USER_DATA)',
      description:
        'Query Managed Sub Account Transfer Log (For Trading Team Sub Account)\n\nWeight(UID): 60',
      successDescription: 'Managed sub deposit address',
    })
    .input(
      type({
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        transfers: type("'FROM' | 'TO'"),
        transferFunctionAccountType: type(
          "'SPOT' | 'MARGIN' | 'ISOLATED_MARGIN' | 'USDT_FUTURE' | 'COIN_FUTURE'",
        ),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        managerSubTransferHistoryVos: type(
          type({
            fromEmail: 'string',
            fromAccountType: 'string',
            toEmail: 'string',
            toAccountType: 'string',
            asset: 'string',
            amount: 'string',
            scheduledData: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            createTime: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            status: 'string',
            tranId: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          }),
        ).array(),
      }),
    ),
  getSapiV1SubAccountSubAccountApiIpRestriction: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/sub-account/subAccountApi/ipRestriction',
      tags: ['Sub-Account'],
      summary: 'Get IP Restriction for a Sub-account API Key (For Master Account)',
      description: 'Weight(UID): 3000',
      successDescription: 'IP Restriction information',
    })
    .input(
      type({
        email: type('string'),
        subAccountApiKey: type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        ipRestrict: 'string',
        ipList: 'string[]',
        updateTime: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        apiKey: 'string',
      }),
    ),
  deleteSapiV1SubAccountSubAccountApiIpRestrictionIpList: oc
    .route({
      method: 'DELETE',
      path: '/sapi/v1/sub-account/subAccountApi/ipRestriction/ipList',
      tags: ['Sub-Account'],
      summary: 'Delete IP List for a Sub-account API Key (For Master Account)',
      description: 'Weight(UID): 3000',
      successDescription: 'Delete IP information',
    })
    .input(
      type({
        email: type('string'),
        subAccountApiKey: type('string'),
        'ipAddress?': type('string'),
        'thirdPartyName?': type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        ipRestrict: 'string',
        ipList: 'string[]',
        updateTime: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        apiKey: 'string',
      }),
    ),
  getSapiV1SubAccountTransactionStatistics: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/sub-account/transaction-statistics',
      tags: ['Sub-Account'],
      summary: 'Query Sub-account Transaction Statistics (For Master Account)',
      description:
        'Query Sub-account Transaction statistics (For Master Account).\n\nWeight(UID): 60',
      successDescription: 'Sub account transaction statistics',
    })
    .input(
      type({
        email: type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        recent30BtcTotal: 'string',
        recent30BtcFuturesTotal: 'string',
        recent30BtcMarginTotal: 'string',
        recent30BusdTotal: 'string',
        recent30BusdFuturesTotal: 'string',
        recent30BusdMarginTotal: 'string',
        tradeInfoVos: type(
          type({
            'userId?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            'btc?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
            'btcFutures?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
            'btcMargin?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
            'busd?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
            'busdFutures?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
            'busdMargin?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
            'date?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          }),
        ).array(),
      }),
    ),
  postSapiV1SubAccountEoptionsEnable: oc
    .route({
      method: 'POST',
      path: '/sapi/v1/sub-account/eoptions/enable',
      tags: ['Sub-Account'],
      summary: 'Enable Options for Sub-account (For Master Account)(USER_DATA)',
      description: 'Enable Options for Sub-account (For Master Account).\n\nWeight(IP): 1',
      successDescription: 'Sub account EOptions status',
    })
    .input(
      type({
        email: type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(type({ email: 'string', isEOptionsEnabled: 'boolean' })),
  postSapiV2SubAccountSubAccountApiIpRestriction: oc
    .route({
      method: 'POST',
      path: '/sapi/v2/sub-account/subAccountApi/ipRestriction',
      tags: ['Sub-Account'],
      summary: 'Update IP Restriction for Sub-Account API key (For Master Account)',
      description: 'Update IP Restriction for Sub-Account API key\n\nWeight(UID): 3000',
      successDescription: 'Update IP Restriction',
    })
    .input(
      type({
        email: type('string'),
        subAccountApiKey: type('string'),
        status: type('string'),
        'thirdPartyName?': type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        status: 'string',
        ipList: 'string[]',
        updateTime: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        apiKey: 'string',
      }),
    ),
  getSapiV4SubAccountAssets: oc
    .route({
      method: 'GET',
      path: '/sapi/v4/sub-account/assets',
      tags: ['Sub-Account'],
      summary: 'Query Sub-account Assets (For Master Account)',
      description: 'Fetch sub-account assets\n\nWeight(UID): 60',
      successDescription: 'Sub account balances',
    })
    .input(
      type({
        email: type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({ balances: type(type({ asset: 'string', free: 'string', locked: 'string' })).array() }),
    ),
  postApiV3UserDataStream: oc
    .route({
      method: 'POST',
      path: '/api/v3/userDataStream',
      tags: ['Stream'],
      summary: 'Create a ListenKey (USER_STREAM)',
      description:
        'Start a new user data stream.\nThe stream will close after 60 minutes unless a keepalive is sent. If the account has an active `listenKey`, that `listenKey` will be returned and its validity will be extended for 60 minutes.\n\nWeight: 2',
      successDescription: 'Listen key',
    })
    .output(type({ listenKey: 'string' })),
  putApiV3UserDataStream: oc
    .route({
      method: 'PUT',
      path: '/api/v3/userDataStream',
      tags: ['Stream'],
      summary: 'Ping/Keep-alive a ListenKey (USER_STREAM)',
      description:
        "Keepalive a user data stream to prevent a time out. User data streams will close after 60 minutes. It's recommended to send a ping about every 30 minutes.\n\nWeight: 2",
    })
    .input(type({ 'listenKey?': type('string') }))
    .output(type({})),
  deleteApiV3UserDataStream: oc
    .route({
      method: 'DELETE',
      path: '/api/v3/userDataStream',
      tags: ['Stream'],
      summary: 'Close a ListenKey (USER_STREAM)',
      description: 'Close out a user data stream.\n\nWeight: 2',
    })
    .input(type({ 'listenKey?': type('string') }))
    .output(type({})),
  postSapiV1UserDataStream: oc
    .route({
      method: 'POST',
      path: '/sapi/v1/userDataStream',
      tags: ['Margin Stream'],
      summary: 'Create a ListenKey (USER_STREAM)',
      description:
        'Start a new user data stream.\nThe stream will close after 60 minutes unless a keepalive is sent. If the account has an active `listenKey`, that `listenKey` will be returned and its validity will be extended for 60 minutes.\n\nWeight: 1',
      successDescription: 'Margin listen key',
    })
    .output(type({ listenKey: 'string' })),
  putSapiV1UserDataStream: oc
    .route({
      method: 'PUT',
      path: '/sapi/v1/userDataStream',
      tags: ['Margin Stream'],
      summary: 'Ping/Keep-alive a ListenKey (USER_STREAM)',
      description:
        "Keepalive a user data stream to prevent a time out. User data streams will close after 60 minutes. It's recommended to send a ping about every 30 minutes.\n\nWeight: 1",
    })
    .input(type({ 'listenKey?': type('string') }))
    .output(type({})),
  deleteSapiV1UserDataStream: oc
    .route({
      method: 'DELETE',
      path: '/sapi/v1/userDataStream',
      tags: ['Margin Stream'],
      summary: 'Close a ListenKey (USER_STREAM)',
      description: 'Close out a user data stream.\n\nWeight: 1',
    })
    .input(type({ 'listenKey?': type('string') }))
    .output(type({})),
  postSapiV1UserDataStreamIsolated: oc
    .route({
      method: 'POST',
      path: '/sapi/v1/userDataStream/isolated',
      tags: ['Isolated Margin Stream'],
      summary: 'Generate a Listen Key (USER_STREAM)',
      description:
        'Start a new user data stream.\nThe stream will close after 60 minutes unless a keepalive is sent. If the account has an active `listenKey`, that `listenKey` will be returned and its validity will be extended for 60 minutes.\n\nWeight: 1',
      successDescription: 'Isolated margin listen key',
    })
    .output(type({ listenKey: 'string' })),
  putSapiV1UserDataStreamIsolated: oc
    .route({
      method: 'PUT',
      path: '/sapi/v1/userDataStream/isolated',
      tags: ['Isolated Margin Stream'],
      summary: 'Ping/Keep-alive a Listen Key (USER_STREAM)',
      description:
        "Keepalive a user data stream to prevent a time out. User data streams will close after 60 minutes. It's recommended to send a ping about every 30 minutes.\n\nWeight: 1",
    })
    .input(type({ 'listenKey?': type('string') }))
    .output(type({})),
  deleteSapiV1UserDataStreamIsolated: oc
    .route({
      method: 'DELETE',
      path: '/sapi/v1/userDataStream/isolated',
      tags: ['Isolated Margin Stream'],
      summary: 'Close a ListenKey (USER_STREAM)',
      description: 'Close out a user data stream.\n\nWeight: 1',
    })
    .input(type({ 'listenKey?': type('string') }))
    .output(type({})),
  getSapiV1FiatOrders: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/fiat/orders',
      tags: ['Fiat'],
      summary: 'Fiat Deposit/Withdraw History (USER_DATA)',
      description:
        '- If beginTime and endTime are not sent, the recent 30-day data will be returned.\n\nWeight(UID): 90000',
      successDescription: 'History of deposit/withdraw orders',
    })
    .input(
      type({
        transactionType: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 1',
          ),
        'beginTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'rows?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        code: 'string',
        message: 'string',
        data: type(
          type({
            orderNo: 'string',
            fiatCurrency: 'string',
            indicatedAmount: 'string',
            amount: 'string',
            totalFee: 'string',
            method: 'string',
            status: type('string').describe(
              'Processing, Failed, Successful, Finished, Refunding, Refunded, Refund Failed, Order Partial credit Stopped',
            ),
            createTime: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            updateTime: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          }),
        ).array(),
        total: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        success: 'boolean',
      }),
    ),
  getSapiV1FiatPayments: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/fiat/payments',
      tags: ['Fiat'],
      summary: 'Fiat Payments History (USER_DATA)',
      description:
        '- If beginTime and endTime are not sent, the recent 30-day data will be returned.\n\nWeight(IP): 1',
      successDescription: 'History of fiat payments',
    })
    .input(
      type({
        transactionType: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 1',
          ),
        'beginTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'rows?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        code: 'string',
        message: 'string',
        data: type(
          type({
            orderNo: 'string',
            sourceAmount: type('string').describe('Fiat trade amount'),
            fiatCurrency: type('string').describe('Fiat token'),
            obtainAmount: type('string').describe('Crypto trade amount'),
            cryptoCurrency: type('string').describe('Crypto token'),
            totalFee: type('string').describe('Trade fee'),
            price: 'string',
            status: type('string').describe('Processing, Completed, Failed, Refunded'),
            createTime: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            updateTime: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          }),
        ).array(),
        total: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        success: 'boolean',
      }),
    ),
  getSapiV1LendingProjectList: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/lending/project/list',
      tags: ['Savings'],
      summary: 'Get Fixed/Activity Project List(USER_DATA)',
      description: 'Weight(IP): 1',
      successDescription: 'List of fixed projects',
    })
    .input(
      type({
        'asset?': type('string'),
        type: type("'ACTIVITY' | 'CUSTOMIZED_FIXED'"),
        'status?': type("'ALL' | 'SUBSCRIBABLE' | 'UNSUBSCRIBABLE'"),
        'isSortAsc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sortBy?': type("'START_TIME' | 'LOT_SIZE' | 'INTEREST_RATE' | 'DURATION'"),
        'current?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type(
        type({
          asset: 'string',
          displayPriority: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          duration: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          interestPerLot: 'string',
          interestRate: 'string',
          lotSize: 'string',
          lotsLowLimit: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          lotsPurchased: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          lotsUpLimit: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          maxLotsPerUser: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          needKyc: 'boolean',
          projectId: 'string',
          projectName: 'string',
          status: 'string',
          type: 'string',
          withAreaLimitation: 'boolean',
        }),
      ).array(),
    ),
  postSapiV1LendingCustomizedFixedPurchase: oc
    .route({
      method: 'POST',
      path: '/sapi/v1/lending/customizedFixed/purchase',
      tags: ['Savings'],
      summary: 'Purchase Fixed/Activity Project (USER_DATA)',
      description: 'Weight(IP): 1',
      successDescription: 'Generated Purchase Id',
    })
    .input(
      type({
        projectId: type('string'),
        lot: type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(type({ purchaseId: 'string' })),
  getSapiV1LendingProjectPositionList: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/lending/project/position/list',
      tags: ['Savings'],
      summary: 'Get Fixed/Activity Project Position (USER_DATA)',
      description: 'Weight(IP): 1',
      successDescription: 'List of fixed project positions',
    })
    .input(
      type({
        asset: type('string'),
        'projectId?': type('string'),
        'status?': type("'ALL' | 'SUBSCRIBABLE' | 'UNSUBSCRIBABLE'"),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type(
        type({
          asset: 'string',
          canTransfer: 'boolean',
          createTimestamp: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          duration: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          endTime: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          interest: 'string',
          interestRate: 'string',
          lot: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          positionId: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          principal: 'string',
          projectId: 'string',
          projectName: 'string',
          purchaseTime: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          redeemDate: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          startTime: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          status: 'string',
          type: 'string',
        }),
      ).array(),
    ),
  postSapiV1LendingPositionChanged: oc
    .route({
      method: 'POST',
      path: '/sapi/v1/lending/positionChanged',
      tags: ['Savings'],
      summary: 'Change Fixed/Activity Position to Daily Position (USER_DATA)',
      description: '- PositionId is mandatory parameter for fixed position.\n\nWeight(IP): 1',
      successDescription: 'Purchase information',
    })
    .input(
      type({
        projectId: type('string'),
        lot: type('string'),
        'positionId?': type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        dailyPurchaseId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        success: 'boolean',
        time: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
  getSapiV1MiningPubAlgoList: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/mining/pub/algoList',
      tags: ['Mining'],
      summary: 'Acquiring Algorithm (MARKET_DATA)',
      description: 'Weight(IP): 1',
      successDescription: 'Algorithm information',
    })
    .output(
      type({
        code: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        msg: 'string',
        data: type(
          type({
            algoName: 'string',
            algoId: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            poolIndex: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            unit: 'string',
          }),
        ).array(),
      }),
    ),
  getSapiV1MiningPubCoinList: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/mining/pub/coinList',
      tags: ['Mining'],
      summary: 'Acquiring CoinName (MARKET_DATA)',
      description: 'Weight(IP): 1',
      successDescription: 'Coin information',
    })
    .output(
      type({
        code: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        msg: 'string',
        data: type(
          type({
            coinName: 'string',
            coinId: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            poolIndex: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            algoId: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            algoName: 'string',
          }),
        ).array(),
      }),
    ),
  getSapiV1MiningWorkerDetail: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/mining/worker/detail',
      tags: ['Mining'],
      summary: 'Request for Detail Miner List (USER_DATA)',
      description: 'Weight(IP): 5',
      successDescription: "List of workers' hashrates'",
    })
    .input(
      type({
        algo: type('string'),
        userName: type('string'),
        workerName: type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        code: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        msg: 'string',
        data: type(
          type({
            workerName: type('string').describe('Mining Account name'),
            type: type('string').describe('Type of hourly hashrate'),
            hashrateDatas: type(
              type({
                time: type('bigint | number.integer')
                  .or(/^-?\d+$/)
                  .pipe((data) => BigInt(data))
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  ),
                hashrate: 'string',
                reject: type('bigint | number.integer')
                  .or(/^-?\d+$/)
                  .pipe((data) => BigInt(data))
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .describe('Rejection Rate'),
              }),
            ).array(),
          }),
        ).array(),
      }),
    ),
  getSapiV1MiningWorkerList: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/mining/worker/list',
      tags: ['Mining'],
      summary: 'Request for Miner List (USER_DATA)',
      description: 'Weight(IP): 5',
      successDescription: 'List of workers',
    })
    .input(
      type({
        algo: type('string'),
        userName: type('string'),
        'pageIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sort?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sortColumn?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'workerStatus?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        code: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        msg: 'string',
        data: type({
          workerDatas: type(
            type({
              workerId: 'string',
              workerName: 'string',
              status: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('Status：1 valid, 2 invalid, 3 no longer valid'),
              hashRate: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('Real-time rate'),
              dayHashRate: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('24H Hashrate'),
              rejectRate: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('Real-time Rejection Rate'),
              lastShareTime: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('Last submission time'),
            }),
          ).array(),
          totalNum: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          pageSize: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        }),
      }),
    ),
  getSapiV1MiningPaymentList: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/mining/payment/list',
      tags: ['Mining'],
      summary: 'Earnings List (USER_DATA)',
      description: 'Weight(IP): 5',
      successDescription: 'List of earnings',
    })
    .input(
      type({
        algo: type('string'),
        userName: type('string'),
        'coin?': type('string'),
        'startDate?': type('string'),
        'endDate?': type('string'),
        'pageIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        code: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        msg: 'string',
        data: type({
          accountProfits: type(
            type({
              time: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('Mining date'),
              type: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe(
                  '0:Mining Wallet,5:Mining Address,7:Pool Savings,8:Transferred,31:Income Transfer ,32:Hashrate Resale-Mining Wallet 33:Hashrate Resale-Pool Savings',
                ),
              hashTransfer: type('number.integer').describe('Transferred Hashrate'),
              transferAmount: type('number').describe('Transferred Income'),
              dayHashRate: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('Daily Hashrate'),
              profitAmount: type('number').describe('Earnings Amount'),
              coinName: type('string').describe('Coin Type'),
              status: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
                'Status：0:Unpaid, 1:Paying  2：Paid',
              ),
            }),
          ).array(),
          totalNum: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Total Rows'),
          pageSize: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Rows per page'),
        }),
      }),
    ),
  getSapiV1MiningPaymentOther: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/mining/payment/other',
      tags: ['Mining'],
      summary: 'Extra Bonus List (USER_DATA)',
      description: 'Weight(IP): 5',
      successDescription: 'List of extra bonuses',
    })
    .input(
      type({
        algo: type('string'),
        userName: type('string'),
        'coin?': type('string'),
        'startDate?': type('string'),
        'endDate?': type('string'),
        'pageIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        code: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        msg: 'string',
        data: type({
          otherProfits: type(
            type({
              time: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('Mining date'),
              coinName: type('string').describe('Coin Name'),
              type: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
                '1: Merged Mining, 2: Activity Bonus, 3:Rebate 4:Smart Pool 6:Income Transfer 7:Pool Savings',
              ),
              profitAmount: 'number',
              status: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
                '0:Unpaid, 1:Paying  2：Paid',
              ),
            }),
          ).array(),
          totalNum: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Total Rows'),
          pageSize: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Rows per page'),
        }),
      }),
    ),
  getSapiV1MiningHashTransferConfigDetailsList: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/mining/hash-transfer/config/details/list',
      tags: ['Mining'],
      summary: 'Hashrate Resale List (USER_DATA)',
      description: 'Weight(IP): 5',
      successDescription: 'List of hashrate resales',
    })
    .input(
      type({
        'pageIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        code: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        msg: 'string',
        data: type({
          configDetails: type(
            type({
              configId: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('Mining ID'),
              poolUsername: type('string').describe('Transfer out of subaccount'),
              toPoolUsername: type('string').describe('Transfer into subaccount'),
              algoName: type('string').describe('Transfer algorithm'),
              hashRate: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('Transferred Hashrate quantity'),
              startDay: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('Start date'),
              endDay: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('End date'),
              status: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
                '0 Processing, 1：Cancelled, 2：Terminated ',
              ),
            }),
          ).array(),
          totalNum: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          pageSize: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        }),
      }),
    ),
  getSapiV1MiningHashTransferProfitDetails: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/mining/hash-transfer/profit/details',
      tags: ['Mining'],
      summary: 'Hashrate Resale Details (USER_DATA)',
      description: 'Weight(IP): 5',
      successDescription: 'List of hashrate resale details',
    })
    .input(
      type({
        configId: type('string'),
        userName: type('string'),
        'pageIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        code: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        msg: 'string',
        data: type({
          profitTransferDetails: type(
            type({
              poolUsername: type('string').describe('Transfer out of sub-account'),
              toPoolUsername: type('string').describe('Transfer into subaccount'),
              algoName: type('string').describe('Transfer algorithm'),
              hashRate: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('Transferred Hashrate quantity'),
              day: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('Transfer date'),
              amount: type('number').describe('Transfer income'),
              coinName: 'string',
            }),
          ).array(),
          totalNum: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          pageSize: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        }),
      }),
    ),
  postSapiV1MiningHashTransferConfig: oc
    .route({
      method: 'POST',
      path: '/sapi/v1/mining/hash-transfer/config',
      tags: ['Mining'],
      summary: 'Hashrate Resale Request (USER_DATA)',
      description: 'Weight(IP): 5',
      successDescription: 'Mining Account Id',
    })
    .input(
      type({
        userName: type('string'),
        algo: type('string'),
        'startDate?': type('string'),
        'endDate?': type('string'),
        toPoolUser: type('string'),
        hashRate: type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        code: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        msg: 'string',
        data: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Mining Account'),
      }),
    ),
  postSapiV1MiningHashTransferConfigCancel: oc
    .route({
      method: 'POST',
      path: '/sapi/v1/mining/hash-transfer/config/cancel',
      tags: ['Mining'],
      summary: 'Cancel Hashrate Resale configuration (USER_DATA)',
      description: 'Weight(IP): 5',
      successDescription: 'Success flag',
    })
    .input(
      type({
        configId: type('string'),
        userName: type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        code: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        msg: 'string',
        data: 'boolean',
      }),
    ),
  getSapiV1MiningStatisticsUserStatus: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/mining/statistics/user/status',
      tags: ['Mining'],
      summary: 'Statistic List (USER_DATA)',
      description: 'Weight(IP): 5',
      successDescription: 'Mining account statistics',
    })
    .input(
      type({
        algo: type('string'),
        userName: type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        code: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        msg: 'string',
        data: type({
          fifteenMinHashRate: 'string',
          dayHashRate: 'string',
          validNum: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          invalidNum: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          profitToday: type({ BTC: 'string', BSV: 'string', BCH: 'string' }),
          profitYesterday: type({ BTC: 'string', BSV: 'string', BCH: 'string' }),
          userName: 'string',
          unit: 'string',
          algo: 'string',
        }),
      }),
    ),
  getSapiV1MiningStatisticsUserList: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/mining/statistics/user/list',
      tags: ['Mining'],
      summary: 'Account List (USER_DATA)',
      description: 'Weight(IP): 5',
      successDescription: 'List of mining accounts',
    })
    .input(
      type({
        algo: type('string'),
        userName: type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        code: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        msg: 'string',
        data: type(
          type({
            type: 'string',
            userName: 'string',
            list: type(
              type({
                time: type('bigint | number.integer')
                  .or(/^-?\d+$/)
                  .pipe((data) => BigInt(data))
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  ),
                hashrate: 'string',
                reject: 'string',
              }),
            ).array(),
          }),
        ).array(),
      }),
    ),
  getSapiV1MiningPaymentUid: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/mining/payment/uid',
      tags: ['Mining'],
      summary: 'Mining Account Earning (USER_DATA)',
      description: 'Weight(IP): 5',
      successDescription: 'Mining account earnings',
    })
    .input(
      type({
        algo: type('string'),
        'startDate?': type('string'),
        'endDate?': type('string'),
        'pageIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        code: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        msg: 'string',
        data: type({
          accountProfits: type(
            type({
              time: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                ),
              coinName: 'string',
              type: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
                '0:Referral 1:Refund 2:Rebate',
              ),
              puid: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
                'puid',
              ),
              subName: type('string').describe('Mining account'),
              amount: 'number',
            }),
          ).array(),
          totalNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
          pageSize: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        }),
      }),
    ),
  getSapiV1FuturesTransfer: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/futures/transfer',
      tags: ['Futures'],
      summary: 'Get Future Account Transaction History List (USER_DATA)',
      description: 'Weight(IP): 10',
      successDescription: 'Futures Transfer Query',
    })
    .input(
      type({
        asset: type('string'),
        startTime: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'current?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        rows: type(
          type({
            asset: 'string',
            tranId: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            amount: 'string',
            type: 'string',
            timestamp: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            status: type('string').describe(
              'one of PENDING (pending to execution), CONFIRMED (successfully transfered), FAILED (execution failed, nothing happened to your account);',
            ),
          }),
        ).array(),
        total: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    ),
  postSapiV1FuturesTransfer: oc
    .route({
      method: 'POST',
      path: '/sapi/v1/futures/transfer',
      tags: ['Futures'],
      summary: 'New Future Account Transfer (USER_DATA)',
      description: 'Execute transfer between spot account and futures account.\n\nWeight(IP): 1',
      successDescription: 'Futures Transfer',
    })
    .input(
      type({
        asset: type('string'),
        amount: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        type: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        tranId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
  getSapiV1FuturesHistDataLink: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/futures/histDataLink',
      tags: ['Futures'],
      summary: 'Get Future TickLevel Orderbook Historical Data Download Link (USER_DATA)',
      description: 'Weight(IP): 1',
      successDescription: 'data link',
    })
    .input(
      type({
        symbol: type('string'),
        dataType: type("'T_DEPTH' | 'S_DEPTH'"),
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(type({ data: type(type({ day: 'string', url: 'string' })).array() })),
  postSapiV1AlgoFuturesNewOrderVp: oc
    .route({
      method: 'POST',
      path: '/sapi/v1/algo/futures/newOrderVp',
      tags: ['Futures Algo'],
      summary: 'Volume Participation(VP) New Order (TRADE)',
      description:
        'Send in a VP new order. Only support on USDⓈ-M Contracts.\n\n- You need to enable `Futures Trading Permission` for the api key which requests this endpoint.\n- Base URL: https://api.binance.com\n\n- Total Algo open orders max allowed: 10 orders.\n- Leverage of symbols and position mode will be the same as your futures account settings. You can set up through the trading page or fapi.\n- Receiving "success": true does not mean that your order will be executed. Please use the query order endpoints(GET sapi/v1/algo/futures/openOrders or GET sapi/v1/algo/futures/historicalOrders) to check the order status. For example: Your futures balance is insufficient, or open position with reduce only or position side is inconsistent with your own setting. In these cases you will receive "success": true, but the order status will be expired after we check it.\n\nWeight(UID): 3000',
      successDescription: 'Volume Participation(VP) Order',
    })
    .input(
      type({
        symbol: type('string'),
        side: type("'SELL' | 'BUY'"),
        'positionSide?': type("'BOTH' | 'LONG' | 'SHORT'"),
        quantity: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        urgency: type("'LOW' | 'MEDIUM' | 'HIGH'"),
        'clientAlgoId?': type('string'),
        'reduceOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limitPrice?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        clientAlgoId: 'string',
        success: 'boolean',
        code: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        msg: 'string',
      }),
    ),
  postSapiV1AlgoFuturesNewOrderTwap: oc
    .route({
      method: 'POST',
      path: '/sapi/v1/algo/futures/newOrderTwap',
      tags: ['Futures Algo'],
      summary: 'Time-Weighted Average Price(Twap) New Order (TRADE)',
      description:
        'Send in a Twap new order. Only support on USDⓈ-M Contracts.\n\nYou need to enable Futures Trading Permission for the api key which requests this endpoint.\nBase URL: https://api.binance.com\n\n- Total Algo open orders max allowed: 10 orders.\n- Leverage of symbols and position mode will be the same as your futures account settings. You can set up through the trading page or fapi.\n- Receiving "success": true does not mean that your order will be executed. Please use the query order endpoints(GET sapi/v1/algo/futures/openOrders or GET sapi/v1/algo/futures/historicalOrders) to check the order status. For example: Your futures balance is insufficient, or open position with reduce only or position side is inconsistent with your own setting. In these cases you will receive "success": true, but the order status will be expired after we check it.\n- quantity * 60 / duration should be larger than minQty\n- duration cannot be less than 5 mins or more than 24 hours.\n- For delivery contracts, TWAP end time should be one hour earlier than the delivery time of the symbol.\n\nWeight(UID): 3000',
      successDescription: 'Time-Weighted Average Price(Twap) New Order',
    })
    .input(
      type({
        symbol: type('string'),
        side: type("'SELL' | 'BUY'"),
        'positionSide?': type("'BOTH' | 'LONG' | 'SHORT'"),
        quantity: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        duration: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'clientAlgoId?': type('string'),
        'reduceOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limitPrice?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        clientAlgoId: 'string',
        success: 'boolean',
        code: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        msg: 'string',
      }),
    ),
  deleteSapiV1AlgoFuturesOrder: oc
    .route({
      method: 'DELETE',
      path: '/sapi/v1/algo/futures/order',
      tags: ['Futures Algo'],
      summary: 'Cancel Algo Order(TRADE)',
      description:
        'Cancel an active order.\n- You need to enable Futures Trading Permission for the api key which requests this endpoint.\n- Base URL: https://api.binance.com\n\nWeight(IP): 1',
      successDescription: 'Cancelled order',
    })
    .input(
      type({
        algoId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        algoId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        success: 'boolean',
        code: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        msg: 'string',
      }),
    ),
  getSapiV1AlgoFuturesOpenOrders: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/algo/futures/openOrders',
      tags: ['Futures Algo'],
      summary: 'Query Current Algo Open Orders (USER_DATA)',
      description:
        '- You need to enable Futures Trading Permission for the api key which requests this endpoint.\n- Base URL: https://api.binance.com\n\nWeight(IP): 1',
      successDescription: 'Open Algo Orders',
    })
    .input(
      type({
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        total: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'orders?': type(
          type({
            algoId: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            symbol: 'string',
            side: 'string',
            positionSide: 'string',
            totalQty: 'string',
            executedQty: 'string',
            executedAmt: 'string',
            avgPrice: 'string',
            clientAlgoId: 'string',
            bookTime: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            endTime: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            algoStatus: 'string',
            algoType: 'string',
            urgency: 'string',
          }),
        ).array(),
      }),
    ),
  getSapiV1AlgoFuturesHistoricalOrders: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/algo/futures/historicalOrders',
      tags: ['Futures Algo'],
      summary: 'Query Historical Algo Orders (USER_DATA)',
      description:
        '- You need to enable Futures Trading Permission for the api key which requests this endpoint.\n- Base URL: https://api.binance.com\n\nWeight(IP): 1',
      successDescription: 'Historical Algo Orders',
    })
    .input(
      type({
        'symbol?': type('string'),
        'side?': type("'SELL' | 'BUY'"),
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        total: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        orders: type(
          type({
            algoId: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            symbol: 'string',
            side: 'string',
            positionSide: 'string',
            totalQty: 'string',
            executedQty: 'string',
            executedAmt: 'string',
            avgPrice: 'string',
            clientAlgoId: 'string',
            bookTime: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            endTime: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            algoStatus: 'string',
            algoType: 'string',
            urgency: 'string',
          }),
        ).array(),
      }),
    ),
  getSapiV1AlgoFuturesSubOrders: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/algo/futures/subOrders',
      tags: ['Futures Algo'],
      summary: 'Query Sub Orders (USER_DATA)',
      description:
        '- You need to enable Futures Trading Permission for the api key which requests this endpoint.\n- Base URL: https://api.binance.com\n\nWeight(IP): 1',
      successDescription: 'Sub orders',
    })
    .input(
      type({
        algoId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        total: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        executedQty: 'string',
        executedAmt: 'string',
        subOrders: type(
          type({
            algoId: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            orderId: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            orderStatus: 'string',
            'executedQty?': 'string',
            executedAmt: 'string',
            feeAmt: 'string',
            feeAsset: 'string',
            bookTime: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            avgPrice: 'string',
            side: 'string',
            symbol: 'string',
            subId: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            timeInForce: 'string',
            origQty: 'string',
          }),
        ).array(),
      }),
    ),
  postSapiV1AlgoSpotNewOrderTwap: oc
    .route({
      method: 'POST',
      path: '/sapi/v1/algo/spot/newOrderTwap',
      tags: ['Spot Algo'],
      summary: 'Time-Weighted Average Price (Twap) New Order',
      description: 'Place a new spot TWAP order with Algo service.\n\nWeight(UID): 3000',
      successDescription: 'twap order response',
    })
    .input(
      type({
        symbol: type('string'),
        side: type("'SELL' | 'BUY'"),
        quantity: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        duration: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'clientAlgoId?': type('string'),
        'limitPrice?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({ clientAlgoId: 'string', success: 'boolean', code: 'number.integer', msg: 'string' }),
    ),
  deleteSapiV1AlgoSpotOrder: oc
    .route({
      method: 'DELETE',
      path: '/sapi/v1/algo/spot/order',
      tags: ['Spot Algo'],
      summary: 'Cancel Algo Order',
      description: 'Cancel an open TWAP order\n\nWeight(IP): 1',
      successDescription: 'Cancelled twap order response',
    })
    .input(
      type({
        algoId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        algoId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        success: 'boolean',
        code: 'number.integer',
        msg: 'string',
      }),
    ),
  getSapiV1AlgoSpotOpenOrders: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/algo/spot/openOrders',
      tags: ['Spot Algo'],
      summary: 'Query Current Algo Open Orders',
      description: 'Get all open SPOT TWAP orders\n\nWeight(IP): 1',
      successDescription: 'twap open orders',
    })
    .input(
      type({
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        total: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        orders: type(
          type({
            algoId: 'number.integer',
            symbol: 'string',
            side: 'string',
            totalQty: 'string',
            executedQty: 'string',
            executedAmt: 'string',
            avgPrice: 'string',
            clientAlgoId: 'string',
            bookTime: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            endTime: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            algoStatus: 'string',
            algoType: 'string',
            urgency: 'string',
          }),
        ).array(),
      }),
    ),
  getSapiV1AlgoSpotHistoricalOrders: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/algo/spot/historicalOrders',
      tags: ['Spot Algo'],
      summary: 'Query Historical Algo Orders',
      description: 'Get all historical SPOT TWAP orders\n\nWeight(IP): 1',
      successDescription: 'twap historical orders',
    })
    .input(
      type({
        symbol: type('string'),
        side: type("'SELL' | 'BUY'"),
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        total: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        orders: type(
          type({
            algoId: 'number.integer',
            symbol: 'string',
            side: 'string',
            totalQty: 'string',
            executedQty: 'string',
            executedAmt: 'string',
            avgPrice: 'string',
            clientAlgoId: 'string',
            bookTime: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            endTime: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            algoStatus: 'string',
            algoType: 'string',
            urgency: 'string',
          }),
        ).array(),
      }),
    ),
  getSapiV1AlgoSpotSubOrders: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/algo/spot/subOrders',
      tags: ['Spot Algo'],
      summary: 'Query Sub Orders',
      description: 'Get respective sub orders for a specified algoId\n\nWeight(IP): 1',
      successDescription: 'twap sub orders',
    })
    .input(
      type({
        algoId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        total: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        executedQty: 'string',
        executedAmt: 'string',
        subOrders: type(
          type({
            algoId: 'number.integer',
            orderId: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            orderStatus: 'string',
            executedQty: 'string',
            executedAmt: 'string',
            feeAmt: 'string',
            feeAsset: 'string',
            bookTime: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            avgPrice: 'string',
            side: 'string',
            symbol: 'string',
            subId: 'number.integer',
            timeInForce: 'string',
            origQty: 'string',
          }),
        ).array(),
      }),
    ),
  getSapiV1PortfolioAccount: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/portfolio/account',
      tags: ['Portfolio Margin'],
      summary: 'Portfolio Margin Account (USER_DATA)',
      description: "Get the account info\n\n'Weight(IP): 1'",
      successDescription: 'Portfolio account.',
    })
    .input(
      type({
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        uniMMR: type('string').describe('Classic Portfolio margin account maintenance margin rate'),
        accountEquity: type('string').describe('Account equity, unit is USD'),
        actualEquity: type('string').describe('Actual equity, unit is USD'),
        accountMaintMargin: type('string').describe(
          'Classic Portfolio margin account maintenance margin, unit is USD',
        ),
        accountStatus: type('string').describe(
          'Classic Portfolio margin account status:"NORMAL", "MARGIN_CALL", "SUPPLY_MARGIN", "REDUCE_ONLY", "ACTIVE_LIQUIDATION", "FORCE_LIQUIDATION", "BANKRUPTED"',
        ),
        accountType: type('string').describe('PM_1 for classic PM, PM_2 for PM'),
      }),
    ),
  getSapiV1PortfolioCollateralRate: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/portfolio/collateralRate',
      tags: ['Portfolio Margin'],
      summary: 'Portfolio Margin Collateral Rate (MARKET_DATA)',
      description: 'Portfolio Margin Collateral Rate.\n\nWeight(IP): 50',
      successDescription: 'Portfolio Margin Collateral Rate.',
    })
    .output(type(type({ asset: 'string', collateralRate: 'string' })).array()),
  getSapiV2PortfolioCollateralRate: oc
    .route({
      method: 'GET',
      path: '/sapi/v2/portfolio/collateralRate',
      tags: ['Portfolio Margin'],
      summary: 'Portfolio Margin Pro Tiered Collateral Rate(USER_DATA)',
      description: 'Portfolio Margin PRO Tiered Collateral Rate\n\nWeight(IP): 50',
      successDescription: 'Portfolio Margin Collateral Rate.',
    })
    .input(
      type({
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type(
        type({
          asset: 'string',
          collateralInfo: type(
            type({ tierFloor: 'string', tierCap: 'string', collateralRate: 'string' }),
          ).array(),
        }),
      ).array(),
    ),
  getSapiV1PortfolioPmLoan: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/portfolio/pmLoan',
      tags: ['Portfolio Margin'],
      summary: 'Portfolio Margin Bankruptcy Loan Amount (USER_DATA)',
      description: 'Query Portfolio Margin Bankruptcy Loan Amount.\n\nWeight(UID): 500',
      successDescription: 'Portfolio Margin Bankruptcy Loan Amount.',
    })
    .input(
      type({
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(type({ asset: 'string', amount: 'string' })),
  postSapiV1PortfolioRepay: oc
    .route({
      method: 'POST',
      path: '/sapi/v1/portfolio/repay',
      tags: ['Portfolio Margin'],
      summary: 'Portfolio Margin Bankruptcy Loan Repay (USER_DATA)',
      description: 'Repay Portfolio Margin Bankruptcy Loan.\n\nWeight(UID): 3000',
      successDescription: 'Transaction.',
    })
    .input(
      type({
        'from?': type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        tranId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
  getSapiV1PortfolioInterestHistory: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/portfolio/interest-history',
      tags: ['Portfolio Margin'],
      summary: 'Query Classic Portfolio Margin Negative Balance Interest History (USER_DATA)',
      description:
        'Query interest history of negative balance for portfolio margin.\n\nWeight(IP): 50',
      successDescription: 'Balance interest history',
    })
    .input(
      type({
        asset: type('string'),
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type(
        type({
          asset: 'string',
          interest: 'string',
          interestAccruedTime: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          interestRate: 'string',
          principal: 'string',
        }),
      ).array(),
    ),
  getSapiV1PortfolioAssetIndexPrice: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/portfolio/asset-index-price',
      tags: ['Portfolio Margin'],
      summary: 'Query Portfolio Margin Asset Index Price (MARKET_DATA)',
      description:
        'Query Portfolio Margin Asset Index Price\n\nWeight(IP):\n- 1 if send asset\n- 50 if not send asset',
      successDescription: 'asset price index',
    })
    .input(type({ 'asset?': type('string') }))
    .output(
      type(
        type({
          asset: 'string',
          assetIndexPrice: 'string',
          time: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        }),
      ).array(),
    ),
  postSapiV1PortfolioAutoCollection: oc
    .route({
      method: 'POST',
      path: '/sapi/v1/portfolio/auto-collection',
      tags: ['Portfolio Margin'],
      summary: 'Fund Auto-collection (USER_DATA)',
      description:
        'Transfers all assets from Futures Account to Margin account\n\nWeight(IP): 1500',
      successDescription: 'Result',
    })
    .input(
      type({
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(type({ msg: 'string' })),
  postSapiV1PortfolioBnbTransfer: oc
    .route({
      method: 'POST',
      path: '/sapi/v1/portfolio/bnb-transfer',
      tags: ['Portfolio Margin'],
      summary: 'BNB Transfer (USER_DATA)',
      description:
        'BNB transfer can be between Margin Account and USDM Account\n\nWeight(IP): 1500',
      successDescription: 'Result',
    })
    .input(
      type({
        transferSide: type("'TO_UM' | 'FROM_UM'"),
        amount: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        tranId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
  getSapiV1PortfolioRepayFuturesSwitch: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/portfolio/repay-futures-switch',
      tags: ['Portfolio Margin'],
      summary: 'Get Auto-repay-futures Status (USER_DATA)',
      description: 'Query Auto-repay-futures Status\n\nWeight(IP): 30',
      successDescription: 'Result',
    })
    .input(
      type({
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(type({ autoRepay: 'boolean' })),
  postSapiV1PortfolioRepayFuturesSwitch: oc
    .route({
      method: 'POST',
      path: '/sapi/v1/portfolio/repay-futures-switch',
      tags: ['Portfolio Margin'],
      summary: 'Change Auto-repay-futures Status (USER_DATA)',
      description: 'Change Auto-repay-futures Status\n\nWeight(IP): 1500',
      successDescription: 'Result',
    })
    .input(
      type({
        autoRepay: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(type({ msg: 'string' })),
  postSapiV1PortfolioRepayFuturesNegativeBalance: oc
    .route({
      method: 'POST',
      path: '/sapi/v1/portfolio/repay-futures-negative-balance',
      tags: ['Portfolio Margin'],
      summary: 'Repay futures Negative Balance (USER_DATA)',
      description: 'Repay futures Negative Balance\n\nWeight(IP): 1500',
      successDescription: 'Result',
    })
    .input(
      type({
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(type({ msg: 'string' })),
  getSapiV1PortfolioMarginAssetLeverage: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/portfolio/margin-asset-leverage',
      tags: ['Portfolio Margin'],
      summary: 'Get Portfolio Margin Asset Leverage (USER_DATA)',
      description: 'Weight(IP): 50',
      successDescription: 'Classic Portfolio Margin Collateral Rate',
    })
    .output(type(type({ 'asset?': 'string', 'collateralRate?': 'string' })).array()),
  postSapiV1PortfolioAssetCollection: oc
    .route({
      method: 'POST',
      path: '/sapi/v1/portfolio/asset-collection',
      tags: ['Portfolio Margin'],
      summary: 'Fund Collection by Asset (USER_DATA)',
      description:
        'Transfers specific asset from Futures Account to Margin account\n\nWeight(IP): 60',
      successDescription: 'Result',
    })
    .input(
      type({
        asset: type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(type({ msg: 'string' })),
  getSapiV1BlvtTokenInfo: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/blvt/tokenInfo',
      tags: ['BLVT'],
      summary: 'BLVT Info (MARKET_DATA)',
      description: 'Weight(IP): 1',
      successDescription: 'List of token information',
    })
    .input(type({ 'tokenName?': type('string') }))
    .output(
      type(
        type({
          tokenName: 'string',
          description: 'string',
          underlying: 'string',
          tokenIssued: 'string',
          basket: 'string',
          currentBaskets: type(
            type({ symbol: 'string', amount: 'string', notionalValue: 'string' }),
          ).array(),
          nav: 'string',
          realLeverage: 'string',
          fundingRate: 'string',
          dailyManagementFee: 'string',
          purchaseFeePct: 'string',
          dailyPurchaseLimit: 'string',
          redeemFeePct: 'string',
          dailyRedeemLimit: 'string',
          timestamp: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        }),
      ).array(),
    ),
  postSapiV1BlvtSubscribe: oc
    .route({
      method: 'POST',
      path: '/sapi/v1/blvt/subscribe',
      tags: ['BLVT'],
      summary: 'Subscribe BLVT (USER_DATA)',
      description: 'Weight(IP): 1',
      successDescription: 'Subscription Info',
    })
    .input(
      type({
        tokenName: type('string'),
        cost: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        status: type('string').describe('S, P, and F for "success", "pending", and "failure"'),
        tokenName: 'string',
        amount: type('string').describe('subscribed token amount'),
        cost: type('string').describe('subscription cost in usdt'),
        timestamp: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
  getSapiV1BlvtSubscribeRecord: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/blvt/subscribe/record',
      tags: ['BLVT'],
      summary: 'Query Subscription Record (USER_DATA)',
      description: '- Only the data of the latest 90 days is available\n\nWeight(IP): 1',
      successDescription: 'List of subscription record',
    })
    .input(
      type({
        'tokenName?': type('string'),
        'id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        tokenName: 'string',
        amount: type('string').describe('Subscription amount'),
        nav: type('string').describe('NAV price of subscription'),
        fee: type('string').describe('Subscription fee in usdt'),
        totalCharge: type('string').describe('Subscription cost in usdt'),
        timestamp: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
  postSapiV1BlvtRedeem: oc
    .route({
      method: 'POST',
      path: '/sapi/v1/blvt/redeem',
      tags: ['BLVT'],
      summary: 'Redeem BLVT (USER_DATA)',
      description: 'Weight(IP): 1',
      successDescription: 'Redemption record',
    })
    .input(
      type({
        tokenName: type('string'),
        amount: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        status: type('string').describe('S, P, and F for "success", "pending", and "failure"'),
        tokenName: 'string',
        redeemAmount: type('string').describe('Redemption token amount'),
        amount: type('string').describe('Redemption value in usdt'),
        timestamp: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
  getSapiV1BlvtRedeemRecord: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/blvt/redeem/record',
      tags: ['BLVT'],
      summary: 'Redemption Record (USER_DATA)',
      description: '- Only the data of the latest 90 days is available\n\nWeight(IP): 1',
      successDescription: 'List of redemption record',
    })
    .input(
      type({
        'tokenName?': type('string'),
        'id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type(
        type({
          id: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          tokenName: 'string',
          amount: type('string').describe('Redemption amount'),
          nav: type('string').describe('NAV of redemption'),
          fee: type('string').describe('Reemption fee'),
          netProceed: type('string').describe('Net redemption value in usdt'),
          timestamp: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        }),
      ).array(),
    ),
  getSapiV1BlvtUserLimit: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/blvt/userLimit',
      tags: ['BLVT'],
      summary: 'BLVT User Limit Info (USER_DATA)',
      description: 'Weight(IP): 1',
      successDescription: 'List of token limits',
    })
    .input(
      type({
        'tokenName?': type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type(
        type({
          tokenName: 'string',
          userDailyTotalPurchaseLimit: type('string').describe('USDT'),
          userDailyTotalRedeemLimit: type('string').describe('USDT'),
        }),
      ).array(),
    ),
  getSapiV1C2cOrderMatchListUserOrderHistory: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/c2c/orderMatch/listUserOrderHistory',
      tags: ['C2C'],
      summary: 'Get C2C Trade History (USER_DATA)',
      description:
        '- If startTimestamp and endTimestamp are not sent, the recent 30-day data will be returned.\n- The max interval between startTimestamp and endTimestamp is 30 days.\n\nWeight(IP): 1',
      successDescription: 'Trades history',
    })
    .input(
      type({
        tradeType: type("'BUY' | 'SELL'"),
        'startTimestamp?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTimestamp?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'rows?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        code: 'string',
        message: 'string',
        data: type(
          type({
            orderNumber: 'string',
            advNo: 'string',
            tradeType: 'string',
            asset: 'string',
            fiat: 'string',
            fiatSymbol: 'string',
            amount: type('string').describe('Quantity (in Crypto)'),
            totalPrice: 'string',
            unitPrice: type('string').describe('Unit Price (in Fiat)'),
            orderStatus: type('string').describe(
              'PENDING, TRADING, BUYER_PAYED, DISTRIBUTING, COMPLETED, IN_APPEAL, CANCELLED, CANCELLED_BY_SYSTEM',
            ),
            createTime: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            commission: type('string').describe('Transaction Fee (in Crypto)'),
            counterPartNickName: 'string',
            advertisementRole: 'string',
          }),
        ).array(),
        total: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        success: 'boolean',
      }),
    ),
  getSapiV1LoanVipOngoingOrders: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/loan/vip/ongoing/orders',
      tags: ['VIP Loans'],
      summary: 'Get VIP Loan Ongoing Orders (USER_DATA)',
      description: 'VIP loan is available for VIP users only.\n\nWeight(IP): 400',
      successDescription: 'Ongoing VIP Loan Orders',
    })
    .input(
      type({
        'orderId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'collateralAccountId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'loanCoin?': type('string'),
        'collateralCoin?': type('string'),
        'current?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        rows: type(
          type({
            orderId: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            loanCoin: 'string',
            totalDebt: 'string',
            residualInterest: 'string',
            collateralAccountId: 'string',
            collateralCoin: 'string',
            collateralValue: type('string').describe('locked collateral value shown in USD value'),
            'totalCollateralValueAfterHaircut?': 'string',
            'lockedCollateralValue?': 'string',
            currentLTV: 'string',
            expirationTime: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            loanDate: 'string',
            loanRate: 'string',
            loanTerm: 'string',
          }),
        ).array(),
        total: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    ),
  postSapiV1LoanVipRepay: oc
    .route({
      method: 'POST',
      path: '/sapi/v1/loan/vip/repay',
      tags: ['VIP Loans'],
      summary: 'VIP Loan Repay (TRADE)',
      description: 'VIP loan is available for VIP users only.\n\nWeight(UID): 6000',
      successDescription: 'VIP Loan Repayment',
    })
    .input(
      type({
        'orderId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        amount: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        loanCoin: 'string',
        repayAmount: 'string',
        remainingPrincipal: 'string',
        remainingInterest: 'string',
        collateralCoin: 'string',
        currentLTV: 'string',
        repayStatus: type('string').describe('Repaid, Repaying, Failed'),
      }),
    ),
  getSapiV1LoanVipRepayHistory: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/loan/vip/repay/history',
      tags: ['VIP Loans'],
      summary: 'Get VIP Loan Repayment History (USER_DATA)',
      description: 'VIP loan is available for VIP users only.\n\nWeight(IP): 400',
      successDescription: 'VIP Loan Repayment History',
    })
    .input(
      type({
        'orderId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'loanCoin?': type('string'),
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'current?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        rows: type(
          type({
            loanCoin: 'string',
            repayAmount: 'string',
            collateralCoin: 'string',
            repayStatus: type('string').describe('Repaid, Repaying, Failed'),
            repayTime: 'string',
            orderId: 'string',
          }),
        ).array(),
        total: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    ),
  getSapiV1LoanVipCollateralAccount: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/loan/vip/collateral/account',
      tags: ['VIP Loans'],
      summary: 'Check Locked Value of VIP Collateral Account (USER_DATA)',
      description: 'VIP loan is available for VIP users only.\n\nWeight(IP): 6000',
      successDescription: 'VIP Locked Value',
    })
    .input(
      type({
        'orderId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'collateralAccountId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        rows: type(
          type({
            collateralAccountId: 'string',
            collateralCoin: 'string',
            collateralValue: type('string').describe('locked collateral value shown in USD value'),
          }),
        ).array(),
        total: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    ),
  postSapiV1LoanVipBorrow: oc
    .route({
      method: 'POST',
      path: '/sapi/v1/loan/vip/borrow',
      tags: ['VIP Loans'],
      summary: 'VIP Loan Borrow',
      description: 'VIP loan is available for VIP users only.\n\nWeight(UID): 6000',
      successDescription: 'Collateral Assets Data',
    })
    .input(
      type({
        loanAccountId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'loanCoin?': type('string'),
        loanAmount: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        collateralAccountId: type('string'),
        collateralCoin: type('string'),
        isFlexibleRate: type("'TRUE' | 'FALSE'"),
        'loanTerm?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        loanAccountId: 'string',
        requestId: 'string',
        loanCoin: 'string',
        isFlexibleRate: 'string',
        loanAmount: 'string',
        collateralAccountId: 'string',
        collateralCoin: 'string',
        'loanTerm?': 'string',
      }),
    ),
  getSapiV1LoanVipLoanableData: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/loan/vip/loanable/data',
      tags: ['VIP Loans'],
      summary: 'Get Loanable Assets Data',
      description:
        'Get interest rate and borrow limit of loanable assets. The borrow limit is shown in USD value.\n\nWeight(IP): 400',
      successDescription: 'Loanable Assets Data',
    })
    .input(
      type({
        'loanCoin?': type('string'),
        'vipLevel?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        total: 'number.integer',
        rows: type(
          type({
            loanCoin: 'string',
            _flexibleDailyInterestRate: 'string',
            _flexibleYearlyInterestRate: 'string',
            _30dDailyInterestRate: 'string',
            _30dYearlyInterestRate: 'string',
            _60dDailyInterestRate: 'string',
            _60dYearlyInterestRate: 'string',
            minLimit: 'string',
            maxLimit: 'string',
            vipLevel: 'number.integer',
          }),
        ).array(),
      }),
    ),
  getSapiV1LoanVipCollateralData: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/loan/vip/collateral/data',
      tags: ['VIP Loans'],
      summary: 'Get Collateral Asset Data (USER_DATA)',
      description: 'Get collateral asset data.\n\nWeight(IP): 400',
      successDescription: 'Collateral Asset Data',
    })
    .input(
      type({
        'collateralCoin?': type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        rows: type(
          type({
            collateralCoin: 'string',
            _1stCollateralRatio: 'string',
            _1stCollateralRange: 'string',
            _2ndCollateralRatio: 'string',
            _2ndCollateralRange: 'string',
            _3rdCollateralRatio: 'string',
            _3rdCollateralRange: 'string',
            _4thCollateralRatio: 'string',
            _4thCollateralRange: 'string',
          }),
        ).array(),
        total: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    ),
  getSapiV1LoanVipRequestData: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/loan/vip/request/data',
      tags: ['VIP Loans'],
      summary: 'Query Application Status (USER_DATA)',
      description: 'Get Application Status\n\nWeight(UID): 400',
      successDescription: 'Application Status',
    })
    .input(
      type({
        'current?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        total: 'number.integer',
        rows: type(
          type({
            loanAccountId: 'string',
            orderId: 'string',
            requestId: 'string',
            loanCoin: 'string',
            loanAmount: 'string',
            collateralAccountId: 'string',
            collateralCoin: 'string',
            loanTerm: 'number.integer',
            status: 'number.integer',
          }),
        ).array(),
      }),
    ),
  getSapiV1LoanVipRequestInterestRate: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/loan/vip/request/interestRate',
      tags: ['VIP Loans'],
      summary: 'Get Borrow Interest Rate (USER_DATA)',
      description: 'Get borrow interest rate.\n\nWeight(UID): 400',
      successDescription: 'Borrow interest rate',
    })
    .input(
      type({
        'loanCoin?': type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type(
        type({
          asset: 'string',
          flexibleDailyInterestRate: 'string',
          flexibleYearlyInterestRate: 'string',
          time: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        }),
      ).array(),
    ),
  postSapiV1LoanVipRenew: oc
    .route({
      method: 'POST',
      path: '/sapi/v1/loan/vip/renew',
      tags: ['VIP Loans'],
      summary: 'VIP Loan Renew',
      description: 'VIP loan is available for VIP users only.\n\nWeight(UID): 6000',
      successDescription: 'Loan renew result',
    })
    .input(
      type({
        'orderId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'loanTerm?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        loanAccountId: 'string',
        loanCoin: 'string',
        loanAmount: 'string',
        collateralAccountId: 'string',
        collateralCoin: 'string',
        loanTerm: 'string',
      }),
    ),
  getSapiV1LoanIncome: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/loan/income',
      tags: ['Crypto Loans'],
      summary: 'Get Crypto Loans Income History (USER_DATA)',
      description:
        '- If startTime and endTime are not sent, the recent 7-day data will be returned.\n- The max interval between startTime and endTime is 30 days.\n\nWeight(UID): 6000',
      successDescription: 'Loan History',
    })
    .input(
      type({
        'asset?': type('string'),
        'type?': type(
          "'borrowIn' | 'collateralSpent' | 'repayAmount' | 'collateralReturn' | 'addCollateral' | 'removeCollateral' | 'collateralReturnAfterLiquidation'",
        ),
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type(
        type({
          asset: 'string',
          type: 'string',
          amount: 'string',
          timestamp: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          tranId: 'string',
        }),
      ).array(),
    ),
  postSapiV1LoanBorrow: oc
    .route({
      method: 'POST',
      path: '/sapi/v1/loan/borrow',
      tags: ['Crypto Loans'],
      summary: 'Crypto Loan Borrow (TRADE)',
      description: 'Weight(UID): 6000',
      successDescription: 'Borrow Information',
    })
    .input(
      type({
        loanCoin: type('string'),
        'loanAmount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        collateralCoin: type('string'),
        'collateralAmount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        loanTerm: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        loanCoin: 'string',
        loanAmount: 'string',
        collateralCoin: 'string',
        collateralAmount: 'string',
        hourlyInterestRate: 'string',
        orderId: 'string',
      }),
    ),
  getSapiV1LoanBorrowHistory: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/loan/borrow/history',
      tags: ['Crypto Loans'],
      summary: 'Get Crypto Loans Borrow History (USER_DATA)',
      description:
        '- If startTime and endTime are not sent, the recent 90-day data will be returned.\n- The max interval between startTime and endTime is 180 days.\n\nWeight(IP): 400',
      successDescription: 'Borrow History',
    })
    .input(
      type({
        'orderId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'loanCoin?': type('string'),
        'collateralCoin?': type('string'),
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'current?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        rows: type(
          type({
            orderId: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            loanCoin: 'string',
            initialLoanAmount: 'string',
            hourlyInterestRate: 'string',
            loanTerm: 'string',
            collateralCoin: 'string',
            initialCollateralAmount: 'string',
            borrowTime: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            status: 'string',
          }),
        ).array(),
        total: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    ),
  getSapiV1LoanOngoingOrders: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/loan/ongoing/orders',
      tags: ['Crypto Loans'],
      summary: 'Get Loan Ongoing Orders (USER_DATA)',
      description: 'Weight(IP): 300',
      successDescription: 'Ongoing Orders',
    })
    .input(
      type({
        'orderId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'loanCoin?': type('string'),
        'collateralCoin?': type('string'),
        'current?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        rows: type(
          type({
            orderId: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            loanCoin: 'string',
            totalDebt: 'string',
            residualInterest: 'string',
            collateralCoin: 'string',
            collateralAmount: 'string',
            currentLTV: 'string',
            expirationTime: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          }),
        ).array(),
        total: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    ),
  postSapiV1LoanRepay: oc
    .route({
      method: 'POST',
      path: '/sapi/v1/loan/repay',
      tags: ['Crypto Loans'],
      summary: 'Crypto Loan Repay (TRADE)',
      description: 'Weight(UID): 6000',
      successDescription: 'Repayment Information',
    })
    .input(
      type({
        orderId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        amount: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'type?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'collateralReturn?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(type(RepaymentInfoSchema).or(RepaymentInfo2Schema)),
  getSapiV1LoanRepayHistory: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/loan/repay/history',
      tags: ['Crypto Loans'],
      summary: 'Get Loan Repayment History (USER_DATA)',
      description:
        'If startTime and endTime are not sent, the recent 90-day data will be returned.\nThe max interval between startTime and endTime is 180 days.\n\nWeight(IP): 400',
      successDescription: 'Loan Repayment History',
    })
    .input(
      type({
        'orderId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'loanCoin?': type('string'),
        'collateralCoin?': type('string'),
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'current?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        rows: type(
          type({
            loanCoin: 'string',
            repayAmount: 'string',
            collateralCoin: 'string',
            collateralUsed: 'string',
            collateralReturn: 'string',
            repayType: 'string',
            repayStatus: type('string').describe(
              "'repayType': '1' // 1 for 'repay with borrowed coin', 2 for 'repay with collateral' 'repayStatus': 'Repaid' // Repaid, Repaying, Failed",
            ),
            repayTime: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            orderId: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          }),
        ).array(),
        total: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    ),
  postSapiV1LoanAdjustLtv: oc
    .route({
      method: 'POST',
      path: '/sapi/v1/loan/adjust/ltv',
      tags: ['Crypto Loans'],
      summary: 'Crypto Loan Adjust LTV (TRADE)',
      description: 'Weight(UID): 6000',
      successDescription: 'LTV Adjust',
    })
    .input(
      type({
        orderId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        amount: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        direction: type("'ADDITIONAL' | 'REDUCED'"),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        loanCoin: 'string',
        collateralCoin: 'string',
        direction: 'string',
        amount: 'string',
        currentLTV: 'string',
      }),
    ),
  getSapiV1LoanLtvAdjustmentHistory: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/loan/ltv/adjustment/history',
      tags: ['Crypto Loans'],
      summary: 'Get Loan LTV Adjustment History (USER_DATA)',
      description:
        'If startTime and endTime are not sent, the recent 90-day data will be returned.\nThe max interval between startTime and endTime is 180 days.\n\nWeight(IP): 400',
      successDescription: 'LTV Adjustment History',
    })
    .input(
      type({
        'orderId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'loanCoin?': type('string'),
        'collateralCoin?': type('string'),
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'current?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        rows: type(
          type({
            loanCoin: 'string',
            collateralCoin: 'string',
            direction: 'string',
            amount: 'string',
            preLTV: 'string',
            afterLTV: 'string',
            adjustTime: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            orderId: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          }),
        ).array(),
        total: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    ),
  getSapiV1LoanLoanableData: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/loan/loanable/data',
      tags: ['Crypto Loans'],
      summary: 'Get Loanable Assets Data (USER_DATA)',
      description:
        'Get interest rate and borrow limit of loanable assets. The borrow limit is shown in USD value.\n\nWeight(IP): 400',
      successDescription: 'Loanable Assets Data',
    })
    .input(
      type({
        'loanCoin?': type('string'),
        'vipLevel?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        rows: type(
          type({
            loanCoin: 'string',
            _7dHourlyInterestRate: 'string',
            _7dDailyInterestRate: 'string',
            _14dHourlyInterestRate: 'string',
            _14dDailyInterestRate: 'string',
            _30dHourlyInterestRate: 'string',
            _30dDailyInterestRate: 'string',
            _90dHourlyInterestRate: 'string',
            _90dDailyInterestRate: 'string',
            _180dHourlyInterestRate: 'string',
            _180dDailyInterestRate: 'string',
            minLimit: 'string',
            maxLimit: 'string',
            vipLevel: 'number.integer >= -2147483648 & number.integer <= 2147483647',
          }),
        ).array(),
        total: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    ),
  getSapiV1LoanCollateralData: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/loan/collateral/data',
      tags: ['Crypto Loans'],
      summary: 'Get Collateral Assets Data (USER_DATA)',
      description:
        'Get LTV information and collateral limit of collateral assets. The collateral limit is shown in USD value.\n\nWeight(IP): 400',
      successDescription: 'Collateral Assets Data',
    })
    .input(
      type({
        'collateralCoin?': type('string'),
        'vipLevel?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        rows: type(
          type({
            collateralCoin: 'string',
            initialLTV: 'string',
            marginCallLTV: 'string',
            liquidationLTV: 'string',
            maxLimit: 'string',
            vipLevel: 'number.integer >= -2147483648 & number.integer <= 2147483647',
          }),
        ).array(),
        total: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    ),
  getSapiV1LoanRepayCollateralRate: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/loan/repay/collateral/rate',
      tags: ['Crypto Loans'],
      summary: 'Check Collateral Repay Rate (USER_DATA)',
      description:
        'Get the the rate of collateral coin / loan coin when using collateral repay, the rate will be valid within 8 second.\n\nWeight(IP): 6000',
      successDescription: 'Collateral Assets Data',
    })
    .input(
      type({
        loanCoin: type('string'),
        collateralCoin: type('string'),
        repayAmount: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        loanCoin: 'string',
        collateralCoin: 'string',
        repayAmount: 'string',
        rate: type('string').describe('rate of collateral coin/loan coin'),
      }),
    ),
  postSapiV1LoanCustomizeMarginCall: oc
    .route({
      method: 'POST',
      path: '/sapi/v1/loan/customize/margin_call',
      tags: ['Crypto Loans'],
      summary: 'Crypto Loan Customize Margin Call (TRADE)',
      description: 'Customize margin call for ongoing orders only.\n\nWeight(UID): 6000',
      successDescription: 'Collateral Assets Data',
    })
    .input(
      type({
        'orderId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'collateralCoin?': type('string'),
        marginCall: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        rows: type(
          type({
            orderId: 'string',
            collateralCoin: 'string',
            preMarginCall: 'string',
            afterMarginCall: 'string',
            customizeTime: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          }),
        ).array(),
        total: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    ),
  postSapiV2LoanFlexibleBorrow: oc
    .route({
      method: 'POST',
      path: '/sapi/v2/loan/flexible/borrow',
      tags: ['Crypto Loans'],
      summary: 'Borrow - Flexible Loan Borrow (TRADE)',
      description: '- Only available for master account\n\nWeight(UID): 6000',
      successDescription: 'Collateral Assets Data',
    })
    .input(
      type({
        'loanCoin?': type('string'),
        'loanAmount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'collateralCoin?': type('string'),
        'collateralAmount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        loanCoin: 'string',
        loanAmount: 'string',
        'collateralCoin?': 'string',
        collateralAmount: 'string',
        status: 'string',
      }),
    ),
  getSapiV2LoanFlexibleOngoingOrders: oc
    .route({
      method: 'GET',
      path: '/sapi/v2/loan/flexible/ongoing/orders',
      tags: ['Crypto Loans'],
      summary: 'Borrow - Get Flexible Loan Ongoing Orders (USER_DATA)',
      description: '\nWeight(IP): 300',
      successDescription: 'Collateral Assets Data',
    })
    .input(
      type({
        'loanCoin?': type('string'),
        'collateralCoin?': type('string'),
        'current?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        total: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        rows: type(
          type({
            loanCoin: 'string',
            totalDebt: 'string',
            collateralCoin: 'string',
            collateralAmount: 'string',
            currentLTV: 'string',
          }),
        ).array(),
      }),
    ),
  getSapiV2LoanFlexibleBorrowHistory: oc
    .route({
      method: 'GET',
      path: '/sapi/v2/loan/flexible/borrow/history',
      tags: ['Crypto Loans'],
      summary: 'Borrow - Get Flexible Loan Borrow History (USER_DATA)',
      description:
        '- If startTime and endTime are not sent, the recent 90-day data will be returned.\n- The max interval between startTime and endTime is 180 days.\n\nWeight(IP): 400',
      successDescription: 'Loan borrow histroy',
    })
    .input(
      type({
        'loanCoin?': type('string'),
        'collateralCoin?': type('string'),
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'current?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        total: 'number.integer',
        rows: type(
          type({
            loanCoin: 'string',
            initialLoanAmount: 'string',
            collateralCoin: 'string',
            initialCollateralAmount: 'string',
            borrowTime: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            status: 'string',
          }),
        ).array(),
      }),
    ),
  postSapiV2LoanFlexibleRepay: oc
    .route({
      method: 'POST',
      path: '/sapi/v2/loan/flexible/repay',
      tags: ['Crypto Loans'],
      summary: 'Repay - Flexible Loan Repay (TRADE)',
      description: '- repayAmount is mandatory even fullRepayment = FALSE\n\nWeight(IP): 6000',
      successDescription: 'Loan repay',
    })
    .input(
      type({
        'loanCoin?': type('string'),
        'collateralCoin?': type('string'),
        repayAmount: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'collateralReturn?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'fullRepayment?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        loanCoin: 'string',
        collateralCoin: 'string',
        remainingDebt: 'string',
        remainingCollateral: 'string',
        fullRepayment: 'boolean',
        currentLTV: 'string',
        repayStatus: type('string').describe('Repaid, Repaying, Failed'),
      }),
    ),
  getSapiV2LoanFlexibleRepayHistory: oc
    .route({
      method: 'GET',
      path: '/sapi/v2/loan/flexible/repay/history',
      tags: ['Crypto Loans'],
      summary: 'Repay - Get Flexible Loan Repayment History (USER_DATA)',
      description:
        '- If startTime and endTime are not sent, the recent 90-day data will be returned.\n- The max interval between startTime and endTime is 180 days.\n\nWeight(IP): 400',
      successDescription: 'Loan repay history',
    })
    .input(
      type({
        'loanCoin?': type('string'),
        'collateralCoin?': type('string'),
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'current?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        rows: type(
          type({
            loanCoin: 'string',
            repayAmount: 'string',
            collateralCoin: 'string',
            collateralReturn: 'string',
            repayStatus: 'string',
            repayTime: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          }),
        ).array(),
        total: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    ),
  postSapiV2LoanFlexibleAdjustLtv: oc
    .route({
      method: 'POST',
      path: '/sapi/v2/loan/flexible/adjust/ltv',
      tags: ['Crypto Loans'],
      summary: 'Adjust LTV - Flexible Loan Adjust LTV (TRADE)',
      description:
        '- API Key needs Spot & Margin Trading permission for this endpoint\n\nWeight(UID): 6000',
      successDescription: 'adjust LTV result',
    })
    .input(
      type({
        'loanCoin?': type('string'),
        'collateralCoin?': type('string'),
        adjustmentAmount: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        direction: type("'ADDITIONAL' | 'REDUCED'"),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        loanCoin: 'string',
        collateralCoin: 'string',
        direction: 'string',
        adjustmentAmount: 'string',
        currentLTV: 'string',
      }),
    ),
  getSapiV2LoanFlexibleLtvAdjustmentHistory: oc
    .route({
      method: 'GET',
      path: '/sapi/v2/loan/flexible/ltv/adjustment/history',
      tags: ['Crypto Loans'],
      summary: 'Adjust LTV - Get Flexible Loan LTV Adjustment History (USER_DATA)',
      description:
        '- If startTime and endTime are not sent, the recent 90-day data will be returned.\n- The max interval between startTime and endTime is 180 days.\n\nWeight(IP): 400',
      successDescription: 'LTV adjustment history',
    })
    .input(
      type({
        'loanCoin?': type('string'),
        'collateralCoin?': type('string'),
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'current?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        rows: type(
          type({
            loanCoin: 'string',
            collateralCoin: 'string',
            direction: 'string',
            collateralAmount: 'string',
            preLTV: 'string',
            afterLTV: 'string',
            adjustTime: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          }),
        ).array(),
        total: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    ),
  getSapiV2LoanFlexibleLoanableData: oc
    .route({
      method: 'GET',
      path: '/sapi/v2/loan/flexible/loanable/data',
      tags: ['Crypto Loans'],
      summary: 'Get Flexible Loan Assets Data (USER_DATA)',
      description:
        'Get interest rate and borrow limit of flexible loanable assets. The borrow limit is shown in USD value.\n\nWeight(IP): 400',
      successDescription: 'Loan asset data',
    })
    .input(
      type({
        'loanCoin?': type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        rows: type(
          type({
            loanCoin: 'string',
            flexibleInterestRate: 'string',
            flexibleMinLimit: 'string',
            flexibleMaxLimit: 'string',
          }),
        ).array(),
        total: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    ),
  getSapiV2LoanFlexibleCollateralData: oc
    .route({
      method: 'GET',
      path: '/sapi/v2/loan/flexible/collateral/data',
      tags: ['Crypto Loans'],
      summary: 'Get Flexible Loan Collateral Assets Data (USER_DATA)',
      description:
        "Get LTV information and collateral limit of flexible loan's collateral assets. The collateral limit is shown in USD value.\n\nWeight(IP): 400",
      successDescription: 'Loan asset data',
    })
    .input(
      type({
        'collateralCoin?': type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        rows: type(
          type({
            collateralCoin: 'string',
            initialLTV: 'string',
            marginCallLTV: 'string',
            liquidationLTV: 'string',
            maxLimit: 'string',
          }),
        ).array(),
        total: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    ),
  getSapiV1PayTransactions: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/pay/transactions',
      tags: ['Pay'],
      summary: 'Get Pay Trade History (USER_DATA)',
      description:
        "- If startTime and endTime are not sent, the recent 90 days' data will be returned.\n- The max interval between startTime and endTime is 90 days.\n- Support for querying orders within the last 18 months.\n\nWeight(UID): 3000",
      successDescription: 'Pay History',
    })
    .input(
      type({
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        code: 'string',
        message: 'string',
        data: type(
          type({
            orderType: type('string').describe(
              'Enum：PAY(C2B Merchant Acquiring Payment), PAY_REFUND(C2B Merchant Acquiring Payment,refund), C2C(C2C Transfer Payment),CRYPTO_BOX(Crypto box), CRYPTO_BOX_RF(Crypto Box, refund), C2C_HOLDING(Transfer to new Binance user), C2C_HOLDING_RF(Transfer to new Binance user,refund), PAYOUT(B2C Disbursement Payment)',
            ),
            transactionId: 'string',
            transactionTime: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            amount: type('string').describe(
              'order amount(up to 8 decimal places), positive is income, negative is expenditure',
            ),
            currency: 'string',
            walletType: 'number.integer',
            walletTypes: 'number.integer[]',
            fundsDetail: type(type({ currency: 'string', amount: 'string' })).array(),
            payerInfo: type({
              name: 'string',
              type: 'string',
              binanceId: 'string',
              accountId: 'string',
            }),
            receiverInfo: type({
              name: 'string',
              type: 'string',
              email: 'string',
              binanceId: 'string',
              accountId: 'string',
              countryCode: 'string',
              phoneNumber: 'string',
              mobileCode: 'string',
              'extend?': type(
                type({
                  institutionName: 'string',
                  cardNumber: 'string',
                  digitalWalletId: 'string',
                }),
              ).array(),
            }),
          }),
        ).array(),
        success: 'boolean',
      }),
    ),
  getSapiV1ConvertExchangeInfo: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/convert/exchangeInfo',
      tags: ['Convert'],
      summary: 'List All Convert Pairs',
      description:
        'Query for all convertible token pairs and the tokens’ respective upper/lower limits\n\nWeight(IP): 3000',
      successDescription: 'List Convert Pairs',
    })
    .input(type({ 'fromAsset?': type('string'), 'toAsset?': type('string') }))
    .output(
      type(
        type({
          fromAsset: 'string',
          toAsset: 'string',
          fromAssetMinAmount: 'string',
          fromAssetMaxAmount: 'string',
          toAssetMinAmount: 'string',
          toAssetMaxAmount: 'string',
        }),
      ).array(),
    ),
  getSapiV1ConvertAssetInfo: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/convert/assetInfo',
      tags: ['Convert'],
      summary: 'Query order quantity precision per asset (USER_DATA)',
      description: 'Query for supported asset precision information\n\nWeight(IP): 100',
      successDescription: 'Asset Precision Information',
    })
    .input(
      type({
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type(
        type({
          asset: 'string',
          fraction: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        }),
      ).array(),
    ),
  postSapiV1ConvertGetQuote: oc
    .route({
      method: 'POST',
      path: '/sapi/v1/convert/getQuote',
      tags: ['Convert'],
      summary: 'Send quote request (USER_DATA)',
      description: 'Request a quote for the requested token pairs\n\nWeight(UID): 200',
      successDescription: 'Quote Request',
    })
    .input(
      type({
        fromAsset: type('string'),
        toAsset: type('string'),
        'fromAmount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'toAmount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'validTime?': type('string'),
        'walletType?': type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        quoteId: 'string',
        ratio: 'string',
        inverseRatio: 'string',
        validTimestamp: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        toAmount: 'string',
        fromAmount: 'string',
      }),
    ),
  postSapiV1ConvertAcceptQuote: oc
    .route({
      method: 'POST',
      path: '/sapi/v1/convert/acceptQuote',
      tags: ['Convert'],
      summary: 'Accept Quote (TRADE)',
      description: 'Accept the offered quote by quote ID.\n\nWeight(UID): 500',
      successDescription: 'Accept Quote',
    })
    .input(
      type({
        quoteId: type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        orderId: 'string',
        createTime: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        orderStatus: 'string',
      }),
    ),
  getSapiV1ConvertOrderStatus: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/convert/orderStatus',
      tags: ['Convert'],
      summary: 'Order status (USER_DATA)',
      description: 'Query order status by order ID.\n\nWeight(UID): 100',
      successDescription: 'Order Status',
    })
    .input(
      type({
        'orderId?': type('string'),
        'quoteId?': type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        orderId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        orderStatus: 'string',
        fromAsset: 'string',
        fromAmount: 'string',
        toAsset: 'string',
        toAmount: 'string',
        ratio: 'string',
        inverseRatio: 'string',
        createTime: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
  postSapiV1ConvertLimitPlaceOrder: oc
    .route({
      method: 'POST',
      path: '/sapi/v1/convert/limit/placeOrder',
      tags: ['Convert'],
      summary: 'Place limit order (USER_DATA)',
      description:
        'Enable users to place a limit order\n\n- baseAsset or quoteAsset can be determined via exchangeInfo endpoint.\n- Limit price is defined from baseAsset to quoteAsset.\n- Either baseAmount or quoteAmount is used.\n\nWeight(UID): 500',
    })
    .input(
      type({
        baseAsset: type('string'),
        quoteAsset: type('string'),
        limitPrice: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'baseAmount?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'quoteAmount?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        side: type("'SELL' | 'BUY'"),
        'walletType?': type("'SPOT' | 'FUNDING' | 'SPOT_FUNDING'"),
        'expiredType?': type("'1_D' | '3_D' | '7_D' | '30_D'"),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        orderId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        status: 'string',
      }),
    ),
  postSapiV1ConvertLimitCancelOrder: oc
    .route({
      method: 'POST',
      path: '/sapi/v1/convert/limit/cancelOrder',
      tags: ['Convert'],
      summary: 'Cancel limit order (USER_DATA)',
      description: 'Enable users to cancel a limit order\n\nWeight(UID): 200',
      successDescription: 'Cancel Order',
    })
    .input(
      type({
        orderId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        orderId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        status: 'string',
      }),
    ),
  getSapiV1ConvertLimitQueryOpenOrders: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/convert/limit/queryOpenOrders',
      tags: ['Convert'],
      summary: 'Query limit open orders (USER_DATA)',
      description: 'Enable users to query for all existing limit orders\n\nWeight(UID): 3000',
      successDescription: 'All existing limit orders',
    })
    .input(
      type({
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        list: type(
          type({
            quoteId: 'string',
            orderId: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            orderStatus: 'string',
            fromAsset: 'string',
            fromAmount: 'string',
            toAsset: 'string',
            toAmount: 'string',
            ratio: 'string',
            inverseRatio: 'string',
            createTime: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            expiredTimestamp: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          }),
        ).array(),
      }),
    ),
  getSapiV1ConvertTradeFlow: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/convert/tradeFlow',
      tags: ['Convert'],
      summary: 'Get Convert Trade History (USER_DATA)',
      description:
        '- The max interval between startTime and endTime is 30 days.\n\nWeight(UID): 3000',
      successDescription: 'Convert Trade History',
    })
    .input(
      type({
        startTime: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        endTime: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        list: type(
          type({
            quoteId: 'string',
            orderId: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            orderStatus: 'string',
            fromAsset: 'string',
            fromAmount: 'string',
            toAsset: 'string',
            toAmount: 'string',
            ratio: type('string').describe('price ratio'),
            inverseRatio: type('string').describe('inverse price'),
            createTime: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          }),
        ).array(),
        startTime: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        endTime: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        limit: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        moreData: 'boolean',
      }),
    ),
  getSapiV1RebateTaxQuery: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/rebate/taxQuery',
      tags: ['Rebate'],
      summary: 'Get Spot Rebate History Records (USER_DATA)',
      description:
        "- The max interval between startTime and endTime is 90 days.\n- If startTime and endTime are not sent, the recent 7 days' data will be returned.\n- The earliest startTime is supported on June 10, 2020\n\nWeight(UID): 3000",
      successDescription: 'Rebate History',
    })
    .input(
      type({
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        status: 'string',
        type: 'string',
        code: 'string',
        data: type({
          page: 'number.integer >= -2147483648 & number.integer <= 2147483647',
          totalRecords: 'number.integer >= -2147483648 & number.integer <= 2147483647',
          totalPageNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
          data: type(
            type({
              asset: 'string',
              type: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
                'rebate type：1 is commission rebate，2 is referral kickback',
              ),
              amount: 'string',
              updateTime: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                ),
            }),
          ).array(),
        }),
      }),
    ),
  getSapiV1NftHistoryTransactions: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/nft/history/transactions',
      tags: ['NFT'],
      summary: 'Get NFT Transaction History (USER_DATA)',
      description:
        "- The max interval between startTime and endTime is 90 days.\n- If startTime and endTime are not sent, the recent 7 days' data will be returned.\n\nWeight(UID): 3000",
      successDescription: 'NFT Transaction History',
    })
    .input(
      type({
        orderType: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        total: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        list: type(
          type({
            orderNo: type('string').describe(
              '0: purchase order, 1: sell order, 2: royalty income, 3: primary market order, 4: mint fee',
            ),
            tokens: type(
              type({ network: 'string', tokenId: 'string', contractAddress: 'string' }),
            ).array(),
            tradeTime: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            tradeAmount: 'string',
            tradeCurrency: 'string',
          }),
        ).array(),
      }),
    ),
  getSapiV1NftHistoryDeposit: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/nft/history/deposit',
      tags: ['NFT'],
      summary: 'Get NFT Deposit History(USER_DATA)',
      description:
        "- The max interval between startTime and endTime is 90 days.\n- If startTime and endTime are not sent, the recent 7 days' data will be returned.\n\nWeight(UID): 3000",
      successDescription: 'NFT Deposit History',
    })
    .input(
      type({
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        total: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        list: type(
          type({
            network: 'string',
            txID: 'number.integer | null',
            contractAdrress: 'string',
            tokenId: 'string',
            timestamp: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          }),
        ).array(),
      }),
    ),
  getSapiV1NftHistoryWithdraw: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/nft/history/withdraw',
      tags: ['NFT'],
      summary: 'Get NFT Withdraw History (USER_DATA)',
      description:
        "- The max interval between startTime and endTime is 90 days.\n- If startTime and endTime are not sent, the recent 7 days' data will be returned.\n\nWeight(UID): 3000",
      successDescription: 'NFT Withdraw History',
    })
    .input(
      type({
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        total: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        list: type(
          type({
            network: 'string',
            txID: 'string',
            contractAdrress: 'string',
            tokenId: 'string',
            timestamp: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            fee: 'number',
            feeAsset: 'string',
          }),
        ).array(),
      }),
    ),
  getSapiV1NftUserGetAsset: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/nft/user/getAsset',
      tags: ['NFT'],
      summary: 'Get NFT Asset (USER_DATA)',
      description: 'Weight(UID): 3000',
      successDescription: 'Asset Information',
    })
    .input(
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        total: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        list: type(
          type({ network: 'string', contractAddress: 'string', tokenId: 'string' }),
        ).array(),
      }),
    ),
  postSapiV1GiftcardCreateCode: oc
    .route({
      method: 'POST',
      path: '/sapi/v1/giftcard/createCode',
      tags: ['Gift Card'],
      summary: 'Create a Binance Code (USER_DATA)',
      description:
        'This API is for creating a Binance Code. To get started with, please make sure:\n\n- You have a Binance account\n- You have passed kyc\n- You have a sufficient balance in your Binance funding wallet\n- You need Enable Withdrawals for the API Key which requests this endpoint.\n\nDaily creation volume: 2 BTC / 24H Daily creation times: 200 Codes / 24H\n\nWeight(IP): 1',
      successDescription: 'Code creation',
    })
    .input(
      type({
        token: type('string'),
        amount: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        code: 'string',
        message: 'string',
        data: type({
          referenceNo: 'string',
          code: 'string',
          expiredTime: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        }),
        success: 'boolean',
      }),
    ),
  postSapiV1GiftcardRedeemCode: oc
    .route({
      method: 'POST',
      path: '/sapi/v1/giftcard/redeemCode',
      tags: ['Gift Card'],
      summary: 'Redeem a Binance Code (USER_DATA)',
      description:
        'This API is for redeeming the Binance Code. Once redeemed, the coins will be deposited in your funding wallet.\n\nPlease note that if you enter the wrong code 5 times within 24 hours, you will no longer be able to redeem any Binance Code that day.\n\nWeight(IP): 1',
      successDescription: 'Redeemed Information',
    })
    .input(
      type({
        code: type('string'),
        'externalUid?': type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        code: 'string',
        message: 'string',
        data: type({
          token: 'string',
          amount: 'string',
          referenceNo: 'string',
          identityNo: 'string',
        }),
        success: 'boolean',
      }),
    ),
  getSapiV1GiftcardVerify: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/giftcard/verify',
      tags: ['Gift Card'],
      summary: 'Verify a Binance Code (USER_DATA)',
      description:
        'This API is for verifying whether the Binance Code is valid or not by entering Binance Code or reference number.\n\nPlease note that if you enter the wrong binance code 5 times within an hour, you will no longer be able to verify any binance code for that hour.\n\nWeight(IP): 1',
      successDescription: 'Code Verification',
    })
    .input(
      type({
        referenceNo: type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        code: 'string',
        message: 'string',
        data: type({ valid: 'boolean', token: 'string', amount: 'string' }),
        success: 'boolean',
      }),
    ),
  getSapiV1GiftcardCryptographyRsaPublicKey: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/giftcard/cryptography/rsa-public-key',
      tags: ['Gift Card'],
      summary: 'Fetch RSA Public Key (USER_DATA)',
      description:
        'This API is for fetching the RSA Public Key.\nThis RSA Public key will be used to encrypt the card code.\nPlease note that the RSA Public key fetched is valid only for the current day.\n\nWeight(IP): 1',
      successDescription: 'RSA Public Key.',
    })
    .input(
      type({
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(type({ code: 'string', message: 'string', data: 'string', success: 'boolean' })),
  postSapiV1GiftcardBuyCode: oc
    .route({
      method: 'POST',
      path: '/sapi/v1/giftcard/buyCode',
      tags: ['Gift Card'],
      summary: 'Buy a Binance Code (TRADE)',
      description:
        'This API is for buying a fixed-value Binance Code, which means your Binance Code will be redeemable to a token that is different to the token that you are paying in. If the token you’re paying and the redeemable token are the same, please use the Create Binance Code endpoint.\nYou can use supported crypto currency or fiat token as baseToken to buy Binance Code that is redeemable to your chosen faceToken.\nOnce successfully purchased, the amount of baseToken would be deducted from your funding wallet.\n\nTo get started with, please make sure:\n- You have a Binance account\n- You have passed kyc\n- You have a sufficient balance in your Binance funding wallet\n- You need Enable Withdrawals for the API Key which requests this endpoint.\n\nDaily creation volume: 2 BTC / 24H Daily creation times: 200 Codes / 24H\n\nWeight(IP): 1',
      successDescription: 'Code creation',
    })
    .input(
      type({
        baseToken: type('string'),
        faceToken: type('string'),
        baseTokenAmount: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        code: 'string',
        message: 'string',
        data: type({
          referenceNo: 'string',
          code: 'string',
          expiredTime: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        }),
        success: 'boolean',
      }),
    ),
  getSapiV1GiftcardBuyCodeTokenLimit: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/giftcard/buyCode/token-limit',
      tags: ['Gift Card'],
      summary: 'Fetch Token Limit (USER_DATA)',
      description:
        "This API is to help you verify which tokens are available for you to purchase fixed-value gift cards as mentioned in section 2 and it's limitation.\n\nWeight(IP): 1",
      successDescription: 'Token limit',
    })
    .input(
      type({
        baseToken: type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        code: 'string',
        message: 'string',
        data: type({
          'coin?': 'string',
          'fromMin?': 'string',
          'fromMax?': 'string',
          referenceNo: 'unknown',
          code: 'unknown',
        }),
        success: 'boolean',
      }),
    ),
  getSapiV1LendingAutoInvestTargetAssetList: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/lending/auto-invest/target-asset/list',
      tags: ['Auto-Invest'],
      summary: 'Get target asset list (USER_DATA)',
      description: 'Weight(IP): 1',
      successDescription: 'Target asset list',
    })
    .input(
      type({
        'targetAsset?': type('string'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'current?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        'targetAssets?': 'string',
        'autoInvestAssetList?': type(
          type({
            targetAsset: 'string',
            roiAndDimensionTypeList: type(
              type({ simulateRoi: 'string', dimensionValue: 'string', dimensionUnit: 'string' }),
            ).array(),
          }),
        ).array(),
      }),
    ),
  getSapiV1LendingAutoInvestTargetAssetRoiList: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/lending/auto-invest/target-asset/roi/list',
      tags: ['Auto-Invest'],
      summary: 'Get target asset ROI data (USER_DATA)',
      description: 'ROI return list for target asset\n\nWeight(IP): 1',
      successDescription: 'Target asset list',
    })
    .input(
      type({
        targetAsset: type('string'),
        hisRoiType: type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(type(type({ date: 'string', simulateRoi: 'string' })).array()),
  getSapiV1LendingAutoInvestAllAsset: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/lending/auto-invest/all/asset',
      tags: ['Auto-Invest'],
      summary: 'Query all source asset and target asset (USER_DATA)',
      description: 'Query all source assets and target assets\n\nWeight(IP): 1',
      successDescription: 'Target asset',
    })
    .input(
      type({
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(type({ targetAssets: 'string[]', sourceAssets: 'string[]' })),
  getSapiV1LendingAutoInvestSourceAssetList: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/lending/auto-invest/source-asset/list',
      tags: ['Auto-Invest'],
      summary: 'Query source asset list (USER_DATA)',
      description: 'Query Source Asset to be used for investment\n\nWeight(IP): 1',
      successDescription: 'Asset list',
    })
    .input(
      type({
        'targetAsset?': type('string'),
        'indexId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        usageType: type('string'),
        'flexibleAllowedToUse?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        feeRate: 'string',
        sourceAssets: type(
          type({
            sourceAsset: 'string',
            assetMinAmount: 'string',
            assetMaxAmount: 'string',
            scale: 'string',
            flexibleAmount: 'string',
          }),
        ).array(),
      }),
    ),
  postSapiV1LendingAutoInvestPlanAdd: oc
    .route({
      method: 'POST',
      path: '/sapi/v1/lending/auto-invest/plan/add',
      tags: ['Auto-Invest'],
      summary: 'Investment plan creation (USER_DATA)',
      description: 'Post an investment plan creation\n\nWeight(IP): 1',
      successDescription: 'Plan result',
    })
    .input(
      type({
        sourceType: type("'MAIN_SITE' | 'TR'"),
        'requestId?': type('string'),
        planType: type("'SINGLE' | 'PORTFOLIO' | 'INDEX'"),
        'IndexId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        subscriptionAmount: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        subscriptionCycle: type(
          "'H1' | 'H4' | 'H8' | 'H12' | 'WEEKLY' | 'DAILY' | 'MONTHLY' | 'BI_WEEKLY'",
        ),
        'subscriptionStartDay?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'subscriptionStartWeekday?': type("'MON' | 'TUE' | 'WED' | 'THU' | 'FRI' | 'SAT' | 'SUN'"),
        subscriptionStartTime: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        sourceAsset: type('string'),
        'flexibleAllowedToUse?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        details: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'targetAsset?': 'string',
              'percentage?': type('string')
                .pipe((data, ctx) =>
                  /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                )
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                ),
            }),
          ).array(),
        ),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        planId: 'number.integer',
        nextExecutionDateTime: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
  postSapiV1LendingAutoInvestPlanEdit: oc
    .route({
      method: 'POST',
      path: '/sapi/v1/lending/auto-invest/plan/edit',
      tags: ['Auto-Invest'],
      summary: 'Investment plan adjustment',
      description: 'Query Source Asset to be used for investment\n\nWeight(IP): 1',
      successDescription: 'Plan result',
    })
    .input(
      type({
        planId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        subscriptionAmount: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        subscriptionCycle: type(
          "'H1' | 'H4' | 'H8' | 'H12' | 'WEEKLY' | 'DAILY' | 'MONTHLY' | 'BI_WEEKLY'",
        ),
        'subscriptionStartDay?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'subscriptionStartWeekday?': type("'MON' | 'TUE' | 'WED' | 'THU' | 'FRI' | 'SAT' | 'SUN'"),
        subscriptionStartTime: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        sourceAsset: type('string'),
        'flexibleAllowedToUse?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'details?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'targetAsset?': 'string',
              'percentage?': type('string')
                .pipe((data, ctx) =>
                  /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                )
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                ),
            }),
          ).array(),
        ),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        planId: 'number.integer',
        nextExecutionDateTime: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
  postSapiV1LendingAutoInvestPlanEditStatus: oc
    .route({
      method: 'POST',
      path: '/sapi/v1/lending/auto-invest/plan/edit-status',
      tags: ['Auto-Invest'],
      summary: 'Change Plan Status',
      description: 'Change Plan Status\n\nWeight(IP): 1',
      successDescription: 'Plan result',
    })
    .input(
      type({
        planId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        status: type("'ONGOING' | 'PAUSED' | 'REMOVED'"),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        planId: 'number.integer',
        nextExecutionDateTime: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        status: 'string',
      }),
    ),
  getSapiV1LendingAutoInvestPlanList: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/lending/auto-invest/plan/list',
      tags: ['Auto-Invest'],
      summary: 'Get list of plans',
      description: 'Query plan lists\n\nWeight(IP): 1',
      successDescription: 'Plan result',
    })
    .input(
      type({
        planType: type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        planValueInUSD: 'string',
        planValueInBTC: 'string',
        pnlInUSD: 'string',
        roi: 'string',
        plan: type(
          type({
            planId: 'number.integer',
            planType: 'string',
            editAllowed: 'string',
            creationDateTime: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            firstExecutionDateTime: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            nextExecutionDateTime: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            status: 'string',
            lastUpdatedDateTime: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            targetAsset: 'string',
            totalTargetAmount: 'string',
            sourceAsset: 'string',
            totalInvestedInUSD: 'string',
            subscriptionAmount: 'string',
            subscriptionCycle: 'string',
            subscriptionStartDay: 'string',
            subscriptionStartWeekday: 'string',
            subscriptionStartTime: 'string',
            sourceWallet: 'string',
            flexibleAllowedToUse: 'string',
            planValueInUSD: 'string',
            pnlInUSD: 'string',
            roi: 'string',
          }),
        ).array(),
      }),
    ),
  getSapiV1LendingAutoInvestPlanId: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/lending/auto-invest/plan/id',
      tags: ['Auto-Invest'],
      summary: 'Query holding details of the plan',
      description: 'Query holding details of the plan\n\nWeight(IP): 1',
      successDescription: 'Plan result',
    })
    .input(
      type({
        'planId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'requestId?': type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        'planValueInUSD?': 'string',
        'planValueInBTC?': 'string',
        'pnlInUSD?': 'string',
        'roi?': 'string',
        'plan?': type(
          type({
            planId: 'number.integer',
            planType: 'string',
            editAllowed: 'string',
            flexibleAllowedToUse: 'string',
            creationDateTime: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            firstExecutionDateTime: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            nextExecutionDateTime: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            status: 'string',
            targetAsset: 'string',
            sourceAsset: 'string',
            totalInvestedInUSD: 'string',
            planValueInUSD: 'string',
            pnlInUSD: 'string',
            roi: 'string',
            details: type(
              type({
                targetAsset: 'string',
                averagePriceInUSD: 'string',
                totalInvestedInUSD: 'string',
                purchasedAmount: 'string',
                purchasedAmountUnit: 'string',
                pnlInUSD: 'string',
                roi: 'string',
                percentage: 'string',
                assetStatus: 'string',
                availableAmount: 'string',
                availableAmountUnit: 'string',
                redeemedAmout: 'string',
                redeemedAmoutUnit: 'string',
                assetValueInUSD: 'string',
              }),
            ).array(),
          }),
        ).array(),
      }),
    ),
  getSapiV1LendingAutoInvestHistoryList: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/lending/auto-invest/history/list',
      tags: ['Auto-Invest'],
      summary: 'Query subscription transaction history',
      description: 'Query subscription transaction history of a plan\n\nWeight(IP): 1',
      successDescription: 'Plan result',
    })
    .input(
      type({
        'planId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'targetAsset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'planType?': type("'SINGLE' | 'PORTFOLIO' | 'INDEX' | 'ALL'"),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'current?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type(
        type({
          id: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          targetAsset: 'string',
          planType: 'string',
          planName: 'string',
          planId: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          transactionDateTime: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          transactionStatus: 'string',
          failedType: 'string',
          sourceAsset: 'string',
          sourceAssetAmount: 'string',
          targetAssetAmount: 'string',
          sourceWallet: 'string',
          flexibleUsed: 'string',
          transactionFee: 'string',
          transactionFeeUnit: 'string',
          executionPrice: 'string',
          executionType: 'string',
          subscriptionCycle: 'string',
        }),
      ).array(),
    ),
  getSapiV1LendingAutoInvestIndexInfo: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/lending/auto-invest/index/info',
      tags: ['Auto-Invest'],
      summary: 'Query Index Details(USER_DATA)',
      description: 'Query index details\n\nWeight(IP): 1',
      successDescription: 'Index result',
    })
    .input(
      type({
        indexId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        indexId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        indexName: 'string',
        status: 'string',
        assetAllocation: type(type({ targetAsset: 'string', allocation: 'string' })).array(),
      }),
    ),
  getSapiV1LendingAutoInvestIndexUserSummary: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/lending/auto-invest/index/user-summary',
      tags: ['Auto-Invest'],
      summary: 'Query Index Linked Plan Position Details(USER_DATA)',
      description: 'Details on users Index-Linked plan position details\n\nWeight(IP): 1',
      successDescription: 'Position Details',
    })
    .input(
      type({
        indexId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        indexId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        totalInvestedInUSD: 'string',
        currentInvestedInUSD: type('string').describe('current invest'),
        pnlInUSD: type('string').describe('PNL of the plan in USD based on current amount'),
        roi: type('string').describe('ROI of the plan based on current amount'),
        assetAllocation: type(
          type({ targetAsset: type('string').describe('for pie chart'), allocation: 'string' }),
        ).array(),
        details: type(
          type({
            targetAsset: 'string',
            averagePriceInUSD: type('string').describe('average price of the asset in USD'),
            totalInvestedInUSD: type('string').describe(
              'total source asset invested for this target asset in equivilent of USD',
            ),
            currentInvestedInUSD: type('string').describe('current invest'),
            purchasedAmount: type('string').describe('purchased amount of target asset'),
            pnlInUSD: type('string').describe('PNL denominated in USD'),
            roi: type('string').describe('ROI calculated in decimal'),
            percentage: type('string').describe(
              "asset allocation in the plan. If it's single plan, then it's 100",
            ),
            availableAmount: 'string',
            redeemedAmount: 'string',
            assetValueInUSD: 'string',
          }),
        ).array(),
      }),
    ),
  postSapiV1LendingAutoInvestOneOff: oc
    .route({
      method: 'POST',
      path: '/sapi/v1/lending/auto-invest/one-off',
      tags: ['Auto-Invest'],
      summary: 'One Time Transaction(TRADE)',
      description: 'One time transaction\n\nWeight(IP): 1',
      successDescription: 'transaction result',
    })
    .input(
      type({
        sourceType: type('string'),
        'requestId?': type('string'),
        subscriptionAmount: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        sourceAsset: type('string'),
        'flexibleAllowedToUse?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'planId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'indexId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'details?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'targetAsset?': 'string',
              'percentage?': type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
            }),
          ).array(),
        ),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        transactionId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        waitSecond: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    ),
  getSapiV1LendingAutoInvestOneOffStatus: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/lending/auto-invest/one-off/status',
      tags: ['Auto-Invest'],
      summary: 'Query One-Time Transaction Status (USER_DATA)',
      description: 'Transaction status for one-time transaction\n\nWeight(IP): 1',
      successDescription: 'transaction result',
    })
    .input(
      type({
        transactionId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'requestId?': type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        transactionId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        status: 'string',
      }),
    ),
  postSapiV1LendingAutoInvestRedeem: oc
    .route({
      method: 'POST',
      path: '/sapi/v1/lending/auto-invest/redeem',
      tags: ['Auto-Invest'],
      summary: 'Index Linked Plan Redemption (TRADE)',
      description: 'To redeem index-Linked plan holdings\n\nWeight(IP): 1',
      successDescription: 'Redemption result',
    })
    .input(
      type({
        indexId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'requestId?': type('string'),
        redemptionPercentage: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        redemptionId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
  getSapiV1LendingAutoInvestRedeemHistory: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/lending/auto-invest/redeem/history',
      tags: ['Auto-Invest'],
      summary: 'Index Linked Plan Redemption History (USER_DATA)',
      description:
        'Get the history of Index Linked Plan Redemption transactions\n\nMax 30 day difference between startTime and endTime\nIf no startTime and endTime, default to show past 30 day records\n\nWeight(IP): 1',
      successDescription: 'Redemption history',
    })
    .input(
      type({
        requestId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'current?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'asset?': type('string'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type(
        type({
          indexId: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          indexName: 'string',
          redemptionId: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          status: 'string',
          asset: 'string',
          amount: 'string',
          redemptionDateTime: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          transactionFee: 'string',
          transactionFeeUnit: 'string',
        }),
      ).array(),
    ),
  getSapiV1LendingAutoInvestRebalanceHistory: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/lending/auto-invest/rebalance/history',
      tags: ['Auto-Invest'],
      summary: 'Index Linked Plan Rebalance Details (USER_DATA)',
      description:
        'Get the history of Index Linked Plan Redemption transactions\n\nMax 30 day difference between startTime and endTime\nIf no startTime and endTime, default to show past 30 day records\n\nWeight(IP): 1',
      successDescription: 'Rebalance Details',
    })
    .input(
      type({
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'current?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type(
        type({
          indexId: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          indexName: 'string',
          rebalanceId: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          status: 'string',
          rebalanceFee: 'string',
          rebalanceFeeUnit: 'string',
          transactionDetails: type(
            type({
              asset: 'string',
              transactionDateTime: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                ),
              rebalanceDirection: 'string',
              rebalanceAmount: 'string',
            }),
          ).array(),
        }),
      ).array(),
    ),
  postSapiV2EthStakingEthStake: oc
    .route({
      method: 'POST',
      path: '/sapi/v2/eth-staking/eth/stake',
      tags: ['Staking'],
      summary: 'Subscribe ETH Staking V2(TRADE)',
      description:
        'Stake ETH to get WBETH\n\n- You need to open Enable Spot & Margin Trading permission for the API Key which requests this endpoint.\n\nWeight(IP): 150',
      successDescription: 'Subscribed WBETH',
    })
    .input(
      type({
        amount: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        success: 'boolean',
        wbethAmount: 'string',
        conversionRatio: type('string').describe('ETH amount per 1 WBETH'),
      }),
    ),
  postSapiV1EthStakingEthRedeem: oc
    .route({
      method: 'POST',
      path: '/sapi/v1/eth-staking/eth/redeem',
      tags: ['Staking'],
      summary: 'Redeem ETH (TRADE)',
      description:
        'Redeem WBETH or BETH and get ETH\n\n- You need to open Enable Spot & Margin Trading permission for the API Key which requests this endpoint.\n\nWeight(IP): 150',
      successDescription: 'Returned ETH',
    })
    .input(
      type({
        'asset?': type('string'),
        amount: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        success: 'boolean',
        arrivalTime: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        ethAmount: 'string',
        conversionRatio: 'string',
      }),
    ),
  getSapiV1EthStakingEthHistoryStakingHistory: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/eth-staking/eth/history/stakingHistory',
      tags: ['Staking'],
      summary: 'Get ETH staking history (USER_DATA)',
      description:
        "- The time between startTime and endTime cannot be longer than 3 months.\n- If startTime and endTime are both not sent, then the last 30 days' data will be returned.\n- If startTime is sent but endTime is not sent, the next 30 days' data beginning from startTime will be returned.\n- If endTime is sent but startTime is not sent, the 30 days' data before endTime will be returned.\n\nWeight(IP): 150",
      successDescription: 'ETH staking history',
    })
    .input(
      type({
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'current?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        rows: type(
          type({
            time: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            asset: 'string',
            amount: 'string',
            status: type('string').describe('PENDING, SUCCESS, FAILED'),
            distributeAmount: 'string',
            conversionRatio: 'string',
          }),
        ).array(),
        total: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
  getSapiV1EthStakingEthHistoryRedemptionHistory: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/eth-staking/eth/history/redemptionHistory',
      tags: ['Staking'],
      summary: 'Get ETH redemption history (USER_DATA)',
      description:
        "- The time between startTime and endTime cannot be longer than 3 months.\n- If startTime and endTime are both not sent, then the last 30 days' data will be returned.\n- If startTime is sent but endTime is not sent, the next 30 days' data beginning from startTime will be returned.\n- If endTime is sent but startTime is not sent, the 30 days' data before endTime will be returned.\n\nWeight(IP): 150",
      successDescription: 'ETH redemption history',
    })
    .input(
      type({
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'current?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        rows: type(
          type({
            time: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            arrivalTime: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            asset: 'string',
            amount: 'string',
            status: type('string').describe('PENDING, SUCCESS, FAILED'),
            distributeAsset: 'string',
            distributeAmount: 'string',
            conversionRatio: 'string',
          }),
        ).array(),
        total: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
  getSapiV1EthStakingEthHistoryRewardsHistory: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/eth-staking/eth/history/rewardsHistory',
      tags: ['Staking'],
      summary: 'Get BETH rewards distribution history(USER_DATA)',
      description:
        "- The time between startTime and endTime cannot be longer than 3 months.\n- If startTime and endTime are both not sent, then the last 30 days' data will be returned.\n- If startTime is sent but endTime is not sent, the next 30 days' data beginning from startTime will be returned.\n- If endTime is sent but startTime is not sent, the 30 days' data before endTime will be returned.\n\nWeight(IP): 150",
      successDescription: 'BETH rewards distribution history',
    })
    .input(
      type({
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'current?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        rows: type(
          type({
            time: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            asset: 'string',
            holding: type('string').describe('BETH holding balance'),
            amount: type('string').describe('Distributed rewards'),
            annualPercentageRate: type('string').describe('0.5 means 50% here'),
            status: 'string',
          }),
        ).array(),
        total: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
  getSapiV1EthStakingEthQuota: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/eth-staking/eth/quota',
      tags: ['Staking'],
      summary: 'Get current ETH staking quota (USER_DATA)',
      description: 'Weight(IP): 150',
      successDescription: 'Eth staking quota',
    })
    .input(
      type({
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        leftStakingPersonalQuota: type('string').describe(
          'Show min(Daily available limit, total personal staking quota)',
        ),
        leftRedemptionPersonalQuota: type('string').describe(
          'Show min(Daily personal redeem quota, total redemption limit)',
        ),
      }),
    ),
  getSapiV1EthStakingEthHistoryRateHistory: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/eth-staking/eth/history/rateHistory',
      tags: ['Staking'],
      summary: 'Get WBETH Rate History (USER_DATA)',
      description:
        "- The time between startTime and endTime cannot be longer than 3 months.\n- If startTime and endTime are both not sent, then the last 30 days' data will be returned.\n- If startTime is sent but endTime is not sent, the next 30 days' data beginning from startTime will be returned.\n- If endTime is sent but startTime is not sent, the 30 days' data before endTime will be returned.\n\nWeight(IP): 150",
      successDescription: 'WBETH Rate History',
    })
    .input(
      type({
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'current?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        rows: type(
          type({
            annualPercentageRate: type('string').describe('BETH APR'),
            exchangeRate: type('string').describe('BETH value per 1 WBETH'),
            time: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          }),
        ).array(),
        total: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
  getSapiV2EthStakingAccount: oc
    .route({
      method: 'GET',
      path: '/sapi/v2/eth-staking/account',
      tags: ['Staking'],
      summary: 'ETH Staking account V2(USER_DATA)',
      description: 'Weight(IP): 150',
      successDescription: 'ETH Staking account',
    })
    .input(
      type({
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        holdingInETH: 'string',
        holdings: type({ wbethAmount: 'string', bethAmount: 'string' }),
        thirtyDaysProfitInETH: 'string',
        profit: type({ amountFromWBETH: 'string', amountFromBETH: 'string' }),
      }),
    ),
  postSapiV1EthStakingWbethWrap: oc
    .route({
      method: 'POST',
      path: '/sapi/v1/eth-staking/wbeth/wrap',
      tags: ['Staking'],
      summary: 'Wrap BETH(TRADE)',
      description:
        '- You need to open Enable Spot & Margin Trading permission for the API Key which requests this endpoint.\n\nWeight(IP): 150',
      successDescription: 'Wrap BETH',
    })
    .input(
      type({
        amount: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(type({ success: 'boolean', wbethAmount: 'string', exchangeRate: 'string' })),
  getSapiV1EthStakingWbethHistoryWrapHistory: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/eth-staking/wbeth/history/wrapHistory',
      tags: ['Staking'],
      summary: 'Get WBETH wrap history (USER_DATA)',
      description:
        "- The time between startTime and endTime cannot be longer than 3 months.\n- If startTime and endTime are both not sent, then the last 30 days' data will be returned.\n- If startTime is sent but endTime is not sent, the next 30 days' data beginning from startTime will be returned.\n- If endTime is sent but startTime is not sent, the 30 days' data before endTime will be returned.\n\nWeight(IP): 150",
      successDescription: 'WBETH wrap history',
    })
    .input(
      type({
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'current?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        rows: type(
          type({
            time: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            fromAsset: 'string',
            fromAmount: 'string',
            toAsset: 'string',
            toAmount: 'string',
            exchangeRate: type('string').describe('BETH amount per 1 WBETH'),
            status: type('string').describe('PENDING, SUCCESS, FAILED'),
          }),
        ).array(),
        total: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
  getSapiV1EthStakingWbethHistoryUnwrapHistory: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/eth-staking/wbeth/history/unwrapHistory',
      tags: ['Staking'],
      summary: 'Get WBETH unwrap history (USER_DATA)',
      description:
        "- The time between startTime and endTime cannot be longer than 3 months.\n- If startTime and endTime are both not sent, then the last 30 days' data will be returned.\n- If startTime is sent but endTime is not sent, the next 30 days' data beginning from startTime will be returned.\n- If endTime is sent but startTime is not sent, the 30 days' data before endTime will be returned.\n\nWeight(IP): 150",
      successDescription: 'WBETH unwrap history',
    })
    .input(
      type({
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'current?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        rows: type(
          type({
            time: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            fromAsset: 'string',
            fromAmount: 'string',
            toAsset: 'string',
            toAmount: 'string',
            exchangeRate: type('string').describe('BETH amount per 1 WBETH'),
            status: type('string').describe('PENDING, SUCCESS, FAILED'),
          }),
        ).array(),
        total: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
  getSapiV1EthStakingEthHistoryWbethRewardsHistory: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/eth-staking/eth/history/wbethRewardsHistory',
      tags: ['Staking'],
      summary: 'Get WBETH rewards history(USER_DATA)',
      description:
        "- The time between startTime and endTime cannot be longer than 3 months.\n- If startTime and endTime are both not sent, then the last 30 days' data will be returned.\n- If startTime is sent but endTime is not sent, the next 30 days' data beginning from startTime will be returned.\n- If endTime is sent but startTime is not sent, the 30 days' data before endTime will be returned.\n\nWeight(IP): 150",
      successDescription: 'WBETH rewards history',
    })
    .input(
      type({
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'current?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        estRewardsInETH: 'string',
        rows: type(
          type({
            time: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            amountInETH: type('string').describe('Estimated rewards accrued within WBETH'),
            holding: type('string').describe('WBETH holding balance'),
            holdingInETH: 'string',
            annualPercentageRate: 'string',
          }),
        ).array(),
        total: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
  getSapiV1CopyTradingFuturesUserStatus: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/copyTrading/futures/userStatus',
      tags: ['Copy Trading'],
      summary: 'Get Futures Lead Trader Status(TRADE)',
      description: 'Get Futures Lead Trader Status\n\nWeight(UID): 20',
      successDescription: 'Futures Lead Trader Status',
    })
    .input(
      type({
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        code: 'string',
        message: 'string',
        data: type({
          isLeadTrader: 'boolean',
          time: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        }),
        success: 'boolean',
      }),
    ),
  getSapiV1CopyTradingFuturesLeadSymbol: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/copyTrading/futures/leadSymbol',
      tags: ['Copy Trading'],
      summary: 'Get Futures Lead Trading Symbol Whitelist(USER_DATA)',
      description: 'Get Futures Lead Trading Symbol Whitelist\n\nWeight(IP): 20',
      successDescription: 'Futures Lead Trading Symbol Whitelist',
    })
    .input(
      type({
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        code: 'string',
        message: 'string',
        data: type({ symbol: 'string', baseAsset: 'string', quoteAsset: 'string' }),
      }),
    ),
  getSapiV1SimpleEarnFlexibleList: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/simple-earn/flexible/list',
      tags: ['Simple Earn'],
      summary: 'Get Simple Earn Flexible Product List (USER_DATA)',
      description: 'Get available Simple Earn flexible product list\n\nWeight(IP): 150',
      successDescription: 'Simple Earn Flexible Product List',
    })
    .input(
      type({
        'asset?': type('string'),
        'current?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        rows: type(
          type({
            asset: 'string',
            latestAnnualPercentageRate: 'string',
            tierAnnualPercentageRate: type({ '0-5BTC': 'number', '5-10BTC': 'number' }),
            airDropPercentageRate: 'string',
            canPurchase: 'boolean',
            canRedeem: 'boolean',
            isSoldOut: 'boolean',
            hot: 'boolean',
            minPurchaseAmount: 'string',
            productId: 'string',
            subscriptionStartTime: 'string',
            status: 'string',
          }),
        ).array(),
        total: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
  getSapiV1SimpleEarnLockedList: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/simple-earn/locked/list',
      tags: ['Simple Earn'],
      summary: 'Get Simple Earn Locked Product List (USER_DATA)',
      description: 'Weight(IP): 150',
      successDescription: 'Simple Earn Locked Product List',
    })
    .input(
      type({
        'asset?': type('string'),
        'current?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        rows: type(
          type({
            projectId: 'string',
            detail: type({
              asset: 'string',
              rewardAsset: 'string',
              duration: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                ),
              renewable: 'boolean',
              isSoldOut: 'boolean',
              apr: 'string',
              status: 'string',
              subscriptionStartTime: 'string',
              extraRewardAsset: 'string',
              extraRewardAPR: 'string',
            }),
            quota: type({ totalPersonalQuota: 'string', minimum: 'string' }),
          }),
        ).array(),
        total: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
  postSapiV1SimpleEarnFlexibleSubscribe: oc
    .route({
      method: 'POST',
      path: '/sapi/v1/simple-earn/flexible/subscribe',
      tags: ['Simple Earn'],
      summary: 'Subscribe Flexible Product (TRADE)',
      description: 'Weight(IP): 1\n\nRate Limit: 1/3s per account',
      successDescription: 'Flexible Product Subscription Response',
    })
    .input(
      type({
        productId: type('string'),
        amount: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'autoSubscribe?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sourceAccount?': type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        purchaseId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        success: 'boolean',
      }),
    ),
  postSapiV1SimpleEarnLockedSubscribe: oc
    .route({
      method: 'POST',
      path: '/sapi/v1/simple-earn/locked/subscribe',
      tags: ['Simple Earn'],
      summary: 'Subscribe Locked Product (TRADE)',
      description: 'Weight(IP): 1\n\nRate Limit: 1/3s per account',
      successDescription: 'Locked Product Subscription Response',
    })
    .input(
      type({
        projectId: type('string'),
        amount: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'autoSubscribe?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sourceAccount?': type('string'),
        'redeemTo?': type("'SPOT' | 'FLEXIBLE'"),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        purchaseId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        positionId: 'string',
        success: 'boolean',
      }),
    ),
  postSapiV1SimpleEarnFlexibleRedeem: oc
    .route({
      method: 'POST',
      path: '/sapi/v1/simple-earn/flexible/redeem',
      tags: ['Simple Earn'],
      summary: 'Redeem Flexible Product (TRADE)',
      description: 'Weight(IP): 1\n\nRate Limit: 1/3s per account',
      successDescription: 'Redeem Flexible Product',
    })
    .input(
      type({
        productId: type('string'),
        'redeemAll?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'amount?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'destAccount?': type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        redeemId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        success: 'boolean',
      }),
    ),
  postSapiV1SimpleEarnLockedRedeem: oc
    .route({
      method: 'POST',
      path: '/sapi/v1/simple-earn/locked/redeem',
      tags: ['Simple Earn'],
      summary: 'Redeem Locked Product (TRADE)',
      description: 'Weight(IP): 1\n\nRate Limit: 1/3s per account',
      successDescription: 'Redeem Locked Product',
    })
    .input(
      type({
        positionId: type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        redeemId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        success: 'boolean',
      }),
    ),
  getSapiV1SimpleEarnFlexiblePosition: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/simple-earn/flexible/position',
      tags: ['Simple Earn'],
      summary: 'Get Flexible Product Position (USER_DATA)',
      description: 'Weight(IP): 150',
      successDescription: 'Flexible Product Position',
    })
    .input(
      type({
        'asset?': type('string'),
        'productId?': type('string'),
        'current?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        rows: type(
          type({
            totalAmount: 'string',
            tierAnnualPercentageRate: type({ '0-5BTC': 'number', '5-10BTC': 'number' }),
            latestAnnualPercentageRate: 'string',
            yesterdayAirdropPercentageRate: 'string',
            asset: 'string',
            airDropAsset: 'string',
            canRedeem: 'boolean',
            collateralAmount: 'string',
            productId: 'string',
            yesterdayRealTimeRewards: 'string',
            cumulativeBonusRewards: 'string',
            cumulativeRealTimeRewards: 'string',
            cumulativeTotalRewards: 'string',
            autoSubscribe: 'boolean',
          }),
        ).array(),
        total: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
  getSapiV1SimpleEarnLockedPosition: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/simple-earn/locked/position',
      tags: ['Simple Earn'],
      summary: 'Get Locked Product Position (USER_DATA)',
      description: 'Weight(IP): 150',
      successDescription: 'Locked Product Position',
    })
    .input(
      type({
        'asset?': type('string'),
        'positionId?': type('string'),
        'projectId?': type('string'),
        'current?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        rows: type(
          type({
            positionId: 'string',
            parentPositionId: 'string',
            projectId: 'string',
            asset: 'string',
            amount: 'string',
            purchaseTime: 'string',
            duration: 'string',
            accrualDays: 'string',
            rewardAsset: 'string',
            APY: 'string',
            rewardAmt: type('string').describe('Earned amount'),
            extraRewardAsset: type('string').describe('Rewards assets of extra staking type'),
            extraRewardAPR: type('string').describe('APR of extra staking type'),
            estExtraRewardAmt: type('string').describe(
              'Rewards of extra staking type, distribute when order expires',
            ),
            nextPay: type('string').describe('Next estimated rewards payment'),
            nextPayDate: type('string').describe('Next rewards payment date'),
            payPeriod: type('string').describe('Payment cycle'),
            redeemAmountEarly: type('string').describe('Early redemption amount'),
            rewardsEndDate: type('string').describe('Rewards accrual end date'),
            deliverDate: type('string').describe('Redemption arrival time'),
            redeemPeriod: type('string').describe('Redemption interval'),
            redeemingAmt: type('string').describe('Amount under redemption'),
            redeemTo: type('string').describe('Redeem to Flexible product or Spot wallet'),
            partialAmtDeliverDate: type('string').describe(
              'Arrival time of partial redemption amount of order',
            ),
            canRedeemEarly: type('boolean').describe(
              'When it is true, early redemption can be operated',
            ),
            canFastRedemption: type('boolean').describe(
              'When it is true, fast redemption can be operated',
            ),
            autoSubscribe: type('boolean').describe(
              'When it is true, auto staking can be operated',
            ),
            type: type('string').describe('Order type is auto subscribe or normal'),
            status: 'string',
            canReStake: 'boolean',
          }),
        ).array(),
        total: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
  getSapiV1SimpleEarnAccount: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/simple-earn/account',
      tags: ['Simple Earn'],
      summary: 'Simple Account (USER_DATA)',
      description: 'Weight(IP): 150',
      successDescription: 'Account Information',
    })
    .input(
      type({
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        totalAmountInBTC: 'string',
        totalAmountInUSDT: 'string',
        totalFlexibleAmountInBTC: 'string',
        totalFlexibleAmountInUSDT: 'string',
        totalLockedInBTC: 'string',
        totalLockedInUSDT: 'string',
      }),
    ),
  getSapiV1SimpleEarnFlexibleHistorySubscriptionRecord: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/simple-earn/flexible/history/subscriptionRecord',
      tags: ['Simple Earn'],
      summary: 'Get Flexible Subscription Record (USER_DATA)',
      description: 'Weight(IP): 150',
      successDescription: 'Flexible Product Position',
    })
    .input(
      type({
        'productId?': type('string'),
        'purchaseId?': type('string'),
        'asset?': type('string'),
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'current?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        rows: type(
          type({
            amount: 'string',
            asset: 'string',
            time: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            purchaseId: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            productId: 'string',
            type: type('string').describe(
              'AUTO for auto subscribe, NORMAL for normal subscription, CONVERT for Locked to Flexible, LOAN for flexible loan collateral, AI for Auto Invest subscribe, TRANSFER for Locked Savings to Flexible',
            ),
            sourceAccount: type('string').describe('SPOT, FUNDING, SPOTANDFUNDING'),
            amtFromSpot: type('string').describe('Display if sourceAccount is SPOTANDFUNDING '),
            amtFromFunding: type('string').describe('Display if sourceAccount is SPOTANDFUNDING'),
            status: type('string').describe('PURCHASING/SUCCESS/FAILED'),
          }),
        ).array(),
        total: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
  getSapiV1SimpleEarnLockedHistorySubscriptionRecord: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/simple-earn/locked/history/subscriptionRecord',
      tags: ['Simple Earn'],
      summary: 'Get Locked Subscription Record (USER_DATA)',
      description: 'Weight(IP): 150',
      successDescription: 'Locked Subscription Record',
    })
    .input(
      type({
        'purchaseId?': type('string'),
        'asset?': type('string'),
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'current?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        rows: type(
          type({
            positionId: 'string',
            purchaseId: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            projectId: 'string',
            time: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            asset: 'string',
            amount: 'string',
            lockPeriod: 'string',
            type: type('string').describe(
              'NORMAL for normal subscription, AUTO for auto-subscription order, ACTIVITY for activity order, TRIAL for trial fund order, RESTAKE for restake order',
            ),
            sourceAccount: type('string').describe('SPOT, FUNDING, SPOTANDFUNDING'),
            amtFromSpot: type('string').describe('Display if sourceAccount is SPOTANDFUNDING '),
            amtFromFunding: type('string').describe('Display if sourceAccount is SPOTANDFUNDING'),
            status: type('string').describe('PURCHASING/SUCCESS/FAILED'),
          }),
        ).array(),
        total: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
  getSapiV1SimpleEarnFlexibleHistoryRedemptionRecord: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/simple-earn/flexible/history/redemptionRecord',
      tags: ['Simple Earn'],
      summary: 'Get Flexible Redemption Record (USER_DATA)',
      description: 'Weight(IP): 150',
      successDescription: 'Flexible Redemption Record',
    })
    .input(
      type({
        'productId?': type('string'),
        'redeemId?': type('string'),
        'asset?': type('string'),
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'current?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(
      type({
        rows: type(
          type({
            amount: 'string',
            asset: 'string',
            time: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            projectId: 'string',
            redeemId: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            destAccount: type('string').describe('SPOT, FUNDING'),
            status: 'string',
          }),
        ).array(),
        total: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
  getSapiV1SimpleEarnLockedHistoryRedemptionRecord: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/simple-earn/locked/history/redemptionRecord',
      tags: ['Simple Earn'],
      summary: 'Get Locked Redemption Record (USER_DATA)',
      description: 'Weight(IP): 150',
      successDescription: 'Locked Redemption Record',
    })
    .input(
      type({
        'positionId?': type('string'),
        'redeemId?': type('string'),
        'asset?': type('string'),
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'current?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        rows: type(
          type({
            positionId: 'string',
            redeemId: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            time: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            asset: 'string',
            lockPeriod: 'string',
            amount: 'string',
            originalAmount: 'string',
            type: type('string').describe(
              'MATURE for redeem to Spot Wallet, NEW_TRANSFERRED for redeem to Flexible product, AHEAD for early redemption',
            ),
            deliverDate: 'string',
            lossAmount: type('string').describe('Loss of profit on early redemption'),
            isComplete: 'boolean',
            rewardAsset: 'string',
            rewardAmt: 'string',
            extraRewardAsset: 'string',
            estExtraRewardAmt: 'string',
            status: 'string',
          }),
        ).array(),
        total: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
  getSapiV1SimpleEarnFlexibleHistoryRewardsRecord: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/simple-earn/flexible/history/rewardsRecord',
      tags: ['Simple Earn'],
      summary: 'Get Flexible Rewards History (USER_DATA)',
      description: 'Weight(IP): 150',
      successDescription: 'Flexible Rewards History',
    })
    .input(
      type({
        'productId?': type('string'),
        'asset?': type('string'),
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        type: type('string'),
      }),
    )
    .output(
      type({
        rows: type(
          type({
            asset: 'string',
            rewards: 'string',
            projectId: 'string',
            type: 'string',
            time: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          }),
        ).array(),
        total: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
  getSapiV1SimpleEarnLockedHistoryRewardsRecord: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/simple-earn/locked/history/rewardsRecord',
      tags: ['Simple Earn'],
      summary: 'Get Locked Rewards History (USER_DATA)',
      description: 'Weight(IP): 150',
      successDescription: 'Locked Rewards History',
    })
    .input(
      type({
        'positionId?': type('string'),
        'asset?': type('string'),
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        rows: type(
          type({
            positionId: 'string',
            time: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            asset: 'string',
            lockPeriod: 'string',
            amount: 'string',
          }),
        ).array(),
        total: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
  postSapiV1SimpleEarnFlexibleSetAutoSubscribe: oc
    .route({
      method: 'POST',
      path: '/sapi/v1/simple-earn/flexible/setAutoSubscribe',
      tags: ['Simple Earn'],
      summary: 'Set Flexible Auto Subscribe (USER_DATA)',
      description: 'Weight(IP): 150',
      successDescription: 'Flexible Product Subscription Response',
    })
    .input(
      type({
        productId: type('string'),
        autoSubscribe: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(type({ success: 'boolean' })),
  postSapiV1SimpleEarnLockedSetAutoSubscribe: oc
    .route({
      method: 'POST',
      path: '/sapi/v1/simple-earn/locked/setAutoSubscribe',
      tags: ['Simple Earn'],
      summary: 'Set Locked Auto Subscribe (USER_DATA)',
      description: 'Weight(IP): 150',
      successDescription: 'Locked Auto Subscribe',
    })
    .input(
      type({
        positionId: type('string'),
        autoSubscribe: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(type({ success: 'boolean' })),
  getSapiV1SimpleEarnFlexiblePersonalLeftQuota: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/simple-earn/flexible/personalLeftQuota',
      tags: ['Simple Earn'],
      summary: 'Get Flexible Personal Left Quota (USER_DATA)',
      description: 'Weight(IP): 150',
      successDescription: 'Flexible Personal Left Quota',
    })
    .input(
      type({
        productId: type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(type({ leftPersonalQuota: 'string' })),
  getSapiV1SimpleEarnLockedPersonalLeftQuota: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/simple-earn/locked/personalLeftQuota',
      tags: ['Simple Earn'],
      summary: 'Get Locked Personal Left Quota (USER_DATA)',
      description: 'Weight(IP): 150',
      successDescription: 'Locked Personal Left Quota',
    })
    .input(
      type({
        projectId: type('string'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(type({ leftPersonalQuota: 'string' })),
  getSapiV1SimpleEarnFlexibleSubscriptionPreview: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/simple-earn/flexible/subscriptionPreview',
      tags: ['Simple Earn'],
      summary: 'Get Flexible Subscription Preview (USER_DATA)',
      description: 'Weight(IP): 150',
      successDescription: 'Flexible Subscription Preview',
    })
    .input(
      type({
        productId: type('string'),
        amount: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        totalAmount: 'string',
        rewardAsset: 'string',
        airDropAsset: 'string',
        estDailyBonusRewards: 'string',
        estDailyRealTimeRewards: 'string',
        estDailyAirdropRewards: 'string',
      }),
    ),
  getSapiV1SimpleEarnLockedSubscriptionPreview: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/simple-earn/locked/subscriptionPreview',
      tags: ['Simple Earn'],
      summary: 'Get Locked Subscription Preview (USER_DATA)',
      description: 'Weight(IP): 150',
      successDescription: 'Locked Product Subscription Response',
    })
    .input(
      type({
        projectId: type('string'),
        amount: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'autoSubscribe?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type(
        type({
          rewardAsset: 'string',
          totalRewardAmt: 'string',
          extraRewardAsset: 'string',
          estTotalExtraRewardAmt: 'string',
          nextPay: 'string',
          nextPayDate: 'string',
          valueDate: 'string',
          rewardsEndDate: 'string',
          deliverDate: 'string',
          nextSubscriptionDate: 'string',
        }),
      ).array(),
    ),
  getSapiV1SimpleEarnLockedSetRedeemOption: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/simple-earn/locked/setRedeemOption',
      tags: ['Simple Earn'],
      summary: 'Set Locked Product Redeem Option(USER_DATA)',
      description: 'Set redeem option for Locked product\n\nWeight(IP): 50',
      successDescription: 'Locked Product Redeem Option',
    })
    .input(
      type({
        positionId: type('string'),
        'redeemTo?': type("'SPOT' | 'FLEXIBLE'"),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(type({ success: 'boolean' })),
  getSapiV1SimpleEarnFlexibleHistoryRateHistory: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/simple-earn/flexible/history/rateHistory',
      tags: ['Simple Earn'],
      summary: 'Get Rate History (USER_DATA)',
      description: 'Weight(IP): 150',
      successDescription: 'Rate History',
    })
    .input(
      type({
        productId: type('string'),
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'current?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        rows: type(
          type({
            productId: 'string',
            asset: 'string',
            annualPercentageRate: 'string',
            time: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          }),
        ).array(),
        total: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
  getSapiV1SimpleEarnFlexibleHistoryCollateralRecord: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/simple-earn/flexible/history/collateralRecord',
      tags: ['Simple Earn'],
      summary: 'Get Collateral Record (USER_DATA)',
      description: 'Weight(IP): 150',
      successDescription: 'Collateral Record',
    })
    .input(
      type({
        'productId?': type('string'),
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'current?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        rows: type(
          type({
            amount: 'string',
            productId: 'string',
            asset: 'string',
            createTime: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            type: 'string',
            productName: 'string',
            orderId: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          }),
        ).array(),
        total: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
  getSapiV1DciProductList: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/dci/product/list',
      tags: ['Dual Investment'],
      summary: 'Get Dual Investment product list(USER_DATA)',
      description: 'Get Dual Investment product list\n\nWeight(IP): 1',
      successDescription: 'Dual Investment product list',
    })
    .input(
      type({
        optionType: type("'CALL' | 'PUT'"),
        exercisedCoin: type('string'),
        investCoin: type('string'),
        'pageSize?': type('string'),
        'pageIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        total: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        list: type(
          type({
            id: 'string',
            investCoin: 'string',
            exercisedCoin: 'string',
            strikePrice: 'string',
            duration: 'number.integer >= -2147483648 & number.integer <= 2147483647',
            settleDate: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            purchaseDecimal: 'number.integer >= -2147483648 & number.integer <= 2147483647',
            purchaseEndTime: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            canPurchase: 'boolean',
            apr: 'string',
            orderId: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            minAmount: 'string',
            maxAmount: 'string',
            createTimestamp: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            optionType: 'string',
            isAutoCompoundEnable: 'boolean',
            autoCompoundPlanList: 'string[]',
          }),
        ).array(),
      }),
    ),
  postSapiV1DciProductSubscribe: oc
    .route({
      method: 'POST',
      path: '/sapi/v1/dci/product/subscribe',
      tags: ['Dual Investment'],
      summary: 'Subscribe Dual Investment products(USER_DATA)',
      description:
        'Subscribe Dual Investment products\n\n- `Products are not available.` means that the APR changes to lower value, or the orders are not available.\n- `Failed` is a system or network errors.\n\nWeight(IP): 1',
      successDescription: 'Dual Investment product subscription response',
    })
    .input(
      type({
        id: type('string'),
        orderId: type('string'),
        depositAmount: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        autoCompoundPlan: type("'NONE' | 'STANDARD' | 'ADVANCE'"),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        positionId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        investCoin: 'string',
        exercisedCoin: 'string',
        subscriptionAmount: 'string',
        duration: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        autoCompoundPlan: type('string').describe(
          "STANDARD, ADVANCED, this field won't display when autocompound is set to None",
        ),
        strikePrice: 'string',
        settleDate: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        purchaseStatus: 'string',
        apr: 'string',
        orderId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        purchaseTime: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'optionType"?': 'string',
        optionType: 'unknown',
      }),
    ),
  getSapiV1DciProductPositions: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/dci/product/positions',
      tags: ['Dual Investment'],
      summary: 'Get Dual Investment positions(USER_DATA)',
      description: 'Get Dual Investment positions (batch)\n\nWeight(IP): 1',
      successDescription: 'Dual Investment product list',
    })
    .input(
      type({
        'status?': type(
          "'PENDING' | 'PURCHASE_SUCCESS' | 'SETTLED' | 'PURCHASE_FAIL' | 'REFUNDING' | 'REFUND_SUCCESS' | 'SETTLING'",
        ),
        'pageSize?': type('string'),
        'pageIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        total: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        list: type(
          type({
            id: 'string',
            investCoin: 'string',
            exercisedCoin: 'string',
            subscriptionAmount: 'string',
            strikePrice: 'string',
            duration: 'number.integer >= -2147483648 & number.integer <= 2147483647',
            settleDate: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            purchaseStatus: 'string',
            apr: 'string',
            orderId: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            purchaseEndTime: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            optionType: 'string',
            autoCompoundPlan: 'string',
          }),
        ).array(),
      }),
    ),
  getSapiV1DciProductAccounts: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/dci/product/accounts',
      tags: ['Dual Investment'],
      summary: 'Check Dual Investment accounts(USER_DATA)',
      description: 'Check Dual Investment accounts\n\nWeight(IP): 1',
      successDescription: 'Dual Investment accounts',
    })
    .input(
      type({
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        totalAmountInBTC: type('string').describe('Total BTC amounts in Dual Investment'),
        totalAmountInUSDT: type('string').describe(
          'Total USDT equivalents in BTC in Dual Investment',
        ),
      }),
    ),
  postSapiV1DciProductAutoCompoundEditStatus: oc
    .route({
      method: 'POST',
      path: '/sapi/v1/dci/product/auto_compound/edit-status',
      tags: ['Dual Investment'],
      summary: 'Change Auto-Compound status(USER_DATA)',
      description:
        'Change Auto-Compound status\n\n- 15:31 ~ 16:00 UTC+8 This function is disabled\n\nWeight(IP): 1\n\nRate Limit: Maximum 1 time/s per account',
      successDescription: 'Change Auto-Compound status response',
    })
    .input(
      type({
        positionId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        autoCompoundPlan: type("'NONE' | 'STANDARD' | 'ADVANCE'"),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: type('string'),
      }),
    )
    .output(
      type({
        positionId: 'string',
        autoCompoundPlan: type('string').describe('NONE, STANDARD, ADVANCED'),
      }),
    ),
}
