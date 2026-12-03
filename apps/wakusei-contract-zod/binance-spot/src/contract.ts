import { oc } from '@orpc/contract'
import * as z from 'zod'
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
    .output(z.object({})),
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
      z.object({
        serverTime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1499827319559] }),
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
      z.object({
        symbol: z
          .string()
          .meta({ examples: ['BNBUSDT'] })
          .exactOptional(),
        symbols: z
          .string()
          .meta({ examples: ['["BTCUSDT","BNBBTC"]'] })
          .exactOptional(),
        permissions: z
          .string()
          .meta({ examples: ["'SPOT' or ['MARGIN','LEVERAGED']"] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        timezone: z.string().meta({ examples: ['UTC'] }),
        serverTime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1592882214236] }),
        rateLimits: z.array(
          z.object({
            rateLimitType: z.string().meta({ examples: ['REQUEST_WEIGHT'] }),
            interval: z.string().meta({ examples: ['MINUTE'] }),
            intervalNum: z.int32().meta({ examples: [1] }),
            limit: z.int32().meta({ examples: [1200] }),
          }),
        ),
        exchangeFilters: z.array(z.object({})),
        symbols: z.array(
          z.object({
            symbol: z.string().meta({ examples: ['ETHBTC'] }),
            status: z.string().meta({ examples: ['TRADING'] }),
            baseAsset: z.string().meta({ examples: ['ETH'] }),
            baseAssetPrecision: z.int32().meta({ examples: [8] }),
            quoteAsset: z.string().meta({ examples: ['BTC'] }),
            quoteAssetPrecision: z.int32().meta({ examples: [8] }),
            baseCommissionPrecision: z.int32().meta({ examples: [8] }),
            quoteCommissionPrecision: z.int32().meta({ examples: [8] }),
            orderTypes: z.array(z.string().meta({ examples: ['LIMIT'] })),
            icebergAllowed: z.boolean().meta({ examples: [true] }),
            ocoAllowed: z.boolean().meta({ examples: [true] }),
            otoAllowed: z.boolean().meta({ examples: [false] }),
            quoteOrderQtyMarketAllowed: z.boolean().meta({ examples: [true] }),
            allowTrailingStop: z.boolean().meta({ examples: [false] }),
            cancelReplaceAllowed: z.boolean().meta({ examples: [true] }),
            isSpotTradingAllowed: z.boolean().meta({ examples: [true] }),
            isMarginTradingAllowed: z.boolean().meta({ examples: [true] }),
            filters: z.array(
              z.object({
                filterType: z.string().meta({ examples: ['PRICE_FILTER'] }),
                minPrice: z.string().meta({ examples: ['0.00000100'] }),
                maxPrice: z.string().meta({ examples: ['100000.00000000'] }),
                tickSize: z.string().meta({ examples: ['0.00000100'] }),
              }),
            ),
            permissions: z.array(z.string().meta({ examples: ['SPOT'] })),
            permissionSets: z.array(z.array(z.string().meta({ examples: [['SPOT', 'MARGIN']] }))),
            defaultSelfTradePreventionMode: z.string().meta({ examples: ['NONE'] }),
            allowedSelfTradePreventionModes: z.array(z.string().meta({ examples: ['NONE'] })),
          }),
        ),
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
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().max(5000),
          )
          .default(100)
          .meta({ examples: [100] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        lastUpdateId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        bids: z.array(z.array(z.string())),
        asks: z.array(z.array(z.string())),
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
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [5] })
          .exactOptional(),
      }),
    )
    .output(z.array(TradeSchema)),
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
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [5] })
          .exactOptional(),
        fromId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      }),
    )
    .output(z.array(TradeSchema)),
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
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        fromId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [5] })
          .exactOptional(),
      }),
    )
    .output(z.array(AggTradeSchema)),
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
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        interval: z
          .enum([
            '1s',
            '1m',
            '3m',
            '5m',
            '15m',
            '30m',
            '1h',
            '2h',
            '4h',
            '6h',
            '8h',
            '12h',
            '1d',
            '3d',
            '1w',
            '1M',
          ])
          .meta({ examples: ['"1m"'] }),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        timeZone: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [5] })
          .exactOptional(),
      }),
    )
    .output(
      z.array(
        z
          .array(
            z.xor([
              z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64()),
              z.string(),
            ]),
          )
          .meta({
            examples: [
              [
                1499040000000,
                '0.01634790',
                '0.80000000',
                '0.01575800',
                '0.01577100',
                '148976.11427815',
                1499644799999,
                '2434.19055334',
                308,
                '1756.87402397',
                '28.46694368',
                '17928899.62484339',
              ],
            ],
          }),
      ),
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
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        interval: z
          .enum([
            '1s',
            '1m',
            '3m',
            '5m',
            '15m',
            '30m',
            '1h',
            '2h',
            '4h',
            '6h',
            '8h',
            '12h',
            '1d',
            '3d',
            '1w',
            '1M',
          ])
          .meta({ examples: ['"1m"'] }),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        timeZone: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [5] })
          .exactOptional(),
      }),
    )
    .output(
      z.array(
        z
          .array(
            z.xor([
              z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64()),
              z.string(),
            ]),
          )
          .meta({
            examples: [
              [
                1499040000000,
                '0.01634790',
                '0.80000000',
                '0.01575800',
                '0.01577100',
                '148976.11427815',
                1499644799999,
                '2434.19055334',
                308,
                '1756.87402397',
                '28.46694368',
                '0',
              ],
            ],
          }),
      ),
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
    .input(z.object({ symbol: z.string().meta({ examples: ['BNBUSDT'] }) }))
    .output(
      z.object({
        mins: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Average price interval (in minutes)', examples: [5] }),
        price: z.string().meta({ description: 'Average price', examples: ['9.35751834'] }),
        closeTime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Last trade time', examples: [1694061154503] }),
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
      z.object({
        symbol: z
          .string()
          .meta({ examples: ['BNBUSDT'] })
          .exactOptional(),
        symbols: z
          .string()
          .meta({ examples: ['["BTCUSDT","BNBBTC"]'] })
          .exactOptional(),
        type: z
          .enum(['FULL', 'MINI'])
          .meta({ examples: ['FULL'] })
          .exactOptional(),
      }),
    )
    .output(z.xor([TickerSchema, TickerListSchema])),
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
      z.object({
        symbol: z
          .string()
          .meta({ examples: ['BNBUSDT'] })
          .exactOptional(),
        symbols: z
          .string()
          .meta({ examples: ['["BTCUSDT","BNBBTC"]'] })
          .exactOptional(),
        timeZone: z.string().exactOptional(),
        type: z
          .enum(['FULL', 'MINI'])
          .meta({ examples: ['FULL'] })
          .exactOptional(),
      }),
    )
    .output(z.xor([DayTickerSchema, DayTickerListSchema])),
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
    .input(
      z.object({
        symbol: z
          .string()
          .meta({ examples: ['BNBUSDT'] })
          .exactOptional(),
        symbols: z
          .string()
          .meta({ examples: ['["BTCUSDT","BNBBTC"]'] })
          .exactOptional(),
      }),
    )
    .output(z.xor([PriceTickerSchema, PriceTickerListSchema])),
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
    .input(
      z.object({
        symbol: z
          .string()
          .meta({ examples: ['BNBUSDT'] })
          .exactOptional(),
        symbols: z
          .string()
          .meta({ examples: ['["BTCUSDT","BNBBTC"]'] })
          .exactOptional(),
      }),
    )
    .output(z.xor([BookTickerSchema, BookTickerListSchema])),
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
      z.object({
        symbol: z
          .string()
          .meta({ examples: ['BNBUSDT'] })
          .exactOptional(),
        symbols: z
          .string()
          .meta({ examples: ['["BTCUSDT","BNBBTC"]'] })
          .exactOptional(),
        windowSize: z.string().exactOptional(),
        type: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        symbol: z.string().meta({ examples: ['BNBBTC'] }),
        priceChange: z.string().meta({ examples: ['-8.00000000'] }),
        priceChangePercent: z.string().meta({ examples: ['-88.889'] }),
        weightedAvgPrice: z.string().meta({ examples: ['2.60427807'] }),
        openPrice: z.string().meta({ examples: ['9.00000000'] }),
        highPrice: z.string().meta({ examples: ['9.00000000'] }),
        lowPrice: z.string().meta({ examples: ['1.00000000'] }),
        lastPrice: z.string().meta({ examples: ['1.00000000'] }),
        volume: z.string().meta({ examples: ['187.00000000'] }),
        quoteVolume: z.string().meta({ examples: ['487.00000000'] }),
        openTime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1641859200000] }),
        closeTime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1642031999999] }),
        firstId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [0] }),
        lastId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [60] }),
        count: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [61] }),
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
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        side: z.enum(['SELL', 'BUY']).meta({ examples: ['SELL'] }),
        type: z
          .enum([
            'LIMIT',
            'MARKET',
            'STOP_LOSS',
            'STOP_LOSS_LIMIT',
            'TAKE_PROFIT',
            'TAKE_PROFIT_LIMIT',
            'LIMIT_MAKER',
          ])
          .meta({ examples: ['LIMIT'] }),
        timeInForce: z
          .enum(['GTC', 'IOC', 'FOK'])
          .meta({ examples: ['GTC'] })
          .exactOptional(),
        quantity: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        quoteOrderQty: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        price: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [219] })
          .exactOptional(),
        newClientOrderId: z.string().exactOptional(),
        strategyId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        strategyType: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        stopPrice: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [221.01] })
          .exactOptional(),
        trailingDelta: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        icebergQty: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        newOrderRespType: z.enum(['ACK', 'RESULT', 'FULL']).exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        computeCommissionRates: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(z.object({})),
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
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        orderId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        origClientOrderId: z.string().exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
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
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        side: z.enum(['SELL', 'BUY']).meta({ examples: ['SELL'] }),
        type: z
          .enum([
            'LIMIT',
            'MARKET',
            'STOP_LOSS',
            'STOP_LOSS_LIMIT',
            'TAKE_PROFIT',
            'TAKE_PROFIT_LIMIT',
            'LIMIT_MAKER',
          ])
          .meta({ examples: ['LIMIT'] }),
        timeInForce: z
          .enum(['GTC', 'IOC', 'FOK'])
          .meta({ examples: ['GTC'] })
          .exactOptional(),
        quantity: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        quoteOrderQty: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        price: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [219] })
          .exactOptional(),
        newClientOrderId: z.string().exactOptional(),
        strategyId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        strategyType: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        stopPrice: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [221.01] })
          .exactOptional(),
        trailingDelta: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        icebergQty: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        newOrderRespType: z.enum(['ACK', 'RESULT', 'FULL']).exactOptional(),
        selfTradePreventionMode: z
          .enum(['EXPIRE_TAKER', 'EXPIRE_MAKER', 'EXPIRE_BOTH', 'NONE'])
          .meta({ examples: ['EXPIRE_TAKER'] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(z.xor([OrderResponseAckSchema, OrderResponseResultSchema, OrderResponseFullSchema])),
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
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        orderId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        origClientOrderId: z.string().exactOptional(),
        newClientOrderId: z.string().exactOptional(),
        cancelRestrictions: z
          .enum(['ONLY_NEW', 'ONLY_PARTIALLY_FILLED'])
          .meta({ examples: ['ONLY_NEW'] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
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
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        side: z.enum(['SELL', 'BUY']).meta({ examples: ['SELL'] }),
        type: z
          .enum([
            'LIMIT',
            'MARKET',
            'STOP_LOSS',
            'STOP_LOSS_LIMIT',
            'TAKE_PROFIT',
            'TAKE_PROFIT_LIMIT',
            'LIMIT_MAKER',
          ])
          .meta({ examples: ['LIMIT'] }),
        cancelReplaceMode: z.string().meta({ examples: ['STOP_ON_FAILURE'] }),
        cancelRestrictions: z
          .enum(['ONLY_NEW', 'ONLY_PARTIALLY_FILLED'])
          .meta({ examples: ['ONLY_NEW'] })
          .exactOptional(),
        timeInForce: z
          .enum(['GTC', 'IOC', 'FOK'])
          .meta({ examples: ['GTC'] })
          .exactOptional(),
        quantity: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        quoteOrderQty: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        price: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [219] })
          .exactOptional(),
        cancelNewClientOrderId: z.string().exactOptional(),
        cancelOrigClientOrderId: z.string().exactOptional(),
        cancelOrderId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [12] })
          .exactOptional(),
        newClientOrderId: z.string().exactOptional(),
        strategyId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        strategyType: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        stopPrice: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [221.01] })
          .exactOptional(),
        trailingDelta: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        icebergQty: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        newOrderRespType: z.enum(['ACK', 'RESULT', 'FULL']).exactOptional(),
        selfTradePreventionMode: z
          .enum(['EXPIRE_TAKER', 'EXPIRE_MAKER', 'EXPIRE_BOTH', 'NONE'])
          .meta({ examples: ['EXPIRE_TAKER'] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        cancelResult: z.string().meta({ examples: ['SUCCESS'] }),
        newOrderResult: z.string().meta({ examples: ['SUCCESS'] }),
        cancelResponse: z.object({
          symbol: z.string().meta({ examples: ['BTCUSDT'] }),
          origClientOrderId: z.string().meta({ examples: ['DnLo3vTAQcjha43lAZhZ0y'] }),
          orderId: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ examples: [9] }),
          orderListId: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ examples: [-1] }),
          clientOrderId: z.string().meta({ examples: ['osxN3JXAtJvKvCqGeMWMVR'] }),
          price: z.string().meta({ examples: ['0.01000000'] }),
          origQty: z.string().meta({ examples: ['0.000100'] }),
          executedQty: z.string().meta({ examples: ['0.00000000'] }),
          cummulativeQuoteQty: z.string().meta({ examples: ['0.00000000'] }),
          status: z.string().meta({ examples: ['CANCELED'] }),
          timeInForce: z.string().meta({ examples: ['GTC'] }),
          type: z.string().meta({ examples: ['LIMIT'] }),
          side: z.string().meta({ examples: ['SELL'] }),
          selfTradePreventionMode: z.string().meta({ examples: ['NONE'] }),
          transactTime: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ examples: [1507725176595] })
            .exactOptional(),
        }),
        newOrderResponse: z.object({
          symbol: z.string().meta({ examples: ['BTCUSDT'] }),
          orderId: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ examples: [10] }),
          orderListId: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ examples: [-1] }),
          clientOrderId: z.string().meta({ examples: ['wOceeeOzNORyLiQfw7jd8S'] }),
          transactTime: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ examples: [1652928801803] }),
          price: z.string().meta({ examples: ['0.02000000'] }),
          origQty: z.string().meta({ examples: ['0.040000'] }),
          executedQty: z.string().meta({ examples: ['0.00000000'] }),
          cummulativeQuoteQty: z.string().meta({ examples: ['0.00000000'] }),
          status: z.string().meta({ examples: ['NEW'] }),
          timeInForce: z.string().meta({ examples: ['GTC'] }),
          type: z.string().meta({ examples: ['LIMIT'] }),
          side: z.string().meta({ examples: ['BUY'] }),
          workingTime: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ examples: [1669277163808] }),
          fills: z.array(z.string()).max(0),
          selfTradePreventionMode: z.string().meta({ examples: ['NONE'] }),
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
      z.object({
        symbol: z
          .string()
          .meta({ examples: ['BNBUSDT'] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(z.array(OrderDetailsSchema)),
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
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(z.array(z.union([OrderSchema, OcoOrderSchema]))),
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
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        orderId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [5] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(z.array(OrderDetailsSchema)),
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
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        listClientOrderId: z.string().exactOptional(),
        side: z.enum(['SELL', 'BUY']).meta({ examples: ['SELL'] }),
        quantity: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [1] }),
        aboveType: z.string(),
        aboveClientOrderId: z.string().exactOptional(),
        aboveIcebergQty: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        abovePrice: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        aboveStopPrice: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        aboveTrailingDelta: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        aboveTimeInForce: z
          .enum(['GTC', 'IOC', 'FOK'])
          .meta({ examples: ['GTC'] })
          .exactOptional(),
        aboveStrategyId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        aboveStrategyType: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        belowType: z.string(),
        belowClientOrderId: z.string().exactOptional(),
        belowIcebergQty: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        belowPrice: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        belowStopPrice: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        belowTrailingDelta: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        belowTimeInForce: z
          .enum(['GTC', 'IOC', 'FOK'])
          .meta({ examples: ['GTC'] })
          .exactOptional(),
        belowStrategyId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        belowStrategyType: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        newOrderRespType: z.enum(['ACK', 'RESULT', 'FULL']).exactOptional(),
        selfTradePreventionMode: z
          .enum(['EXPIRE_TAKER', 'EXPIRE_MAKER', 'EXPIRE_BOTH', 'NONE'])
          .meta({ examples: ['EXPIRE_TAKER'] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        orderListId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1] }),
        contingencyType: z.string().meta({ examples: ['OCO'] }),
        listStatusType: z.string().meta({ examples: ['EXEC_STARTED'] }),
        listOrderStatus: z.string().meta({ examples: ['EXECUTING'] }),
        listClientOrderId: z.string().meta({ examples: ['lH1YDkuQKWiXVXHPSKYEIp'] }),
        transactionTime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1710485608839] }),
        symbol: z.string().meta({ examples: ['LTCBTC'] }),
        orders: z.array(
          z
            .object({
              symbol: z.string(),
              orderId: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64()),
              clientOrderId: z.string(),
            })
            .meta({
              examples: [
                [
                  { symbol: 'LTCBTC', orderId: 10, clientOrderId: '44nZvqpemY7sVYgPYbvPih' },
                  { symbol: 'LTCBTC', orderId: 11, clientOrderId: 'NuMp0nVYnciDiFmVqfpBqK' },
                ],
              ],
            }),
        ),
        orderReports: z
          .array(
            z.object({
              symbol: z.string(),
              orderId: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64()),
              orderListId: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64()),
              clientOrderId: z.string(),
              transactTime: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64()),
              price: z.string(),
              origQty: z.string(),
              executedQty: z.string(),
              cummulativeQuoteQty: z.string(),
              status: z.string(),
              timeInForce: z.string(),
              type: z.string(),
              side: z.string(),
              stopPrice: z.string(),
              workingTime: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64()),
              selfTradePreventionMode: z.string(),
            }),
          )
          .meta({
            examples: [
              [
                {
                  symbol: 'LTCBTC',
                  orderId: 10,
                  orderListId: 1,
                  clientOrderId: '44nZvqpemY7sVYgPYbvPih',
                  transactTime: 1710485608839,
                  price: '1.000000',
                  origQty: '5.00000000',
                  executedQty: '0.000000',
                  cummulativeQuoteQty: '0.000000',
                  status: 'NEW',
                  timeInForce: 'GTC',
                  type: 'STOP_LOSS_LIMIT',
                  side: 'SELL',
                  stopPrice: '1.00000000',
                  workingTime: -1,
                  icebergQty: '1.00000000',
                  selfTradePreventionMode: 'NONE',
                },
                {
                  symbol: 'LTCBTC',
                  orderId: 11,
                  orderListId: 1,
                  clientOrderId: 'NuMp0nVYnciDiFmVqfpBqK',
                  transactTime: 1710485608839,
                  price: '3.00000000',
                  origQty: '5.00000000',
                  executedQty: '0.000000',
                  cummulativeQuoteQty: '0.000000',
                  status: 'NEW',
                  timeInForce: 'GTC',
                  type: 'LIMIT_MAKER',
                  side: 'SELL',
                  workingTime: 1710485608839,
                  selfTradePreventionMode: 'NONE',
                },
              ],
            ],
          }),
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
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        listClientOrderId: z.string().exactOptional(),
        newOrderRespType: z.enum(['ACK', 'RESULT', 'FULL']).exactOptional(),
        selfTradePreventionMode: z
          .enum(['EXPIRE_TAKER', 'EXPIRE_MAKER', 'EXPIRE_BOTH', 'NONE'])
          .meta({ examples: ['EXPIRE_TAKER'] })
          .exactOptional(),
        workingType: z.enum(['LIMIT', 'LIMIT_MAKER']),
        workingSide: z.enum(['BUY', 'SELL']),
        workingClientOrderId: z.string().exactOptional(),
        workingPrice: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        workingQuantity: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        workingIcebergQty: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        workingTimeInForce: z.enum(['GTC', 'IOC', 'FOK']).exactOptional(),
        workingStrategyId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        workingStrategyType: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        pendingType: z.enum([
          'LIMIT',
          'MARKET',
          'STOP_LOSS',
          'STOP_LOSS_LIMIT',
          'TAKE_PROFIT',
          'TAKE_PROFIT_LIMIT',
          'LIMIT_MAKER',
        ]),
        pendingSide: z.enum(['BUY', 'SELL']),
        pendingClientOrderId: z.string().exactOptional(),
        pendingPrice: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        pendingStopPrice: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        pendingTrailingDelta: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        pendingQuantity: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        pendingIcebergQty: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        pendingTimeInForce: z.enum(['GTC', 'IOC', 'FOK']).exactOptional(),
        pendingStrategyId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        pendingStrategyType: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        orderListId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [0] }),
        contingencyType: z.string().meta({ examples: ['OTO'] }),
        listStatusType: z.string().meta({ examples: ['EXEC_STARTED'] }),
        listOrderStatus: z.string().meta({ examples: ['EXECUTING'] }),
        listClientOrderId: z.string().meta({ examples: ['yl2ERtcar1o25zcWtqVBTC'] }),
        transactionTime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1712289389158] }),
        symbol: z.string().meta({ examples: ['LTCBTC'] }),
        orders: z.array(
          z
            .object({
              symbol: z.string(),
              orderId: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64()),
              clientOrderId: z.string(),
            })
            .meta({
              examples: [
                [
                  { symbol: 'LTCBTC', orderId: 4, clientOrderId: 'Bq17mn9fP6vyCn75Jw1xya' },
                  { symbol: 'LTCBTC', orderId: 5, clientOrderId: 'arLFo0zGJVDE69cvGBaU0d' },
                ],
              ],
            }),
        ),
        orderReports: z.array(
          z
            .object({
              symbol: z.string(),
              orderId: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64()),
              orderListId: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64()),
              clientOrderId: z.string(),
              transactTime: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64()),
              price: z.string(),
              origQty: z.string(),
              executedQty: z.string(),
              cummulativeQuoteQty: z.string(),
              status: z.string(),
              timeInForce: z.string(),
              type: z.string(),
              side: z.string(),
              workingTime: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64()),
              selfTradePreventionMode: z.string(),
            })
            .meta({
              examples: [
                [
                  {
                    symbol: 'LTCBTC',
                    orderId: 4,
                    orderListId: 0,
                    clientOrderId: 'Bq17mn9fP6vyCn75Jw1xya',
                    transactTime: 1712289389158,
                    price: '1.000000',
                    origQty: '1.00000000',
                    executedQty: '0.00000000',
                    cummulativeQuoteQty: '0.00000000',
                    status: 'NEW',
                    timeInForce: 'GTC',
                    type: 'LIMIT',
                    side: 'SELL',
                    workingTime: 1712289389158,
                    selfTradePreventionMode: 'NONE',
                  },
                  {
                    symbol: 'LTCBTC',
                    orderId: 5,
                    orderListId: 0,
                    clientOrderId: 'arLFo0zGJVDE69cvGBaU0d',
                    transactTime: 1712289389158,
                    price: '0.00000000',
                    origQty: '5.00000000',
                    executedQty: '0.00000000',
                    cummulativeQuoteQty: '0.00000000',
                    status: 'PENDING_NEW',
                    timeInForce: 'GTC',
                    type: 'MARKET',
                    side: 'BUY',
                    workingTime: -1,
                    selfTradePreventionMode: 'NONE',
                  },
                ],
              ],
            }),
        ),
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
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        listClientOrderId: z.string().exactOptional(),
        newOrderRespType: z.enum(['ACK', 'RESULT', 'FULL']).exactOptional(),
        selfTradePreventionMode: z
          .enum(['EXPIRE_TAKER', 'EXPIRE_MAKER', 'EXPIRE_BOTH', 'NONE'])
          .meta({ examples: ['EXPIRE_TAKER'] })
          .exactOptional(),
        workingType: z.enum(['LIMIT', 'LIMIT_MAKER']),
        workingSide: z.enum(['BUY', 'SELL']),
        workingClientOrderId: z.string().exactOptional(),
        workingPrice: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        workingQuantity: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        workingIcebergQty: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        workingTimeInForce: z.enum(['GTC', 'IOC', 'FOK']).exactOptional(),
        workingStrategyId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        workingStrategyType: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        pendingSide: z.enum(['BUY', 'SELL']),
        pendingQuantity: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        pendingAboveType: z.enum(['LIMIT_MAKER', 'STOP_LOSS', 'STOP_LOSS_LIMIT']),
        pendingAboveClientOrderId: z.string().exactOptional(),
        pendingAbovePrice: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        pendingAboveStopPrice: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        pendingAboveTrailingDelta: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        pendingAboveIcebergQty: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        pendingAboveTimeInForce: z.enum(['GTC', 'IOC', 'FOK']).exactOptional(),
        pendingAboveStrategyId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        pendingAboveStrategyType: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        pendingBelowType: z.enum(['LIMIT_MAKER', 'STOP_LOSS', 'STOP_LOSS_LIMIT']).exactOptional(),
        pendingBelowClientOrderId: z.string().exactOptional(),
        pendingBelowPrice: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        pendingBelowStopPrice: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        pendingBelowTrailingDelta: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        pendingBelowIcebergQty: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        pendingBelowTimeInForce: z.enum(['GTC', 'IOC', 'FOK']).exactOptional(),
        pendingBelowStrategyId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        pendingBelowStrategyType: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        orderListId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1] }),
        contingencyType: z.string().meta({ examples: ['OTOCO'] }),
        listStatusType: z.string().meta({ examples: ['EXEC_STARTED'] }),
        listOrderStatus: z.string().meta({ examples: ['EXECUTING'] }),
        listClientOrderId: z.string().meta({ examples: ['RumwQpBaDctlUu5jyG5rs0'] }),
        transactionTime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1712291372842] }),
        symbol: z.string().meta({ examples: ['LTCBTC'] }),
        orders: z.array(
          z
            .object({
              symbol: z.string(),
              orderId: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64()),
              clientOrderId: z.string(),
            })
            .meta({
              examples: [
                [
                  { symbol: 'LTCBTC', orderId: 6, clientOrderId: 'fM9Y4m23IFJVCQmIrlUmMK' },
                  { symbol: 'LTCBTC', orderId: 7, clientOrderId: '6pcQbFIzTXGZQ1e2MkGDq4' },
                  { symbol: 'LTCBTC', orderId: 8, clientOrderId: 'r4JMv9cwAYYUwwBZfbussx' },
                ],
              ],
            }),
        ),
        orderReports: z.array(
          z
            .object({
              symbol: z.string(),
              orderId: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64()),
              orderListId: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64()),
              clientOrderId: z.string(),
              transactTime: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64()),
              price: z.string(),
              origQty: z.string(),
              executedQty: z.string(),
              cummulativeQuoteQty: z.string(),
              status: z.string(),
              timeInForce: z.string(),
              type: z.string(),
              side: z.string(),
              workingTime: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64()),
              selfTradePreventionMode: z.string(),
            })
            .meta({
              examples: [
                [
                  {
                    symbol: 'LTCBTC',
                    orderId: 6,
                    orderListId: 1,
                    clientOrderId: 'fM9Y4m23IFJVCQmIrlUmMK',
                    transactTime: 1712291372842,
                    price: '1.000000',
                    origQty: '1.00000000',
                    executedQty: '0.00000000',
                    cummulativeQuoteQty: '0.00000000',
                    status: 'NEW',
                    timeInForce: 'GTC',
                    type: 'LIMIT',
                    side: 'SELL',
                    workingTime: 1712291372842,
                    selfTradePreventionMode: 'NONE',
                  },
                  {
                    symbol: 'LTCBTC',
                    orderId: 7,
                    orderListId: 1,
                    clientOrderId: '6pcQbFIzTXGZQ1e2MkGDq4',
                    transactTime: 1712291372842,
                    price: '1.00000000',
                    origQty: '5.00000000',
                    executedQty: '0.00000000',
                    cummulativeQuoteQty: '0.00000000',
                    status: 'PENDING_NEW',
                    timeInForce: 'IOC',
                    type: 'STOP_LOSS_LIMIT',
                    side: 'BUY',
                    stopPrice: '6.00000000',
                    workingTime: -1,
                    selfTradePreventionMode: 'NONE',
                  },
                  {
                    symbol: 'LTCBTC',
                    orderId: 8,
                    orderListId: 1,
                    clientOrderId: 'r4JMv9cwAYYUwwBZfbussx',
                    transactTime: 1712291372842,
                    price: '3.00000000',
                    origQty: '5.00000000',
                    executedQty: '0.00000000',
                    cummulativeQuoteQty: '0.00000000',
                    status: 'PENDING_NEW',
                    timeInForce: 'GTC',
                    type: 'LIMIT_MAKER',
                    side: 'BUY',
                    workingTime: -1,
                    selfTradePreventionMode: 'NONE',
                  },
                ],
              ],
            }),
        ),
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
      z.object({
        orderListId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        origClientOrderId: z.string().exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        orderListId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [27] }),
        contingencyType: z.string().meta({ examples: ['OCO'] }),
        listStatusType: z.string().meta({ examples: ['EXEC_STARTED'] }),
        listOrderStatus: z.string().meta({ examples: ['EXECUTING'] }),
        listClientOrderId: z.string().meta({ examples: ['h2USkA5YQpaXHPIrkd96xE'] }),
        transactionTime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1565245656253] }),
        symbol: z.string().meta({ examples: ['LTCBTC'] }),
        orders: z.array(
          z
            .object({
              symbol: z.string(),
              orderId: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64()),
              clientOrderId: z.string(),
            })
            .meta({
              examples: [
                [
                  { symbol: 'LTCBTC', orderId: 4, clientOrderId: 'qD1gy3kc3Gx0rihm9Y3xwS' },
                  { symbol: 'LTCBTC', orderId: 5, clientOrderId: 'ARzZ9I00CPM8i3NhmU9Ega' },
                ],
              ],
            }),
        ),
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
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        orderListId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        listClientOrderId: z.string().exactOptional(),
        newClientOrderId: z.string().exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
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
      z.object({
        fromId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [5] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.array(
        z.object({
          orderListId: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ examples: [29] }),
          contingencyType: z.string().meta({ examples: ['OCO'] }),
          listStatusType: z.string().meta({ examples: ['EXEC_STARTED'] }),
          listOrderStatus: z.string().meta({ examples: ['EXECUTING'] }),
          listClientOrderId: z.string().meta({ examples: ['amEEAXryFzFwYF1FeRpUoZ'] }),
          transactionTime: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ examples: [1565245913483] }),
          symbol: z.string().meta({ examples: ['LTCBTC'] }),
          isIsolated: z.boolean(),
          orders: z.array(
            z
              .object({
                symbol: z.string(),
                orderId: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64()),
                clientOrderId: z.string(),
              })
              .meta({
                examples: [
                  [
                    { symbol: 'LTCBTC', orderId: 4, clientOrderId: 'oD7aesZqjEGlZrbtRpy5zB' },
                    { symbol: 'LTCBTC', orderId: 5, clientOrderId: 'Jr1h6xirOxgeJOUuYQS7V3' },
                  ],
                ],
              }),
          ),
        }),
      ),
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
      z.object({
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.array(
        z.object({
          orderListId: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ examples: [31] }),
          contingencyType: z.string().meta({ examples: ['OCO'] }),
          listStatusType: z.string().meta({ examples: ['EXEC_STARTED'] }),
          listOrderStatus: z.string().meta({ examples: ['EXECUTING'] }),
          listClientOrderId: z.string().meta({ examples: ['wuB13fmulKj3YjdqWEcsnp'] }),
          transactionTime: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ examples: [1565246080644] }),
          symbol: z.string().meta({ examples: ['LTCBTC'] }),
          orders: z.array(
            z
              .object({
                symbol: z.string(),
                orderId: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64()),
                clientOrderId: z.string(),
              })
              .meta({
                examples: [
                  [
                    { symbol: 'LTCBTC', orderId: 4, clientOrderId: 'r3EH2N76dHfLoSZWIUw1bT' },
                    { symbol: 'LTCBTC', orderId: 5, clientOrderId: 'Cv1SnyPD3qhqpbjpYEHbd2' },
                  ],
                ],
              }),
          ),
        }),
      ),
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
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        side: z.enum(['SELL', 'BUY']).meta({ examples: ['SELL'] }),
        type: z
          .enum([
            'LIMIT',
            'MARKET',
            'STOP_LOSS',
            'STOP_LOSS_LIMIT',
            'TAKE_PROFIT',
            'TAKE_PROFIT_LIMIT',
            'LIMIT_MAKER',
          ])
          .meta({ examples: ['LIMIT'] }),
        timeInForce: z
          .enum(['GTC', 'IOC', 'FOK'])
          .meta({ examples: ['GTC'] })
          .exactOptional(),
        quantity: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [1] }),
        price: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        newClientOrderId: z.string().exactOptional(),
        strategyId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        strategyType: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        icebergQty: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        newOrderRespType: z.enum(['ACK', 'RESULT', 'FULL']).exactOptional(),
        selfTradePreventionMode: z
          .enum(['EXPIRE_TAKER', 'EXPIRE_MAKER', 'EXPIRE_BOTH', 'NONE'])
          .meta({ examples: ['EXPIRE_TAKER'] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        symbol: z.string().meta({ examples: ['BTCUSDT'] }),
        orderId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [2] }),
        orderListId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [-1] }),
        clientOrderId: z.string().meta({ examples: ['sBI1KM6nNtOfj5tccZSKly'] }),
        transactTime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1689149087774] }),
        price: z.string().meta({ examples: ['31000.00000000'] }),
        origQty: z.string().meta({ examples: ['0.50000000'] }),
        executedQty: z.string().meta({ examples: ['0.50000000'] }),
        cummulativeQuoteQty: z.string().meta({ examples: ['14000.00000000'] }),
        status: z.string().meta({ examples: ['FILLED'] }),
        timeInForce: z.string().meta({ examples: ['GTC'] }),
        type: z.string().meta({ examples: ['LIMIT'] }),
        side: z.string().meta({ examples: ['BUY'] }),
        workingTime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1689149087774] }),
        fills: z.array(
          z.object({
            matchType: z.string().meta({ examples: ['ONE_PARTY_TRADE_REPORT'] }),
            price: z.string().meta({ examples: ['28000.00000000'] }),
            qty: z.string().meta({ examples: ['0.50000000'] }),
            commission: z.string().meta({ examples: ['0.00000000'] }),
            commissionAsset: z.string().meta({ examples: ['BTC'] }),
            tradeId: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [-1] }),
            allocId: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [0] }),
          }),
        ),
        workingFloor: z.string().meta({ examples: ['SOR'] }),
        selfTradePreventionMode: z.string().meta({ examples: ['NONE'] }),
        usedSor: z.boolean().meta({ examples: [true] }),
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
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        side: z.enum(['SELL', 'BUY']).meta({ examples: ['SELL'] }),
        type: z
          .enum([
            'LIMIT',
            'MARKET',
            'STOP_LOSS',
            'STOP_LOSS_LIMIT',
            'TAKE_PROFIT',
            'TAKE_PROFIT_LIMIT',
            'LIMIT_MAKER',
          ])
          .meta({ examples: ['LIMIT'] }),
        timeInForce: z
          .enum(['GTC', 'IOC', 'FOK'])
          .meta({ examples: ['GTC'] })
          .exactOptional(),
        quantity: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [1] }),
        price: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        newClientOrderId: z.string().exactOptional(),
        strategyId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        strategyType: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        icebergQty: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        newOrderRespType: z.enum(['ACK', 'RESULT', 'FULL']).exactOptional(),
        selfTradePreventionMode: z
          .enum(['EXPIRE_TAKER', 'EXPIRE_MAKER', 'EXPIRE_BOTH', 'NONE'])
          .meta({ examples: ['EXPIRE_TAKER'] })
          .exactOptional(),
        computeCommissionRates: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(z.object({})),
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
      z.object({
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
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
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        orderId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        fromId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [5] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(z.array(MyTradeSchema)),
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
      z.object({
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z
        .array(
          z.object({
            rateLimitType: z.string(),
            interval: z.string(),
            intervalNum: z.int32(),
            limit: z.int32(),
            count: z.int32().exactOptional(),
          }),
        )
        .meta({
          examples: [
            [
              {
                rateLimitType: 'ORDERS',
                interval: 'SECOND',
                intervalNum: 10,
                limit: 10000,
                count: 0,
              },
              { rateLimitType: 'ORDERS', interval: 'DAY', intervalNum: 1, limit: 20000, count: 0 },
            ],
          ],
        }),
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
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        preventedMatchId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [1] })
          .exactOptional(),
        orderId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        fromPreventedMatchId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [1] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [5] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.array(
        z.object({
          symbol: z.string().meta({ examples: ['BTCUSDT'] }),
          preventedMatchId: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ examples: [1] }),
          takerOrderId: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ examples: [5] }),
          makerOrderId: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ examples: [3] }),
          tradeGroupId: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ examples: [1] }),
          selfTradePreventionMode: z.string().meta({ examples: ['EXPIRE_MAKER'] }),
          price: z.string().meta({ examples: ['1.100000'] }),
          makerPreventedQuantity: z.string().meta({ examples: ['1.300000'] }),
          transactTime: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ examples: [1669101687094] }),
        }),
      ),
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
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        fromAllocationId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [5] })
          .exactOptional(),
        orderId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.array(
        z.object({
          symbol: z.string().meta({ examples: ['BTCUSDT'] }),
          allocationId: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ examples: [0] }),
          allocationType: z.string().meta({ examples: ['SOR'] }),
          orderId: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ examples: [1] }),
          orderListId: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ examples: [-1] }),
          price: z.string().meta({ examples: ['1.00000000'] }),
          qty: z.string().meta({ examples: ['5.00000000'] }),
          quoteQty: z.string().meta({ examples: ['5.00000000'] }),
          commission: z.string().meta({ examples: ['0.00000000'] }),
          commissionAsset: z.string().meta({ examples: ['BTC'] }),
          time: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ examples: [1687506878118] }),
          isBuyer: z.boolean().meta({ examples: [true] }),
          isMaker: z.boolean().meta({ examples: [false] }),
          isAllocator: z.boolean().meta({ examples: [false] }),
        }),
      ),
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
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        symbol: z.string().meta({ examples: ['BTCUSDT'] }),
        standardCommission: z
          .object({
            maker: z.string().meta({ examples: ['0.00000010'] }),
            taker: z.string().meta({ examples: ['0.00000020'] }),
            buyer: z.string().meta({ examples: ['0.00000030'] }),
            seller: z.string().meta({ examples: ['0.00000040'] }),
          })
          .meta({ description: 'Standard commission rates on trades from the order.' }),
        taxCommission: z
          .object({
            maker: z.string().meta({ examples: ['0.00000112'] }),
            taker: z.string().meta({ examples: ['0.00000114'] }),
            buyer: z.string().meta({ examples: ['0.00000118'] }),
            seller: z.string().meta({ examples: ['0.00000116'] }),
          })
          .meta({ description: 'Tax commission rates for trades from the order.' }),
        discount: z
          .object({
            enabledForAccount: z
              .boolean()
              .meta({ examples: [true] })
              .exactOptional(),
            enabledForSymbol: z
              .boolean()
              .meta({ examples: [true] })
              .exactOptional(),
            discountAsset: z
              .string()
              .meta({ examples: ['BNB'] })
              .exactOptional(),
            discount: z
              .string()
              .meta({
                description:
                  'Standard commission is reduced by this rate when paying commission in BNB.',
                examples: ['0.25000000'],
              })
              .exactOptional(),
          })
          .meta({ description: 'Discount commission when paying in BNB.' }),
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
      z.object({
        asset: z.string().meta({ examples: ['BTC'] }),
        isolatedSymbol: z.string().exactOptional(),
        txId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        current: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [100] })
          .exactOptional(),
        type: z.string(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z
        .object({
          rows: z.array(
            z.object({
              isolatedSymbol: z
                .string()
                .meta({ description: 'Isolated symbol, will not be returned for crossed margin' })
                .exactOptional(),
              amount: z
                .string()
                .meta({ description: 'Total amount borrowed/repaid' })
                .exactOptional(),
              asset: z.string(),
              interest: z.string().meta({ description: 'Interest repaid' }).exactOptional(),
              principal: z.string().meta({ description: 'Principal repaid' }),
              status: z
                .string()
                .meta({
                  description:
                    'one of PENDING (pending execution), CONFIRMED (successfully execution), FAILED (execution failed, nothing happened to your account)',
                }),
              timestamp: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64()),
              txId: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64()),
            }),
          ),
          total: z.int32(),
        })
        .meta({
          examples: [
            {
              rows: [
                {
                  isolatedSymbol: 'BNBUSDT',
                  amount: '14.00000000',
                  asset: 'BNB',
                  interest: '0.01866667',
                  principal: '13.98133333',
                  status: 'CONFIRMED',
                  timestamp: 1563438204000,
                  txId: 2970933056,
                },
              ],
              total: 1,
            },
          ],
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
      z.object({
        asset: z.string().meta({ examples: ['BTC'] }),
        isIsolated: z.string(),
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: ['1.01'] }),
        type: z.string(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        tranId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [100000001] }),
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
      z.object({
        asset: z
          .string()
          .meta({ examples: ['BNB'] })
          .exactOptional(),
        type: z.enum(['ROLL_IN', 'ROLL_OUT']).exactOptional(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        current: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [100] })
          .exactOptional(),
        isolatedSymbol: z.string().exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z
        .object({
          rows: z.array(
            z.object({
              amount: z.string(),
              asset: z.string(),
              status: z.string(),
              timestamp: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64()),
              txId: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64()),
              type: z.string(),
            }),
          ),
          total: z.int32().meta({ examples: [3] }),
        })
        .meta({
          examples: [
            {
              rows: [
                {
                  amount: '0.10000000',
                  asset: 'BNB',
                  status: 'CONFIRMED',
                  timestamp: 1566898617,
                  txId: 5240372201,
                  type: 'ROLL_IN',
                },
              ],
              total: 1,
            },
          ],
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
    .input(z.object({ asset: z.string().meta({ examples: ['BTC'] }) }))
    .output(
      z.array(
        z.object({
          assetFullName: z.string().meta({ examples: ['Binance coin'] }),
          assetName: z.string().meta({ examples: ['BNB'] }),
          isBorrowable: z.boolean(),
          isMortgageable: z.boolean(),
          userMinBorrow: z.string().meta({ examples: ['0.00000000'] }),
          userMinRepay: z.string().meta({ examples: ['0.00000000'] }),
        }),
      ),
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
    .input(z.object({ symbol: z.string().meta({ examples: ['BNBUSDT'] }) }))
    .output(
      z.array(
        z.object({
          base: z.string().meta({ examples: ['BNB'] }),
          id: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ examples: [351637150141315840] }),
          isBuyAllowed: z.boolean(),
          isMarginTrade: z.boolean(),
          isSellAllowed: z.boolean(),
          quote: z.string().meta({ examples: ['BTC'] }),
          symbol: z.string().meta({ examples: ['BNBBTC'] }),
        }),
      ),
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
    .input(z.object({ symbol: z.string().meta({ examples: ['BNBUSDT'] }) }))
    .output(
      z.object({
        calcTime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1562046418000] }),
        price: z.string().meta({ examples: ['0.00333930'] }),
        symbol: z.string().meta({ examples: ['BNBBTC'] }),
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
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        isIsolated: z.enum(['TRUE', 'FALSE']).exactOptional(),
        orderId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        origClientOrderId: z.string().exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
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
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        isIsolated: z.enum(['TRUE', 'FALSE']).exactOptional(),
        side: z.enum(['SELL', 'BUY']).meta({ examples: ['SELL'] }),
        type: z
          .enum([
            'LIMIT',
            'MARKET',
            'STOP_LOSS',
            'STOP_LOSS_LIMIT',
            'TAKE_PROFIT',
            'TAKE_PROFIT_LIMIT',
            'LIMIT_MAKER',
          ])
          .meta({ examples: ['LIMIT'] }),
        quantity: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [1] }),
        quoteOrderQty: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        price: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [219] })
          .exactOptional(),
        stopPrice: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [221.01] })
          .exactOptional(),
        newClientOrderId: z.string().exactOptional(),
        icebergQty: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        newOrderRespType: z.enum(['ACK', 'RESULT', 'FULL']).exactOptional(),
        sideEffectType: z.enum(['NO_SIDE_EFFECT', 'MARGIN_BUY', 'AUTO_REPAY']).exactOptional(),
        timeInForce: z
          .enum(['GTC', 'IOC', 'FOK'])
          .meta({ examples: ['GTC'] })
          .exactOptional(),
        autoRepayAtCancel: z.stringbool().meta({ examples: [true] }),
        selfTradePreventionMode: z
          .enum(['EXPIRE_TAKER', 'EXPIRE_MAKER', 'EXPIRE_BOTH', 'NONE'])
          .meta({ examples: ['EXPIRE_TAKER'] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.xor([
        MarginOrderResponseAckSchema,
        MarginOrderResponseResultSchema,
        MarginOrderResponseFullSchema,
      ]),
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
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        isIsolated: z.enum(['TRUE', 'FALSE']).exactOptional(),
        orderId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        origClientOrderId: z.string().exactOptional(),
        newClientOrderId: z.string().exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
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
      z.object({
        asset: z
          .string()
          .meta({ examples: ['BNB'] })
          .exactOptional(),
        isolatedSymbol: z.string().exactOptional(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        current: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [100] })
          .exactOptional(),
        archived: z.string().exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        rows: z.array(
          z.object({
            isolatedSymbol: z.string().meta({ examples: ['BNBUSDT'] }),
            asset: z.string().meta({ examples: ['BNB'] }),
            interest: z.string().meta({ examples: ['0.01866667'] }),
            interestAccuredTime: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [1566813600] }),
            interestRate: z.string().meta({ examples: ['0.01600000'] }),
            principal: z.string().meta({ examples: ['36.22000000'] }),
            type: z.string().meta({ examples: ['ON_BORROW'] }),
          }),
        ),
        total: z.int32().meta({ examples: [1] }),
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
      z.object({
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        isolatedSymbol: z.string().exactOptional(),
        current: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [100] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z
        .object({
          rows: z.array(
            z.object({
              avgPrice: z.string(),
              executedQty: z.string(),
              orderId: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64()),
              price: z.string(),
              qty: z.string(),
              side: z.string(),
              symbol: z.string(),
              timeInForce: z.string(),
              isIsolated: z.boolean(),
              updatedTime: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64()),
            }),
          ),
          total: z.int32().meta({ examples: [1] }),
        })
        .meta({
          examples: [
            {
              rows: [
                {
                  avgPrice: '0.00388359',
                  executedQty: '31.39000000',
                  orderId: 180015097,
                  price: '0.00388110',
                  qty: '31.39000000',
                  side: 'SELL',
                  symbol: 'BNBBTC',
                  timeInForce: 'GTC',
                  isIsolated: true,
                  updatedTime: 1558941374745,
                },
              ],
              total: 1,
            },
          ],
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
      z.object({
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        created: z.boolean().meta({ examples: [true] }),
        borrowEnabled: z.boolean().meta({ examples: [true] }),
        marginLevel: z.string().meta({ examples: ['11.64405625'] }),
        collateralMarginLevel: z.string().meta({ examples: ['3.2'] }),
        totalAssetOfBtc: z.string().meta({ examples: ['6.82728457'] }),
        totalLiabilityOfBtc: z.string().meta({ examples: ['0.58633215'] }),
        totalNetAssetOfBtc: z.string().meta({ examples: ['6.24095242'] }),
        TotalCollateralValueInUSDT: z.string().meta({ examples: ['5.82728457'] }),
        tradeEnabled: z.boolean(),
        transferInEnabled: z.boolean(),
        transferOutEnabled: z.boolean(),
        accountType: z.string().meta({ examples: ['MARGIN_1'] }),
        userAssets: z.array(
          z.object({
            asset: z.string().meta({ examples: ['BTC'] }),
            borrowed: z.string().meta({ examples: ['0.00000000'] }),
            free: z.string().meta({ examples: ['0.00499500'] }),
            interest: z.string().meta({ examples: ['0.00000000'] }),
            locked: z.string().meta({ examples: ['0.00000000'] }),
            netAsset: z.string().meta({ examples: ['0.00499500'] }),
          }),
        ),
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
      z.object({
        symbol: z
          .string()
          .meta({ examples: ['BNBUSDT'] })
          .exactOptional(),
        isIsolated: z.enum(['TRUE', 'FALSE']).exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(z.array(MarginOrderDetailSchema)),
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
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        isIsolated: z.enum(['TRUE', 'FALSE']).exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(z.array(z.union([CanceledMarginOrderDetailSchema, MarginOcoOrderSchema]))),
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
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        isIsolated: z.enum(['TRUE', 'FALSE']).exactOptional(),
        orderId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [5] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(z.array(MarginOrderDetailSchema)),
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
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        isIsolated: z.enum(['TRUE', 'FALSE']).exactOptional(),
        listClientOrderId: z.string().exactOptional(),
        side: z.enum(['SELL', 'BUY']).meta({ examples: ['SELL'] }),
        quantity: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [1] }),
        limitClientOrderId: z.string().exactOptional(),
        price: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [218] }),
        limitIcebergQty: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        stopClientOrderId: z.string().exactOptional(),
        stopPrice: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [220] }),
        stopLimitPrice: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        stopIcebergQty: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        stopLimitTimeInForce: z.enum(['GTC', 'FOK', 'IOC']).exactOptional(),
        newOrderRespType: z.enum(['ACK', 'RESULT', 'FULL']).exactOptional(),
        sideEffectType: z.enum(['NO_SIDE_EFFECT', 'MARGIN_BUY', 'AUTO_REPAY']).exactOptional(),
        selfTradePreventionMode: z
          .enum(['EXPIRE_TAKER', 'EXPIRE_MAKER', 'EXPIRE_BOTH', 'NONE'])
          .meta({ examples: ['EXPIRE_TAKER'] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        orderListId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [0] }),
        contingencyType: z.string().meta({ examples: ['OCO'] }),
        listStatusType: z.string().meta({ examples: ['EXEC_STARTED'] }),
        listOrderStatus: z.string().meta({ examples: ['EXECUTING'] }),
        listClientOrderId: z.string().meta({ examples: ['JYVpp3F0f5CAG15DhtrqLp'] }),
        transactionTime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1563417480525] }),
        symbol: z.string().meta({ examples: ['LTCBTC'] }),
        marginBuyBorrowAmount: z
          .string()
          .meta({ description: 'will not return if no margin trade happens', examples: ['5'] }),
        marginBuyBorrowAsset: z
          .string()
          .meta({ description: 'will not return if no margin trade happens', examples: ['BTC'] }),
        isIsolated: z.boolean().meta({ examples: [false] }),
        orders: z
          .array(
            z.object({
              symbol: z.string(),
              orderId: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64()),
              clientOrderId: z.string(),
            }),
          )
          .meta({
            examples: [
              [
                { symbol: 'LTCBTC', orderId: 2, clientOrderId: 'Kk7sqHb9J6mJWTMDVW7Vos' },
                { symbol: 'LTCBTC', orderId: 3, clientOrderId: 'xTXKaGYd4bluPVp78IVRvl' },
              ],
            ],
          }),
        orderReports: z
          .array(
            z.object({
              symbol: z.string(),
              orderId: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64()),
              orderListId: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64()),
              clientOrderId: z.string(),
              transactTime: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64()),
              price: z.string(),
              origQty: z.string(),
              executedQty: z.string(),
              cummulativeQuoteQty: z.string(),
              status: z.string(),
              timeInForce: z.string(),
              type: z.string(),
              side: z.string(),
              stopPrice: z.string(),
            }),
          )
          .meta({
            examples: [
              [
                {
                  symbol: 'LTCBTC',
                  orderId: 2,
                  orderListId: 0,
                  clientOrderId: 'Kk7sqHb9J6mJWTMDVW7Vos',
                  transactTime: 1563417480525,
                  price: '0.000000',
                  origQty: '0.624363',
                  executedQty: '0.000000',
                  cummulativeQuoteQty: '0.000000',
                  status: 'NEW',
                  timeInForce: 'GTC',
                  type: 'STOP_LOSS',
                  side: 'BUY',
                  stopPrice: '0.960664',
                },
                {
                  symbol: 'LTCBTC',
                  orderId: 3,
                  orderListId: 0,
                  clientOrderId: 'xTXKaGYd4bluPVp78IVRvl',
                  transactTime: 1563417480525,
                  price: '0.036435',
                  origQty: '0.624363',
                  executedQty: '0.000000',
                  cummulativeQuoteQty: '0.000000',
                  status: 'NEW',
                  timeInForce: 'GTC',
                  type: 'LIMIT_MAKER',
                  side: 'BUY',
                },
              ],
            ],
          }),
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
      z.object({
        isIsolated: z.enum(['TRUE', 'FALSE']).exactOptional(),
        symbol: z.string().exactOptional(),
        orderListId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        origClientOrderId: z.string().exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        orderListId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [27] }),
        contingencyType: z.string().meta({ examples: ['OCO'] }),
        listStatusType: z.string().meta({ examples: ['EXEC_STARTED'] }),
        listOrderStatus: z.string().meta({ examples: ['EXECUTING'] }),
        listClientOrderId: z.string().meta({ examples: ['h2USkA5YQpaXHPIrkd96xE'] }),
        transactionTime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1565245656253] }),
        symbol: z.string().meta({ examples: ['LTCBTC'] }),
        isIsolated: z.boolean().meta({ examples: [false] }),
        orders: z.array(
          z
            .object({
              symbol: z.string(),
              orderId: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64()),
              clientOrderId: z.string(),
            })
            .meta({
              examples: [
                [
                  { symbol: 'LTCBTC', orderId: 4, clientOrderId: 'qD1gy3kc3Gx0rihm9Y3xwS' },
                  { symbol: 'LTCBTC', orderId: 5, clientOrderId: 'ARzZ9I00CPM8i3NhmU9Ega' },
                ],
              ],
            }),
        ),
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
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        isIsolated: z.enum(['TRUE', 'FALSE']).exactOptional(),
        orderListId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        listClientOrderId: z.string().exactOptional(),
        newClientOrderId: z.string().exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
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
      z.object({
        isIsolated: z.enum(['TRUE', 'FALSE']).exactOptional(),
        symbol: z.string().exactOptional(),
        fromId: z.string().exactOptional(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.array(
        z.object({
          orderListId: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ examples: [29] }),
          contingencyType: z.string().meta({ examples: ['OCO'] }),
          listStatusType: z.string().meta({ examples: ['EXEC_STARTED'] }),
          listOrderStatus: z.string().meta({ examples: ['EXECUTING'] }),
          listClientOrderId: z.string().meta({ examples: ['amEEAXryFzFwYF1FeRpUoZ'] }),
          transactionTime: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ examples: [1565245913483] }),
          symbol: z.string().meta({ examples: ['LTCBTC'] }),
          isIsolated: z.boolean(),
          orders: z.array(
            z
              .object({
                symbol: z.string(),
                orderId: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64()),
                clientOrderId: z.string(),
              })
              .meta({
                examples: [
                  [
                    { symbol: 'LTCBTC', orderId: 4, clientOrderId: 'oD7aesZqjEGlZrbtRpy5zB' },
                    { symbol: 'LTCBTC', orderId: 5, clientOrderId: 'Jr1h6xirOxgeJOUuYQS7V3' },
                  ],
                ],
              }),
          ),
        }),
      ),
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
      z.object({
        isIsolated: z.enum(['TRUE', 'FALSE']).exactOptional(),
        symbol: z.string().exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.array(
        z.object({
          orderListId: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ examples: [31] }),
          contingencyType: z.string().meta({ examples: ['OCO'] }),
          listStatusType: z.string().meta({ examples: ['EXEC_STARTED'] }),
          listOrderStatus: z.string().meta({ examples: ['EXECUTING'] }),
          listClientOrderId: z.string().meta({ examples: ['wuB13fmulKj3YjdqWEcsnp'] }),
          transactionTime: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ examples: [1565246080644] }),
          symbol: z.string().meta({ examples: ['LTCBTC'] }),
          isIsolated: z.boolean().meta({ examples: [false] }),
          orders: z.array(
            z
              .object({
                symbol: z.string(),
                orderId: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64()),
                clientOrderId: z.string(),
              })
              .meta({
                examples: [
                  [
                    { symbol: 'LTCBTC', orderId: 4, clientOrderId: 'r3EH2N76dHfLoSZWIUw1bT' },
                    { symbol: 'LTCBTC', orderId: 5, clientOrderId: 'Cv1SnyPD3qhqpbjpYEHbd2' },
                  ],
                ],
              }),
          ),
        }),
      ),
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
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        isIsolated: z.enum(['TRUE', 'FALSE']).exactOptional(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        fromId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [5] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(z.array(MarginTradeSchema)),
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
      z.object({
        asset: z.string().meta({ examples: ['BTC'] }),
        isolatedSymbol: z.string().exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        amount: z
          .string()
          .meta({
            description:
              "account's currently max borrowable amount with sufficient system availability",
            examples: ['1.69248805'],
          }),
        borrowLimit: z
          .string()
          .meta({
            description: 'max borrowable amount limited by the account level',
            examples: ['60'],
          }),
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
      z.object({
        asset: z.string().meta({ examples: ['BTC'] }),
        isolatedSymbol: z.string().exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z
        .object({
          amount: z
            .string()
            .meta({
              description:
                "Account's currently max borrowable amount with sufficient system availability",
            }),
          borrowLimit: z
            .string()
            .meta({ description: 'Max borrowable amount limited by the account level' }),
        })
        .meta({ examples: [{ amount: '1.69248805', borrowLimit: '60' }] }),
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
      z.object({
        email: z.string().meta({ examples: ['me@email.com'] }),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z
        .looseObject({
          normalBar: z
            .string()
            .meta({
              description:
                "Account's currently max borrowable amount with sufficient system availability",
              examples: ['1.5'],
            })
            .exactOptional(),
          marginCallBar: z
            .string()
            .meta({
              description: 'Max borrowable amount limited by the account level',
              examples: ['1.3'],
            })
            .exactOptional(),
          forceLiquidationBar: z
            .string()
            .meta({ description: 'Liquidation Margin Ratio', examples: ['1.1'] })
            .exactOptional(),
        })
        .refine((val) => ['amount', 'borrowLimit'].every((key) => key in val)),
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
      z.object({
        symbols: z
          .string()
          .meta({ examples: ['BTCUSDT,BNBUSDT,ADAUSDT'] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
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
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(z.object({ success: z.boolean(), symbol: z.string().meta({ examples: ['BTCUSDT'] }) })),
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
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(z.object({ success: z.boolean(), symbol: z.string().meta({ examples: ['BTCUSDT'] }) })),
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
      z.object({
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        enabledAccount: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [5] }),
        maxAccount: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [20] }),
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
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.array(
        z.object({
          symbol: z.string().meta({ examples: ['BTCUSDT'] }),
          base: z.string().meta({ examples: ['BTC'] }),
          quote: z.string().meta({ examples: ['USDT'] }),
          isMarginTrade: z.boolean(),
          isBuyAllowed: z.boolean(),
          isSellAllowed: z.boolean(),
        }),
      ),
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
      z.object({
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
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
      z.object({
        spotBNBBurn: z
          .enum(['true', 'false'])
          .meta({ examples: ['true'] })
          .exactOptional(),
        interestBNBBurn: z
          .enum(['true', 'false'])
          .meta({ examples: ['false'] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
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
      z.object({
        asset: z.string().meta({ examples: ['BTC'] }),
        vipLevel: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.array(
        z.object({
          asset: z.string().meta({ examples: ['BTC'] }),
          dailyInterestRate: z.string().meta({ examples: ['0.00025000'] }),
          timestamp: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ examples: [1611544731000] }),
          vipLevel: z.int32().meta({ examples: [1] }),
        }),
      ),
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
      z.object({
        vipLevel: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        coin: z
          .string()
          .meta({ examples: ['BNB'] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.array(
        z.object({
          vipLevel: z.int32().meta({ examples: [0] }),
          coin: z.string().meta({ examples: ['BTC'] }),
          transferIn: z.boolean(),
          borrowable: z.boolean(),
          dailyInterest: z.string().meta({ examples: ['0.00026125'] }),
          yearlyInterest: z.string().meta({ examples: ['0.0953'] }),
          borrowLimit: z.string().meta({ examples: ['180'] }),
          marginablePairs: z
            .array(z.string())
            .meta({ examples: [['BNBBTC', 'TRXBTC', 'ETHBTC', 'BTCUSDT']] }),
        }),
      ),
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
      z.object({
        vipLevel: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        symbol: z
          .string()
          .meta({ examples: ['BNBUSDT'] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.array(
        z.object({
          vipLevel: z
            .int32()
            .meta({ examples: [0] })
            .exactOptional(),
          symbol: z
            .string()
            .meta({ examples: ['BTCUSDT'] })
            .exactOptional(),
          leverage: z
            .string()
            .meta({ examples: ['10'] })
            .exactOptional(),
          data: z
            .array(
              z.object({
                coin: z.string().exactOptional(),
                dailyInterest: z.string().exactOptional(),
                borrowLimit: z.string().exactOptional(),
              }),
            )
            .meta({
              examples: [
                [
                  { coin: 'BTC', dailyInterest: '0.00026125', borrowLimit: '270' },
                  { coin: 'USDT', dailyInterest: '0.000475', borrowLimit: '2100000' },
                ],
              ],
            })
            .exactOptional(),
        }),
      ),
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
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        tier: z
          .string()
          .meta({ examples: [1] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.array(
        z.object({
          symbol: z
            .string()
            .meta({ examples: ['BTCUSDT'] })
            .exactOptional(),
          tier: z
            .int32()
            .meta({ examples: [1] })
            .exactOptional(),
          effectiveMultiple: z
            .string()
            .meta({ examples: ['10'] })
            .exactOptional(),
          initialRiskRatio: z
            .string()
            .meta({ examples: ['1.111'] })
            .exactOptional(),
          liquidationRiskRatio: z
            .string()
            .meta({ examples: ['1.05'] })
            .exactOptional(),
          baseAssetMaxBorrowable: z
            .string()
            .meta({ examples: ['9'] })
            .exactOptional(),
          quoteAssetMaxBorrowable: z
            .string()
            .meta({ examples: ['70000'] })
            .exactOptional(),
        }),
      ),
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
      z.object({
        isIsolated: z.string().exactOptional(),
        symbol: z.string().exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.array(
        z.object({
          rateLimitType: z.string().meta({ examples: ['ORDERS'] }),
          interval: z.string().meta({ examples: ['SECOND'] }),
          intervalNum: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ examples: [10] }),
          limit: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ examples: [10000] }),
          count: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ examples: [0] }),
        }),
      ),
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
      z.array(
        z.object({
          collaterals: z.array(
            z.object({
              minUsdValue: z.string().meta({ examples: ['0'] }),
              maxUsdValue: z.string().meta({ examples: ['13000000'] }),
              discountRate: z.string().meta({ examples: ['1'] }),
            }),
          ),
          assetNames: z.array(z.string().meta({ examples: ['BNX'] })),
        }),
      ),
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
      z.object({
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.array(
        z.object({
          asset: z.string().meta({ examples: ['ETH'] }),
          interest: z.string().meta({ examples: ['0.00083334'] }),
          principal: z.string().meta({ examples: ['0.001'] }),
          liabilityAsset: z.string().meta({ examples: ['USDT'] }),
          liabilityQty: z.float32().meta({ examples: [0.3552] }),
        }),
      ),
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
      z.object({
        current: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [100] })
          .exactOptional(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        total: z.int().meta({ examples: [1] }),
        rows: z.array(
          z.object({
            asset: z.string().meta({ examples: ['ETH'] }),
            amount: z.string().meta({ examples: ['0.00083434'] }),
            targetAsset: z.string().meta({ examples: ['BUSD'] }),
            targetAmount: z.string().meta({ examples: ['1.37576819'] }),
            bizType: z.string().meta({ examples: ['EXCHANGE_SMALL_LIABILITY'] }),
            timestamp: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [1672801339253] }),
          }),
        ),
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
      z.object({
        assets: z
          .string()
          .meta({ examples: ['BTC,ETH'] })
          .exactOptional(),
        isIsolated: z
          .enum(['TRUE', 'FALSE'])
          .meta({ examples: ['TRUE'] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.array(
        z.object({
          asset: z.string().meta({ examples: ['BTC'] }),
          nextHourlyInterestRate: z.string().meta({ examples: ['0.00000571'] }),
        }),
      ),
    ),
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
      z.object({
        asset: z
          .string()
          .meta({ examples: ['BNB'] })
          .exactOptional(),
        symbol: z
          .string()
          .meta({ examples: ['BTCUSDT'] })
          .exactOptional(),
        type: z
          .enum([
            'TRANSFER',
            'BORROW',
            'REPAY',
            'BUY_INCOME',
            'BUY_EXPENSE',
            'SELL_INCOME',
            'SELL_EXPENSE',
            'TRADING_COMMISSION',
            'BUY_LIQUIDATION',
            'SELL_LIQUIDATION',
            'REPAY_LIQUIDATION',
            'OTHER_LIQUIDATION',
            'LIQUIDATION_FEE',
            'SMALL_BALANCE_CONVERT',
            'COMMISSION_RETURN',
            'SMALL_CONVERT',
          ])
          .exactOptional(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        fromId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.array(
        z.object({
          id: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ examples: [123456] }),
          tranId: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ examples: [123123] }),
          timestamp: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ examples: [1691116657000] }),
          asset: z.string().meta({ examples: ['USDT'] }),
          symbol: z.string().meta({ examples: ['BTCUSDT'] }),
          type: z.string().meta({ examples: ['BORROW'] }),
          amount: z.string().meta({ examples: ['101'] }),
        }),
      ),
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
      z.object({
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.array(
        z.object({
          delistTime: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ examples: [1686161202000] })
            .exactOptional(),
          crossMarginAssets: z.array(z.string().meta({ examples: ['BTC'] })).exactOptional(),
          isolatedMarginSymbols: z
            .array(z.string().meta({ examples: ['BNBUSDT'] }))
            .exactOptional(),
        }),
      ),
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
      z.object({
        type: z.enum(['MARGIN', 'ISOLATED']),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        assets: z.object({
          MATIC: z.string().meta({ examples: ['100000000'] }),
          STPT: z.string().meta({ examples: ['100000000'] }),
          TVK: z.string().meta({ examples: ['100000000'] }),
          SHIB: z.string().meta({ examples: ['97409653'] }),
        }),
        updateTime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1699272487] }),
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
      z.object({
        type: z.enum(['MARGIN', 'ISOLATED']),
        symbol: z
          .string()
          .meta({ examples: ['BTCUSDT'] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.array(
        z.object({
          asset: z.string().meta({ examples: ['ETH'] }),
          interest: z.string().meta({ examples: ['0.00083334'] }),
          principal: z.string().meta({ examples: ['0.001'] }),
          liabilityAsset: z.string().meta({ examples: ['USDT'] }),
          liabilityQty: z.float32().meta({ examples: [0.3552] }),
        }),
      ),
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
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        isIsolated: z.enum(['TRUE', 'FALSE']).exactOptional(),
        listClientOrderId: z.string().exactOptional(),
        newOrderRespType: z.enum(['ACK', 'RESULT', 'FULL']).exactOptional(),
        sideEffectType: z.enum(['NO_SIDE_EFFECT', 'MARGIN_BUY']).exactOptional(),
        selfTradePreventionMode: z
          .enum(['EXPIRE_TAKER', 'EXPIRE_MAKER', 'EXPIRE_BOTH', 'NONE'])
          .meta({ examples: ['EXPIRE_TAKER'] })
          .exactOptional(),
        autoRepayAtCancel: z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
        workingType: z.enum(['LIMIT', 'LIMIT_MAKER']),
        workingSide: z.enum(['BUY', 'SELL']),
        workingClientOrderId: z.string().exactOptional(),
        workingPrice: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        workingQuantity: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        workingIcebergQty: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        workingTimeInForce: z.enum(['GTC', 'IOC', 'FOK']).exactOptional(),
        pendingType: z.enum([
          'LIMIT',
          'MARKET',
          'STOP_LOSS',
          'STOP_LOSS_LIMIT',
          'TAKE_PROFIT',
          'TAKE_PROFIT_LIMIT',
          'LIMIT_MAKER',
        ]),
        pendingSide: z.enum(['BUY', 'SELL']),
        pendingClientOrderId: z.string().exactOptional(),
        pendingPrice: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        pendingStopPrice: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        pendingTrailingDelta: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        pendingQuantity: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        pendingIcebergQty: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        pendingTimeInForce: z.enum(['GTC', 'IOC', 'FOK']).exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        orderListId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [13551] }),
        contingencyType: z.string().meta({ examples: ['OTO'] }),
        listStatusType: z.string().meta({ examples: ['EXEC_STARTED'] }),
        listOrderStatus: z.string().meta({ examples: ['EXECUTING'] }),
        listClientOrderId: z.string().meta({ examples: ['JDuOrsu0Ge8GTyvx8J7VTD'] }),
        transactionTime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1725521998054] }),
        symbol: z.string().meta({ examples: ['BTCUSDT'] }),
        isIsolated: z.boolean().meta({ examples: [false] }),
        orders: z.array(
          z
            .object({
              symbol: z.string(),
              orderId: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64()),
              clientOrderId: z.string(),
            })
            .meta({
              examples: [
                [
                  { symbol: 'BTCUSDT', orderId: 29896699, clientOrderId: 'y8RB6tQEMuHUXybqbtzTxk' },
                  { symbol: 'BTCUSDT', orderId: 29896700, clientOrderId: 'dKQEdh5HhXb7Lpp85jz1dQ' },
                ],
              ],
            }),
        ),
        orderReports: z.array(
          z
            .object({
              symbol: z.string(),
              orderId: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64()),
              orderListId: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64()),
              clientOrderId: z.string(),
              transactTime: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64()),
              price: z.string(),
              origQty: z.string(),
              executedQty: z.string(),
              cummulativeQuoteQty: z.string(),
              status: z.string(),
              timeInForce: z.string(),
              type: z.string(),
              side: z.string(),
              selfTradePreventionMode: z.string(),
            })
            .meta({
              examples: [
                [
                  {
                    symbol: 'BTCUSDT',
                    orderId: 29896699,
                    orderListId: 13551,
                    clientOrderId: 'y8RB6tQEMuHUXybqbtzTxk',
                    transactTime: 1725521998054,
                    price: '80000.00000000',
                    origQty: '0.02000000',
                    executedQty: '0',
                    cummulativeQuoteQty: '0',
                    status: 'NEW',
                    timeInForce: 'GTC',
                    type: 'LIMIT',
                    side: 'SELL',
                    selfTradePreventionMode: 'NONE',
                  },
                  {
                    symbol: 'BTCUSDT',
                    orderId: 29896700,
                    orderListId: 13551,
                    clientOrderId: 'dKQEdh5HhXb7Lpp85jz1dQ',
                    transactTime: 1725521998054,
                    price: '50000.00000000',
                    origQty: '0.02000000',
                    executedQty: '0',
                    cummulativeQuoteQty: '0',
                    status: 'PENDING_NEW',
                    timeInForce: 'GTC',
                    type: 'LIMIT',
                    side: 'BUY',
                    selfTradePreventionMode: 'NONE',
                  },
                ],
              ],
            }),
        ),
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
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        isIsolated: z.enum(['TRUE', 'FALSE']).exactOptional(),
        sideEffectType: z.enum(['NO_SIDE_EFFECT', 'MARGIN_BUY']).exactOptional(),
        autoRepayAtCancel: z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
        listClientOrderId: z.string().exactOptional(),
        newOrderRespType: z.enum(['ACK', 'RESULT', 'FULL']).exactOptional(),
        selfTradePreventionMode: z
          .enum(['EXPIRE_TAKER', 'EXPIRE_MAKER', 'EXPIRE_BOTH', 'NONE'])
          .meta({ examples: ['EXPIRE_TAKER'] })
          .exactOptional(),
        workingType: z.enum(['LIMIT', 'LIMIT_MAKER']),
        workingSide: z.enum(['BUY', 'SELL']),
        workingClientOrderId: z.string().exactOptional(),
        workingPrice: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        workingQuantity: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        workingIcebergQty: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        workingTimeInForce: z.enum(['GTC', 'IOC', 'FOK']).exactOptional(),
        pendingSide: z.enum(['BUY', 'SELL']),
        pendingQuantity: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        pendingAboveType: z.enum(['LIMIT_MAKER', 'STOP_LOSS', 'STOP_LOSS_LIMIT']),
        pendingAboveClientOrderId: z.string().exactOptional(),
        pendingAbovePrice: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        pendingAboveStopPrice: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        pendingAboveTrailingDelta: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        pendingAboveIcebergQty: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        pendingAboveTimeInForce: z.enum(['GTC', 'IOC', 'FOK']).exactOptional(),
        pendingBelowType: z.enum(['LIMIT_MAKER', 'STOP_LOSS', 'STOP_LOSS_LIMIT']).exactOptional(),
        pendingBelowClientOrderId: z.string().exactOptional(),
        pendingBelowPrice: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        pendingBelowStopPrice: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        pendingBelowTrailingDelta: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        pendingBelowIcebergQty: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        pendingBelowTimeInForce: z.enum(['GTC', 'IOC', 'FOK']).exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        orderListId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [13551] }),
        contingencyType: z.string().meta({ examples: ['OTOCO'] }),
        listStatusType: z.string().meta({ examples: ['EXEC_STARTED'] }),
        listOrderStatus: z.string().meta({ examples: ['EXECUTING'] }),
        listClientOrderId: z.string().meta({ examples: ['u2AUo48LLef5qVenRtwJZy'] }),
        transactionTime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1725521881300] }),
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        isIsolated: z.boolean().meta({ examples: [false] }),
        orders: z.array(
          z
            .object({
              symbol: z.string(),
              orderId: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64()),
              clientOrderId: z.string(),
            })
            .meta({
              examples: [
                [
                  { symbol: 'BNBUSDT', orderId: 28282534, clientOrderId: 'IfYDxvrZI4kiyqYpRH13iI' },
                  { symbol: 'BNBUSDT', orderId: 28282535, clientOrderId: '0HCSsPRxVfW8BkTUy9z4np' },
                  { symbol: 'BNBUSDT', orderId: 28282536, clientOrderId: 'dypsgdxWnLY75kwT930cbD' },
                ],
              ],
            }),
        ),
        orderReports: z.array(
          z
            .object({
              symbol: z.string(),
              orderId: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64()),
              orderListId: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64()),
              clientOrderId: z.string(),
              transactTime: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64()),
              price: z.string(),
              origQty: z.string(),
              executedQty: z.string(),
              cummulativeQuoteQty: z.string(),
              status: z.string(),
              timeInForce: z.string(),
              type: z.string(),
              side: z.string(),
              selfTradePreventionMode: z.string(),
            })
            .meta({
              examples: [
                [
                  {
                    symbol: 'BNBUSDT',
                    orderId: 28282534,
                    orderListId: 13509,
                    clientOrderId: 'IfYDxvrZI4kiyqYpRH13iI',
                    transactTime: 1725521881300,
                    price: '300.00000000',
                    origQty: '1.00000000',
                    executedQty: '0',
                    cummulativeQuoteQty: '0',
                    status: 'NEW',
                    timeInForce: 'GTC',
                    type: 'LIMIT',
                    side: 'BUY',
                    selfTradePreventionMode: 'NONE',
                  },
                  {
                    symbol: 'BNBUSDT',
                    orderId: 28282535,
                    orderListId: 13509,
                    clientOrderId: '0HCSsPRxVfW8BkTUy9z4np',
                    transactTime: 1725521881300,
                    price: '0E-8',
                    origQty: '1.00000000',
                    executedQty: '0',
                    cummulativeQuoteQty: '0',
                    status: 'PENDING_NEW',
                    timeInForce: 'GTC',
                    type: 'STOP_LOSS',
                    side: 'SELL',
                    stopPrice: '299.00000000',
                    selfTradePreventionMode: 'NONE',
                  },
                  {
                    symbol: 'BNBUSDT',
                    orderId: 28282536,
                    orderListId: 13509,
                    clientOrderId: 'dypsgdxWnLY75kwT930cbD',
                    transactTime: 1725521881300,
                    price: '301.00000000',
                    origQty: '1.00000000',
                    executedQty: '0',
                    cummulativeQuoteQty: '0',
                    status: 'PENDING_NEW',
                    timeInForce: 'GTC',
                    type: 'LIMIT_MAKER',
                    side: 'SELL',
                    selfTradePreventionMode: 'NONE',
                  },
                ],
              ],
            }),
        ),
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
      z.object({
        maxLeverage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [3] }),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(z.object({ success: z.boolean().meta({ examples: [true] }) })),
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
      z.array(
        z.object({
          assetNames: z.array(z.string().meta({ examples: ['BTC'] })),
          rank: z.int().meta({ examples: [1] }),
          brackets: z.array(
            z.object({
              leverage: z
                .int()
                .meta({ examples: [10] })
                .exactOptional(),
              maxDebt: z
                .number()
                .meta({ examples: [1000000] })
                .exactOptional(),
              maintenanceMarginRate: z
                .number()
                .meta({ examples: [0.02] })
                .exactOptional(),
              initialMarginRate: z
                .number()
                .meta({ examples: [0.1112] })
                .exactOptional(),
              fastNum: z
                .number()
                .meta({ examples: [60000] })
                .exactOptional(),
            }),
          ),
        }),
      ),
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
      z.object({
        status: z.int32().meta({ description: '0: normal, 1：system maintenance', examples: [0] }),
        msg: z
          .string()
          .meta({ description: '"normal", "system_maintenance"', examples: ['normal'] }),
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
      z.object({
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.array(
        z.object({
          coin: z.string().meta({ examples: ['BTC'] }),
          depositAllEnable: z.boolean(),
          free: z.string().meta({ examples: ['0.00000000'] }),
          freeze: z.string().meta({ examples: ['0.00000000'] }),
          ipoable: z.string().meta({ examples: ['0.00000000'] }),
          ipoing: z.string().meta({ examples: ['0.00000000'] }),
          isLegalMoney: z.boolean().meta({ examples: [false] }),
          locked: z.string().meta({ examples: ['0.00000000'] }),
          name: z.string().meta({ examples: ['Bitcoin'] }),
          networkList: z.array(
            z.object({
              addressRegex: z.string().meta({ examples: ['^(bnb1)[0-9a-z]{38}$'] }),
              coin: z.string().meta({ examples: ['BTC'] }),
              depositDesc: z
                .string()
                .meta({
                  description: 'shown only when "depositEnable" is false.',
                  examples: ['Wallet Maintenance, Deposit Suspended'],
                }),
              depositEnable: z.boolean().meta({ examples: [false] }),
              isDefault: z.boolean().meta({ examples: [false] }),
              memoRegex: z.string().meta({ examples: ['^[0-9A-Za-z\\-_]{1,120}$'] }),
              minConfirm: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'min number for balance confirmation.', examples: [1] }),
              name: z.string().meta({ examples: ['BEP2'] }),
              network: z.string().meta({ examples: ['ETH'] }),
              specialTips: z
                .string()
                .meta({
                  examples: [
                    'Both a MEMO and an Address are required to successfully deposit your BEP2-BTCB tokens to Binance.',
                  ],
                }),
              unLockConfirm: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'confirmation number for balance unlock.', examples: [0] }),
              withdrawDesc: z
                .string()
                .meta({
                  description: 'shown only when "withdrawEnable" is false',
                  examples: ['Wallet Maintenance, Withdrawal Suspended'],
                }),
              withdrawEnable: z.boolean().meta({ examples: [false] }),
              withdrawFee: z.string().meta({ examples: ['0.00000220'] }),
              withdrawIntegerMultiple: z.string().meta({ examples: ['0.00000001'] }),
              withdrawMax: z.string().meta({ examples: ['9999999999.99999999'] }),
              withdrawMin: z.string().meta({ examples: ['0.00000440'] }),
              sameAddress: z.boolean(),
            }),
          ),
          storage: z.string().meta({ examples: ['0.00000000'] }),
          trading: z.boolean(),
          withdrawAllEnable: z.boolean(),
          withdrawing: z.string().meta({ examples: ['0.00000000'] }),
        }),
      ),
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
      z.object({
        type: z.enum(['SPOT', 'MARGIN', 'FUTURES']),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(7).max(30),
          )
          .default(7)
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(z.xor([SnapshotSpotSchema, SnapshotMarginSchema, SnapshotFuturesSchema])),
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
      z.object({
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(z.object({})),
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
      z.object({
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(z.object({})),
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
      z.object({
        coin: z.string().meta({ examples: ['BNB'] }),
        withdrawOrderId: z.string().exactOptional(),
        network: z
          .string()
          .meta({ examples: ['BTC'] })
          .exactOptional(),
        address: z.string(),
        addressTag: z.string().exactOptional(),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: ['1.01'] }),
        transactionFeeFlag: z.stringbool().default(false).exactOptional(),
        name: z.string().exactOptional(),
        walletType: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(z.object({ id: z.string().meta({ examples: ['7213fea8e94b4a5593d507237e5a555b'] }) })),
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
      z.object({
        coin: z
          .string()
          .meta({ examples: ['BNB'] })
          .exactOptional(),
        status: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [5] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.array(
        z.object({
          amount: z.string().meta({ examples: ['0.00999800'] }),
          coin: z.string().meta({ examples: ['PAXG'] }),
          network: z.string().meta({ examples: ['ETH'] }),
          status: z.int32().meta({ examples: [1] }),
          address: z.string().meta({ examples: ['0x788cabe9236ce061e5a892e1a59395a81fc8d62c'] }),
          addressTag: z.string().meta({ examples: [''] }),
          txId: z
            .string()
            .meta({
              examples: ['0xaad4654a3234aa6118af9b4b335f5ae81c360b2394721c019b5d1e75328b09f3'],
            }),
          insertTime: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ examples: [1599621997000] }),
          transferType: z.int32().meta({ examples: [0] }),
          unlockConfirm: z
            .string()
            .meta({ description: 'confirm times for unlocking', examples: ['12/12'] }),
          confirmTimes: z.string().meta({ examples: ['12/12'] }),
        }),
      ),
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
      z.object({
        coin: z
          .string()
          .meta({ examples: ['BNB'] })
          .exactOptional(),
        withdrawOrderId: z.string().exactOptional(),
        status: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0).max(6),
          )
          .exactOptional(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [5] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.array(
        z.object({
          address: z.string().meta({ examples: ['0x94df8b352de7f46f64b01d3666bf6e936e44ce60'] }),
          amount: z.string().meta({ examples: ['8.91000000'] }),
          applyTime: z.string().meta({ examples: ['2019-10-12 11:12:02'] }),
          coin: z.string().meta({ examples: ['USDT'] }),
          id: z.string().meta({ examples: ['b6ae22b3aa844210a7041aee7589627c'] }),
          withdrawOrderId: z
            .string()
            .meta({
              description: "will not be returned if there's no withdrawOrderId for this withdraw.",
              examples: ['WITHDRAWtest123'],
            }),
          network: z.string().meta({ examples: ['ETH'] }),
          transferType: z
            .int32()
            .meta({
              description: '1 for internal transfer, 0 for external transfer',
              examples: [0],
            }),
          status: z.int32().meta({ examples: [6] }),
          transactionFee: z.string().meta({ examples: ['0.004'] }),
          confirmNo: z
            .int32()
            .meta({ examples: [3] })
            .exactOptional(),
          info: z
            .string()
            .meta({
              description: 'Reason for withdrawal failure',
              examples: ['The address is not valid. Please confirm with the recipient'],
            })
            .exactOptional(),
          txId: z
            .string()
            .meta({
              examples: ['0xb5ef8c13b968a406cc62a93a8bd80f9e9a906ef1b3fcf20a2e48573c17659268'],
            }),
        }),
      ),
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
      z.object({
        coin: z.string().meta({ examples: ['BNB'] }),
        network: z
          .string()
          .meta({ examples: ['BTC'] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        address: z.string().meta({ examples: ['1HPn8Rx2y6nNSfagQBKy27GB99Vbzg89wv'] }),
        coin: z.string().meta({ examples: ['BTC'] }),
        tag: z.string().meta({ examples: [''] }),
        url: z.string().meta({ examples: ['https://btc.com/1HPn8Rx2y6nNSfagQBKy27GB99Vbzg89wv'] }),
      }),
    ),
  getSapiV1AccountStatus: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/account/status',
      tags: ['Wallet'],
      summary: 'Account Status (USER_DATA)',
      description: 'Fetch account status detail.\n\nWeight(IP): 1',
    })
    .input(
      z.object({
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(z.object({ data: z.string().meta({ examples: ['Normal'] }) })),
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
      z.object({
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        data: z.object({
          isLocked: z
            .boolean()
            .meta({ description: 'API trading function is locked or not', examples: [false] }),
          plannedRecoverTime: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description: 'If API trading function is locked, this is the planned recover time',
              examples: [0],
            }),
          triggerCondition: z.object({
            GCR: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'Number of GTC orders', examples: [150] }),
            IFER: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'Number of FOK/IOC orders', examples: [150] }),
            UFR: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'Number of orders', examples: [300] }),
          }),
          indicators: z
            .object({
              BTCUSDT: z.array(
                z.object({
                  i: z.string().meta({ description: 'Unfilled Ratio (UFR)', examples: ['UFR'] }),
                  c: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ description: 'Count of all orders', examples: [20] }),
                  v: z.float32().meta({ description: 'Current UFR value', examples: [0.05] }),
                  t: z.float32().meta({ description: 'Trigger UFR value', examples: [0.99] }),
                }),
              ),
            })
            .meta({ description: 'The indicators updated every 30 seconds' }),
          updateTime: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ examples: [1547630471725] }),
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
      z.object({
        accountType: z.enum(['SPOT', 'MARGIN']).exactOptional(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        total: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Total counts of exchange', examples: [8] }),
        userAssetDribblets: z.array(
          z.object({
            operateTime: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [1615985535000] }),
            totalTransferedAmount: z
              .string()
              .meta({
                description: 'Total transfered BNB amount for this exchange.',
                examples: ['0.00132256'],
              }),
            totalServiceChargeAmount: z
              .string()
              .meta({
                description: 'Total service charge amount for this exchange.',
                examples: ['0.00002699'],
              }),
            transId: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [45178372831] }),
            userAssetDribbletDetails: z.array(
              z.object({
                transId: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ examples: [4359321] }),
                serviceChargeAmount: z.string().meta({ examples: ['0.000009'] }),
                amount: z.string().meta({ examples: ['0.0009'] }),
                operateTime: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ examples: [1615985535000] }),
                transferedAmount: z.string().meta({ examples: ['0.000441'] }),
                fromAsset: z.string().meta({ examples: ['USDT'] }),
              }),
            ),
          }),
        ),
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
      z.object({
        accountType: z.enum(['SPOT', 'MARGIN']).exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        details: z.array(
          z.object({
            asset: z.string().meta({ examples: ['ADA'] }),
            assetFullName: z.string().meta({ examples: ['ADA'] }),
            amountFree: z.string().meta({ description: 'Convertible amount', examples: ['6.21'] }),
            toBTC: z.string().meta({ description: 'BTC amount', examples: ['0.00016848'] }),
            toBNB: z
              .string()
              .meta({
                description: 'BNB amount(Not deducted commission fee',
                examples: ['0.01777302'],
              }),
            toBNBOffExchange: z
              .string()
              .meta({
                description: 'BNB amount(Deducted commission fee',
                examples: ['0.01741756'],
              }),
            exchange: z.string().meta({ description: 'Commission fee', examples: ['0.00035546'] }),
          }),
        ),
        totalTransferBtc: z.string().meta({ examples: ['0.00016848'] }),
        totalTransferBNB: z.string().meta({ examples: ['0.01777302'] }),
        dribbletPercentage: z.string().meta({ description: 'Commission fee', examples: ['0.02'] }),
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
      z.object({
        asset: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        accountType: z.enum(['SPOT', 'MARGIN']).exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        totalServiceCharge: z.string().meta({ examples: ['0.02102542'] }),
        totalTransfered: z.string().meta({ examples: ['1.05127099'] }),
        transferResult: z.array(
          z.object({
            amount: z.string().meta({ examples: ['0.03000000'] }),
            fromAsset: z.string().meta({ examples: ['ETH'] }),
            operateTime: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [1563368549307] }),
            serviceChargeAmount: z.string().meta({ examples: ['0.00500000'] }),
            tranId: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [2970932918] }),
            transferedAmount: z.string().meta({ examples: ['0.25000000'] }),
          }),
        ),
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
      z.object({
        asset: z
          .string()
          .meta({ examples: ['BNB'] })
          .exactOptional(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().max(500),
          )
          .default(20)
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        rows: z.array(
          z.object({
            id: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [242006910] }),
            amount: z.string().meta({ examples: ['10.00000000'] }),
            asset: z.string().meta({ examples: ['BHFT'] }),
            divTime: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [1563189166000] }),
            enInfo: z.string().meta({ examples: ['BHFT distribution'] }),
            tranId: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [2968885920] }),
          }),
        ),
        total: z.int32().meta({ examples: [1] }),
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
      z.object({
        asset: z
          .string()
          .meta({ examples: ['BNB'] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        CTR: z.object({
          minWithdrawAmount: z.string().meta({ examples: ['70.00000000'] }),
          depositStatus: z
            .boolean()
            .meta({
              description: "deposit status (false if ALL of networks' are false)",
              examples: [false],
            }),
          withdrawFee: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ examples: [35] }),
          withdrawStatus: z
            .boolean()
            .meta({ description: "withdrawStatus status (false if ALL of networks' are false)" }),
          depositTip: z.string().meta({ examples: ['Delisted, Deposit Suspended'] }),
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
      z.object({
        symbol: z
          .string()
          .meta({ examples: ['BNBUSDT'] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.array(
        z.object({
          symbol: z.string().meta({ examples: ['ADABNB'] }),
          makerCommission: z.string().meta({ examples: ['0.001'] }),
          takerCommission: z.string().meta({ examples: ['0.001'] }),
        }),
      ),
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
      z.object({
        type: z
          .enum([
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
          ])
          .meta({ examples: ['MAIN_C2C'] }),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        current: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [100] })
          .exactOptional(),
        fromSymbol: z
          .string()
          .meta({ examples: ['BNBUSDT'] })
          .exactOptional(),
        toSymbol: z
          .string()
          .meta({ examples: ['BNBUSDT'] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        total: z.int32().meta({ examples: [1] }),
        rows: z.array(
          z.object({
            asset: z.string().meta({ examples: ['USDT'] }),
            amount: z.string().meta({ examples: ['1'] }),
            type: z.string().meta({ examples: ['MAIN_UMFUTUR'] }),
            status: z.string().meta({ examples: ['CONFIRMED'] }),
            tranId: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [11415955596] }),
            timestamp: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [1544433328000] }),
          }),
        ),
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
      z.object({
        type: z
          .enum([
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
          ])
          .meta({ examples: ['MAIN_C2C'] }),
        asset: z.string().meta({ examples: ['BTC'] }),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: ['1.01'] }),
        fromSymbol: z
          .string()
          .meta({ examples: ['BNBUSDT'] })
          .exactOptional(),
        toSymbol: z
          .string()
          .meta({ examples: ['BNBUSDT'] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        tranId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [13526853623] }),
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
      z.object({
        asset: z
          .string()
          .meta({ examples: ['BNB'] })
          .exactOptional(),
        needBtcValuation: z.enum(['true', 'false']).exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.array(
        z.object({
          asset: z.string().meta({ examples: ['USDT'] }),
          free: z.string().meta({ examples: ['1'] }),
          locked: z.string().meta({ examples: ['0'] }),
          freeze: z.string().meta({ examples: ['0'] }),
          withdrawing: z.string().meta({ examples: ['0'] }),
          btcValuation: z.string().meta({ examples: ['0.00000091'] }),
        }),
      ),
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
      z.object({
        asset: z
          .string()
          .meta({ examples: ['BNB'] })
          .exactOptional(),
        needBtcValuation: z.enum(['true', 'false']).exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.array(
        z.object({
          asset: z.string().meta({ examples: ['AVAX'] }),
          free: z.string().meta({ examples: ['1'] }),
          locked: z.string().meta({ examples: ['0'] }),
          freeze: z.string().meta({ examples: ['0'] }),
          withdrawing: z.string().meta({ examples: ['0'] }),
          ipoable: z.string().meta({ examples: ['0'] }),
          btcValuation: z.string().meta({ examples: ['0'] }),
        }),
      ),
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
      z.object({
        clientTranId: z.string(),
        asset: z.string().meta({ examples: ['BTC'] }),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: ['1.01'] }),
        targetAsset: z.string().meta({ examples: ['BNB'] }),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        tranId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [118263407119] }),
        status: z.string().meta({ examples: ['S'] }),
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
      z.object({
        tranId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [118263615991] })
          .exactOptional(),
        asset: z
          .string()
          .meta({ examples: ['BTC'] })
          .exactOptional(),
        startTime: z.coerce.bigint().pipe(z.int64()),
        endTime: z.coerce.bigint().pipe(z.int64()),
        accountType: z.enum(['MAIN', 'CARD']).exactOptional(),
        current: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [100] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        total: z.int32().meta({ examples: [1] }),
        rows: z.array(
          z.object({
            tranId: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [118263407119] }),
            type: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [244] }),
            time: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [1664442078000] }),
            deductedAsset: z.string().meta({ examples: ['BUSD'] }),
            deductedAmount: z.string().meta({ examples: ['1'] }),
            targetAsset: z.string().meta({ examples: ['USDC'] }),
            targetAmount: z.string().meta({ examples: ['1'] }),
            status: z.string().meta({ examples: ['S'] }),
            accountType: z.string().meta({ examples: ['MAIN'] }),
          }),
        ),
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
      z.object({
        tranId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [118263615991] })
          .exactOptional(),
        clientTranId: z.string().exactOptional(),
        asset: z
          .string()
          .meta({ examples: ['BTC'] })
          .exactOptional(),
        startTime: z.coerce.bigint().pipe(z.int64()),
        endTime: z.coerce.bigint().pipe(z.int64()),
        current: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [100] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        total: z.int32().meta({ examples: [1] }),
        rows: z.array(
          z.object({
            createTime: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [1667880112000] }),
            tranId: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [121230610120] }),
            type: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [248] }),
            asset: z.string().meta({ examples: ['USDT'] }),
            amount: z.string().meta({ examples: ['1'] }),
            status: z.string().meta({ examples: ['S'] }),
          }),
        ),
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
      z.object({
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        ipRestrict: z.boolean().meta({ examples: [false] }),
        createTime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1623840271000] }),
        enableInternalTransfer: z
          .boolean()
          .meta({
            description:
              'This option authorizes this key to transfer funds between your master account and your sub account instantly',
          }),
        enableFutures: z
          .boolean()
          .meta({
            description:
              'API Key created before your futures account opened does not support futures API service',
            examples: [false],
          }),
        enablePortfolioMarginTrading: z
          .boolean()
          .meta({
            description:
              'API Key created before your activate portfolio margin does not support portfolio margin API service',
            examples: [false],
          })
          .exactOptional(),
        enableVanillaOptions: z
          .boolean()
          .meta({
            description: 'Authorizes this key to Vanilla options trading',
            examples: [false],
          }),
        permitsUniversalTransfer: z
          .boolean()
          .meta({
            description:
              "Authorizes this key to be used for a dedicated universal transfer API to transfer multiple supported currencies. Each business's own transfer API rights are not affected by this authorization",
          }),
        enableReading: z.boolean().meta({ examples: [true] }),
        enableSpotAndMarginTrading: z.boolean().meta({ examples: [false] }),
        enableWithdrawals: z
          .boolean()
          .meta({
            description:
              'This option allows you to withdraw via API. You must apply the IP Access Restriction filter in order to enable withdrawals',
            examples: [false],
          }),
        enableMargin: z
          .boolean()
          .meta({
            description:
              'This option can be adjusted after the Cross Margin account transfer is completed',
            examples: [false],
          }),
        tradingAuthorityExpirationTime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'Expiration time for spot and margin trading permission',
            examples: [1628985600000],
          }),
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
      z.object({
        convertEnabled: z.boolean(),
        coins: z.array(z.string().meta({ examples: ['USDC'] })),
        exchangeRates: z.object({
          USDC: z.string().meta({ examples: ['1'] }),
          TUSD: z.string().meta({ examples: ['1'] }),
          USDP: z.string().meta({ examples: ['1'] }),
        }),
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
    .input(z.object({ coin: z.string(), enable: z.stringbool() }))
    .output(z.object({})),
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
      z.object({
        subAccountString: z.string(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({ email: z.string().meta({ examples: ['addsdd_virtual@aasaixwqnoemail.com'] }) }),
    ),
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
      z.object({
        email: z.string().exactOptional(),
        isFreeze: z.enum(['true', 'false']).exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        subAccounts: z.array(
          z.object({
            email: z.string().meta({ examples: ['testsub@gmail.com'] }),
            isFreeze: z.boolean().meta({ examples: [false] }),
            createTime: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [1544433328000] }),
            isManagedSubAccount: z.boolean().meta({ examples: [false] }),
            isAssetManagementSubAccount: z.boolean().meta({ examples: [false] }),
          }),
        ),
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
      z.object({
        fromEmail: z.string().exactOptional(),
        toEmail: z.string().exactOptional(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.array(
        z.object({
          from: z.string().meta({ examples: ['aaa@test.com'] }),
          to: z.string().meta({ examples: ['bbb@test.com'] }),
          asset: z.string().meta({ examples: ['BTC'] }),
          qty: z.string().meta({ examples: [10] }),
          status: z.string().meta({ examples: ['SUCCESS'] }),
          tranId: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ examples: [6489943656] }),
          time: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ examples: [1544433328000] }),
        }),
      ),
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
      z.object({
        email: z.string(),
        futuresType: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [2] }),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        success: z.boolean(),
        futuresType: z.int32().meta({ examples: [2] }),
        transfers: z.array(
          z.object({
            from: z.string().meta({ examples: ['aaa@test.com'] }),
            to: z.string().meta({ examples: ['bbb@test.com'] }),
            asset: z.string().meta({ examples: ['BTC'] }),
            qty: z.string().meta({ examples: ['1'] }),
            tranId: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [11897001102] }),
            time: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [1544433328000] }),
          }),
        ),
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
      z.object({
        fromEmail: z.string(),
        toEmail: z.string(),
        futuresType: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [2] }),
        asset: z.string().meta({ examples: ['BTC'] }),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: ['1.01'] }),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({ success: z.boolean(), txnId: z.string().meta({ examples: ['2934662589'] }) }),
    ),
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
      z.object({
        email: z.string(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        balances: z.array(
          z.object({
            asset: z.string().meta({ examples: ['ADA'] }),
            free: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [10000] }),
            locked: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [0] }),
          }),
        ),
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
      z.object({
        email: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        totalCount: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1] }),
        masterAccountTotalAsset: z.string().meta({ examples: ['0.23231201'] }),
        spotSubUserAssetBtcVoList: z.array(
          z.object({
            email: z.string().meta({ examples: ['sub123@test.com'] }),
            totalAsset: z.string().meta({ examples: ['9999.00000000'] }),
          }),
        ),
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
      z.object({
        email: z.string(),
        coin: z.string().meta({ examples: ['BNB'] }),
        network: z
          .string()
          .meta({ examples: ['BTC'] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        address: z.string().meta({ examples: ['TDunhSa7jkTNuKrusUTU1MUHtqXoBPKETV'] }),
        coin: z.string().meta({ examples: ['USDT'] }),
        tag: z.string().meta({ examples: [''] }),
        url: z
          .string()
          .meta({
            examples: ['https://tronscan.org/#/address/TDunhSa7jkTNuKrusUTU1MUHtqXoBPKETV'],
          }),
      }),
    ),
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
      z.object({
        email: z.string(),
        coin: z
          .string()
          .meta({ examples: ['BNB'] })
          .exactOptional(),
        status: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.array(
        z.object({
          amount: z.string().meta({ examples: ['0.00999800'] }),
          coin: z.string().meta({ examples: ['PAXG'] }),
          network: z.string().meta({ examples: ['ETH'] }),
          status: z.int32().meta({ examples: [1] }),
          address: z.string().meta({ examples: ['0x788cabe9236ce061e5a892e1a59395a81fc8d62c'] }),
          addressTag: z.string().meta({ examples: [''] }),
          txId: z
            .string()
            .meta({
              examples: ['0xaad4654a3234aa6118af9b4b335f5ae81c360b2394721c019b5d1e75328b09f3'],
            }),
          insertTime: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ examples: [1599621997000] }),
          transferType: z.int32().meta({ examples: [0] }),
          confirmTimes: z.string().meta({ examples: ['12/12'] }),
        }),
      ),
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
      z.object({
        depositId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        txId: z.string().exactOptional(),
        subAccountId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        subUserId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        code: z.string().meta({ examples: ['000000'] }),
        message: z.string().meta({ examples: ['success'] }),
        data: z.boolean().meta({ examples: [true] }),
        success: z.boolean().meta({ examples: [true] }),
      }),
    ),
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
      z.object({
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.array(
        z.object({
          activate: z.boolean().meta({ examples: [true] }),
          balance: z.string().meta({ examples: ['0'] }),
          walletName: z.string().meta({ examples: ['Spot'] }),
        }),
      ),
    ),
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
      z.object({
        email: z.string().meta({ examples: ['alice@test.com'] }),
        startTime: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [1695205406000] }),
        endTime: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [1695205396000] }),
        type: z
          .string()
          .meta({ examples: ['Delegate'] })
          .exactOptional(),
        asset: z.string().meta({ examples: ['BTC'] }),
        current: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [100] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        total: z.int().meta({ examples: [3316] }),
        rows: z.array(
          z.object({
            clientTranId: z.string().meta({ examples: ['293915932290879488'] }),
            transferType: z.string().meta({ examples: ['Undelegate'] }),
            asset: z.string().meta({ examples: ['ETH'] }),
            amount: z.string().meta({ examples: ['1'] }),
            time: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [1695205406000] }),
          }),
        ),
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
      z.object({
        coin: z.string().meta({ examples: ['BTC'] }),
        network: z
          .string()
          .meta({ examples: ['BTC'] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.array(
        z.object({
          coin: z.string().meta({ examples: ['ETH'] }),
          address: z.string().meta({ examples: ['0xD316E95Fd9E8E237Cb11f8200Babbc5D8D177BA4'] }),
          isDefault: z.int32().meta({ examples: [1] }),
        }),
      ),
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
      z.object({
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.array(
        z.object({
          delistTime: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ examples: [1686161202000] }),
          symbol: z.array(z.string()).meta({ examples: [['ADAUSDT', 'BNBUSDT']] }),
        }),
      ),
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
      z.array(
        z.object({
          address: z.string().meta({ examples: ['0xD316E95Fd9E8E237Cb11f8200Babbc5D8D177BA4'] }),
          addressTag: z.string().meta({ examples: ['101764890'] }),
          coin: z.string().meta({ examples: ['BNB'] }),
          name: z.string().meta({ examples: [''] }),
          network: z.string().meta({ examples: ['BNB'] }),
          origin: z.string().meta({ examples: [''] }),
          originType: z.string().meta({ examples: [''] }),
          whiteStatus: z.boolean().meta({ examples: [true] }),
        }),
      ),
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
      z.object({
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        vipLevel: z.int32().meta({ examples: [0] }),
        isMarginEnabled: z
          .boolean()
          .meta({ description: 'true or false for margin.', examples: [true] }),
        isFutureEnabled: z
          .boolean()
          .meta({ description: 'true or false for futures.', examples: [true] }),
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
      z.object({
        email: z.string().exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.array(
        z.object({
          email: z.string().meta({ examples: ['123@test.com'] }),
          isSubUserEnabled: z.boolean(),
          isUserActive: z.boolean(),
          insertTime: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'sub account create time', examples: [1570791523523] }),
          isMarginEnabled: z.boolean(),
          isFutureEnabled: z.boolean(),
          mobile: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'user mobile number', examples: [1570791523523] }),
        }),
      ),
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
      z.object({
        email: z.string(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        email: z.string().meta({ examples: ['123@test.com'] }),
        isMarginEnabled: z.boolean(),
      }),
    ),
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
      z.object({
        email: z.string(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        email: z.string().meta({ examples: ['123@test.com'] }),
        marginLevel: z.string().meta({ examples: ['11.64405625'] }),
        totalAssetOfBtc: z.string().meta({ examples: ['6.82728457'] }),
        totalLiabilityOfBtc: z.string().meta({ examples: ['0.58633215'] }),
        totalNetAssetOfBtc: z.string().meta({ examples: ['6.24095242'] }),
        marginTradeCoeffVo: z.object({
          forceLiquidationBar: z
            .string()
            .meta({ description: 'Liquidation margin ratio', examples: ['1.10000000'] }),
          marginCallBar: z
            .string()
            .meta({ description: 'Margin call margin ratio', examples: ['1.50000000'] }),
          normalBar: z
            .string()
            .meta({ description: 'Initial margin ratio', examples: ['2.00000000'] }),
        }),
        marginUserAssetVoList: z.array(
          z.object({
            asset: z.string().meta({ examples: ['BTC'] }),
            borrowed: z.string().meta({ examples: ['0.00000000'] }),
            free: z.string().meta({ examples: ['0.00499500'] }),
            interest: z.string().meta({ examples: ['0.00000000'] }),
            locked: z.string().meta({ examples: ['0.00000000'] }),
            netAsset: z.string().meta({ examples: ['0.00499500'] }),
          }),
        ),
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
      z.object({
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        totalAssetOfBtc: z.string().meta({ examples: ['4.33333333'] }),
        totalLiabilityOfBtc: z.string().meta({ examples: ['2.11111112'] }),
        totalNetAssetOfBtc: z.string().meta({ examples: ['2.22222221'] }),
        subAccountList: z.array(
          z.object({
            email: z.string().meta({ examples: ['123@test.com'] }),
            totalAssetOfBtc: z.string().meta({ examples: ['2.11111111'] }),
            totalLiabilityOfBtc: z.string().meta({ examples: ['1.11111111'] }),
            totalNetAssetOfBtc: z.string().meta({ examples: ['1.00000000'] }),
          }),
        ),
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
      z.object({
        email: z.string(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        email: z.string().meta({ examples: ['123@test.com'] }),
        isFuturesEnabled: z.boolean(),
      }),
    ),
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
      z.object({
        email: z.string().meta({ examples: ['alice@test.com'] }),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        email: z.string().meta({ examples: ['abc@test.com'] }),
        asset: z.string().meta({ examples: ['USDT'] }),
        assets: z.array(
          z.object({
            asset: z.string().meta({ examples: ['USDT'] }),
            initialMargin: z.string().meta({ examples: ['0.00000000'] }),
            maintenanceMargin: z.string().meta({ examples: ['0.00000000'] }),
            marginBalance: z.string().meta({ examples: ['0.88308000'] }),
            maxWithdrawAmount: z.string().meta({ examples: ['0.88308000'] }),
            openOrderInitialMargin: z.string().meta({ examples: ['0.00000000'] }),
            positionInitialMargin: z.string().meta({ examples: ['0.00000000'] }),
            unrealizedProfit: z.string().meta({ examples: ['0.00000000'] }),
            walletBalance: z.string().meta({ examples: ['0.88308000'] }),
          }),
        ),
        canDeposit: z.boolean(),
        canTrade: z.boolean(),
        canWithdraw: z.boolean(),
        feeTier: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [2] }),
        maxWithdrawAmount: z.string().meta({ examples: ['0.88308000'] }),
        totalInitialMargin: z.string().meta({ examples: ['0.00000000'] }),
        totalMaintenanceMargin: z.string().meta({ examples: ['0.00000000'] }),
        totalMarginBalance: z.string().meta({ examples: ['0.88308000'] }),
        totalOpenOrderInitialMargin: z.string().meta({ examples: ['0.00000000'] }),
        totalPositionInitialMargin: z.string().meta({ examples: ['0.00000000'] }),
        totalUnrealizedProfit: z.string().meta({ examples: ['0.00000000'] }),
        totalWalletBalance: z.string().meta({ examples: ['0.88308000'] }),
        updateTime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1576756674610] }),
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
      z.object({
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        totalInitialMargin: z.string().meta({ examples: ['9.83137400'] }),
        totalMaintenanceMargin: z.string().meta({ examples: ['0.41568700'] }),
        totalMarginBalance: z.string().meta({ examples: ['23.03235621'] }),
        totalOpenOrderInitialMargin: z.string().meta({ examples: ['9.00000000'] }),
        totalPositionInitialMargin: z.string().meta({ examples: ['0.83137400'] }),
        totalUnrealizedProfit: z.string().meta({ examples: ['0.03219710'] }),
        totalWalletBalance: z.string().meta({ examples: ['22.15879444'] }),
        asset: z.string().meta({ examples: ['USD'] }),
        subAccountList: z.array(
          z.object({
            email: z.string().meta({ examples: ['123@test.com'] }),
            totalInitialMargin: z.string().meta({ examples: ['9.00000000'] }),
            totalMaintenanceMargin: z.string().meta({ examples: ['0.00000000'] }),
            totalMarginBalance: z.string().meta({ examples: ['22.12659734'] }),
            totalOpenOrderInitialMargin: z.string().meta({ examples: ['9.00000000'] }),
            totalPositionInitialMargin: z.string().meta({ examples: ['0.00000000'] }),
            totalUnrealizedProfit: z.string().meta({ examples: ['0.00000000'] }),
            totalWalletBalance: z.string().meta({ examples: ['22.12659734'] }),
            asset: z.string().meta({ examples: ['USD'] }),
          }),
        ),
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
      z.object({
        email: z.string(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.array(
        z.object({
          entryPrice: z.string().meta({ examples: ['9975.12000'] }),
          leverage: z.string().meta({ description: 'current initial leverage', examples: ['50'] }),
          maxNotional: z
            .string()
            .meta({
              description: 'notional value limit of current initial leverage',
              examples: ['1000000'],
            }),
          liquidationPrice: z.string().meta({ examples: ['7963.54'] }),
          markPrice: z.string().meta({ examples: ['9973.50770517'] }),
          positionAmount: z.string().meta({ examples: ['0.010'] }),
          symbol: z.string().meta({ examples: ['BTCUSDT'] }),
          unrealizedProfit: z.string().meta({ examples: ['-0.01612295'] }),
        }),
      ),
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
      z.object({
        email: z.string(),
        asset: z.string().meta({ examples: ['BTC'] }),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: ['1.01'] }),
        type: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(4),
        ),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(z.object({ txnId: z.string().meta({ examples: ['2966662589'] }) })),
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
      z.object({
        email: z.string(),
        asset: z.string().meta({ examples: ['BTC'] }),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: ['1.01'] }),
        type: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(2),
        ),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(z.object({ txnId: z.string().meta({ examples: ['2966662589'] }) })),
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
      z.object({
        toEmail: z.string(),
        asset: z.string().meta({ examples: ['BTC'] }),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: ['1.01'] }),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(z.object({ txnId: z.string().meta({ examples: ['2966662589'] }) })),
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
      z.object({
        asset: z.string().meta({ examples: ['BTC'] }),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: ['1.01'] }),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(z.object({ txnId: z.string().meta({ examples: ['2966662589'] }) })),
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
      z.object({
        asset: z
          .string()
          .meta({ examples: ['BNB'] })
          .exactOptional(),
        type: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [5] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.array(
        z.object({
          counterParty: z.string().meta({ examples: ['master'] }),
          email: z.string().meta({ examples: ['master@test.com'] }),
          type: z
            .int32()
            .meta({ description: '1 for transfer in, 2 for transfer out', examples: [1] }),
          asset: z.string().meta({ examples: ['BTC'] }),
          qty: z.string().meta({ examples: ['1'] }),
          fromAccountType: z.string().meta({ examples: ['SPOT'] }),
          toAccountType: z.string().meta({ examples: ['SPOT'] }),
          status: z.string().meta({ examples: ['SUCCESS'] }),
          tranId: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ examples: [11798835829] }),
          time: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ examples: [1544433325000] }),
        }),
      ),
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
      z.object({
        fromEmail: z.string().exactOptional(),
        toEmail: z.string().exactOptional(),
        clientTranId: z.string().exactOptional(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.array(
        z.object({
          tranId: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ examples: [11945860693] }),
          fromEmail: z.string().meta({ examples: ['master@test.com'] }),
          toEmail: z.string().meta({ examples: ['subaccount1@test.com'] }),
          asset: z.string().meta({ examples: ['BTC'] }),
          amount: z.string().meta({ examples: ['0.1'] }),
          fromAccountType: z.string().meta({ examples: ['SPOT'] }),
          toAccountType: z.string().meta({ examples: ['COIN_FUTURE'] }),
          status: z.string().meta({ examples: ['SUCCESS'] }),
          createTimeStamp: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ examples: [1544433325000] }),
          clientTranId: z.string().meta({ examples: ['11945860694'] }),
        }),
      ),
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
      z.object({
        fromEmail: z.string().exactOptional(),
        toEmail: z.string().exactOptional(),
        fromAccountType: z.enum([
          'SPOT',
          'USDT_FUTURE',
          'COIN_FUTURE',
          'MARGIN',
          'ISOLATED_MARGIN',
        ]),
        toAccountType: z.enum(['SPOT', 'USDT_FUTURE', 'COIN_FUTURE', 'MARGIN', 'ISOLATED_MARGIN']),
        clientTranId: z.string().exactOptional(),
        symbol: z
          .string()
          .meta({ examples: ['BNBUSDT'] })
          .exactOptional(),
        asset: z.string().meta({ examples: ['BTC'] }),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: ['1.01'] }),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        tranId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [11945860693] }),
        clientTranId: z.string().meta({ examples: ['11945860694'] }),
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
      z.object({
        email: z.string(),
        futuresType: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] }),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(z.xor([SubAccountUSDTFuturesDetailsSchema, SubAccountCOINFuturesDetailsSchema])),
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
      z.object({
        futuresType: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] }),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(z.xor([SubAccountUSDTFuturesSummarySchema, SubAccountCOINFuturesSummarySchema])),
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
      z.object({
        email: z.string(),
        futuresType: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] }),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.xor([SubAccountUSDTFuturesPositionRiskSchema, SubAccountCOINFuturesPositionRiskSchema]),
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
      z.object({
        email: z.string(),
        enableBlvt: z.stringbool(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({ email: z.string().meta({ examples: ['123@test.com'] }), enableBlvt: z.boolean() }),
    ),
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
      z.object({
        toEmail: z.string(),
        asset: z.string().meta({ examples: ['BTC'] }),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: ['1.01'] }),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        tranId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [66157362489] }),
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
      z.object({
        email: z.string(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.array(
        z.object({
          coin: z.string().meta({ examples: ['INJ'] }),
          name: z.string().meta({ examples: ['Injective Protocol'] }),
          totalBalance: z.string().meta({ examples: ['0'] }),
          availableBalance: z.string().meta({ examples: ['0'] }),
          inOrder: z.string().meta({ examples: ['0'] }),
          btcValue: z.string().meta({ examples: ['0'] }),
        }),
      ),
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
      z.object({
        fromEmail: z.string(),
        asset: z.string().meta({ examples: ['BTC'] }),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: ['1.01'] }),
        transferDate: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        tranId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [66157362489] }),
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
      z.object({
        email: z.string(),
        type: z.string().meta({ examples: ['SPOT'] }),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        code: z.int32().meta({ examples: [200] }),
        msg: z.string().meta({ examples: [''] }),
        snapshotVos: z.array(
          z.object({
            data: z.object({
              balances: z.array(
                z.object({
                  asset: z.string().meta({ examples: ['BTC'] }),
                  free: z.string().meta({ examples: ['0.09905021'] }),
                  locked: z.string().meta({ examples: ['0.00000000'] }),
                }),
              ),
              totalAssetOfBtc: z.string().meta({ examples: ['0.09942700'] }),
            }),
            type: z.string().meta({ examples: ['spot'] }),
            updateTime: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [1576281599000] }),
          }),
        ),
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
      z.object({
        email: z.string(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [5] })
          .exactOptional(),
        transfers: z
          .string()
          .meta({ examples: ['FROM'] })
          .exactOptional(),
        transferFunctionAccountType: z
          .string()
          .meta({ examples: ['SPOT'] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        count: z.int32().meta({ examples: [2] }),
        managerSubTransferHistoryVos: z.array(
          z.object({
            fromEmail: z.string().meta({ examples: ['test_0_virtual@kq3kno9imanagedsub.com'] }),
            fromAccountType: z.string().meta({ examples: ['SPOT'] }),
            toEmail: z.string().meta({ examples: ['wdywl0lddakh@test.com'] }),
            toAccountType: z.string().meta({ examples: ['SPOT'] }),
            asset: z.string().meta({ examples: ['BNB'] }),
            amount: z.string().meta({ examples: ['0.01'] }),
            scheduledData: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [1626144956000] }),
            createTime: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [1626144956000] }),
            status: z.string().meta({ examples: ['SUCCESS'] }),
            tranId: z.int().meta({ examples: [91077779] }),
          }),
        ),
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
      z.object({
        email: z.string(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [5] })
          .exactOptional(),
        transfers: z
          .string()
          .meta({ examples: ['FROM'] })
          .exactOptional(),
        transferFunctionAccountType: z
          .string()
          .meta({ examples: ['SPOT'] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        count: z.int32().meta({ examples: [2] }),
        managerSubTransferHistoryVos: z.array(
          z.object({
            fromEmail: z.string().meta({ examples: ['test_0_virtual@kq3kno9imanagedsub.com'] }),
            fromAccountType: z.string().meta({ examples: ['SPOT'] }),
            toEmail: z.string().meta({ examples: ['wdywl0lddakh@test.com'] }),
            toAccountType: z.string().meta({ examples: ['SPOT'] }),
            asset: z.string().meta({ examples: ['BNB'] }),
            amount: z.string().meta({ examples: ['0.01'] }),
            scheduledData: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [1626144956000] }),
            createTime: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [1626144956000] }),
            status: z.string().meta({ examples: ['SUCCESS'] }),
            tranId: z.int().meta({ examples: [91077779] }),
          }),
        ),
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
      z.object({
        email: z.string(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        code: z.int32().meta({ examples: [200] }),
        message: z.string().meta({ examples: ['OK'] }),
        snapshotVos: z.array(
          z.object({
            type: z.string().meta({ examples: ['FUTURES'] }),
            updateTime: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [1626400907000] }),
            data: z.object({
              assets: z.array(
                z.object({
                  asset: z.string().meta({ examples: ['USDT'] }),
                  marginBalance: z.float32().meta({ examples: [100] }),
                  walletBalance: z.float32().meta({ examples: [100] }),
                }),
              ),
              position: z.array(
                z.object({
                  symbol: z.string().meta({ examples: ['BTCUSDT'] }),
                  entryPrice: z.float32().meta({ examples: [17000] }),
                  markPrice: z.float32().meta({ examples: [17000] }),
                  positionAmt: z.float32().meta({ examples: [0.1] }),
                }),
              ),
            }),
          }),
        ),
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
      z.object({
        email: z.string(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        marginLevel: z.string().meta({ examples: ['999'] }),
        totalAssetOfBtc: z.string().meta({ examples: ['0'] }),
        totalLiabilityOfBtc: z.string().meta({ examples: ['0'] }),
        totalNetAssetOfBtc: z.string().meta({ examples: ['0'] }),
        userAssets: z.array(
          z.object({
            asset: z.string().meta({ examples: ['BTC'] }),
            borrowed: z.string().meta({ examples: ['0'] }),
            free: z.string().meta({ examples: ['0'] }),
            interest: z.string().meta({ examples: ['0'] }),
            locked: z.string().meta({ examples: ['0'] }),
            netAsset: z.string().meta({ examples: ['0'] }),
          }),
        ),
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
      z.object({
        email: z.string(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [5] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        total: z.int().meta({ examples: [3] }),
        managerSubUserInfoVoList: z.array(
          z.object({
            rootUserId: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [1000138475670] }),
            managersubUserId: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [1000137842513] }),
            bindParentUserId: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [1000138475669] }),
            email: z
              .string()
              .meta({ examples: ['test_0_virtual@kq3kno9imanagedsub.com'] })
              .exactOptional(),
            insertTimeStamp: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [1678435149000] }),
            bindParentEmail: z.string().meta({ examples: ['wdyw8xsh8pey@test.com'] }),
            isSubUserEnabled: z.boolean().meta({ examples: [true] }),
            isUserActive: z.boolean().meta({ examples: [true] }),
            isMarginEnabled: z.boolean().meta({ examples: [true] }),
            isFutureEnabled: z.boolean().meta({ examples: [true] }),
            isSignedLVTRiskAgreement: z.boolean().meta({ examples: [true] }),
          }),
        ),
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
      z.object({
        email: z.string(),
        coin: z.string().meta({ examples: ['BNB'] }),
        network: z
          .string()
          .meta({ examples: ['BTC'] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        coin: z.string().meta({ examples: ['USDT'] }),
        address: z.string().meta({ examples: ['0x206c22d833bb0bb2102da6b7c7d4c3eb14bcf73d'] }),
        tag: z.string(),
        url: z
          .string()
          .meta({
            examples: ['https://etherscan.io/address/0x206c22d833bb0bb2102da6b7c7d4c3eb14bcf73d'],
          }),
      }),
    ),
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
      z.object({
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [5] })
          .exactOptional(),
        transfers: z.enum(['FROM', 'TO']),
        transferFunctionAccountType: z.enum([
          'SPOT',
          'MARGIN',
          'ISOLATED_MARGIN',
          'USDT_FUTURE',
          'COIN_FUTURE',
        ]),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        count: z.int().meta({ examples: [2] }),
        managerSubTransferHistoryVos: z.array(
          z.object({
            fromEmail: z.string().meta({ examples: ['test_0_virtual@kq3kno9imanagedsub.com'] }),
            fromAccountType: z.string().meta({ examples: ['SPOT'] }),
            toEmail: z.string().meta({ examples: ['wdywl0lddakh@test.com'] }),
            toAccountType: z.string().meta({ examples: ['SPOT'] }),
            asset: z.string().meta({ examples: ['BNB'] }),
            amount: z.string().meta({ examples: ['0.01'] }),
            scheduledData: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [1679416673000] }),
            createTime: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [1679416673000] }),
            status: z.string().meta({ examples: ['SUCCESS'] }),
            tranId: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [91077779] }),
          }),
        ),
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
      z.object({
        email: z.string(),
        subAccountApiKey: z.string(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        ipRestrict: z.string().meta({ examples: ['true'] }),
        ipList: z.array(z.string()).meta({ examples: [['69.210.67.14', '8.34.21.10']] }),
        updateTime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1636369557189] }),
        apiKey: z
          .string()
          .meta({ examples: ['k5V49ldtn4tszj6W3hystegdfvmGbqDzjmkCtpTvC0G74WhK7yd4rfCTo4lShf'] }),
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
      z.object({
        email: z.string(),
        subAccountApiKey: z.string(),
        ipAddress: z.string().exactOptional(),
        thirdPartyName: z.string().exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        ipRestrict: z.string().meta({ examples: ['true'] }),
        ipList: z.array(z.string()).meta({ examples: [['69.210.67.14', 'thirdPartyName']] }),
        updateTime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1636369557189] }),
        apiKey: z
          .string()
          .meta({ examples: ['k5V49ldtn4tszj6W3hystegdfvmGbqDzjmkCtpTvC0G74WhK7yd4rfCTo4lShf'] }),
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
      z.object({
        email: z.string(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        recent30BtcTotal: z.string().meta({ examples: ['0'] }),
        recent30BtcFuturesTotal: z.string().meta({ examples: ['0'] }),
        recent30BtcMarginTotal: z.string().meta({ examples: ['0'] }),
        recent30BusdTotal: z.string().meta({ examples: ['0'] }),
        recent30BusdFuturesTotal: z.string().meta({ examples: ['0'] }),
        recent30BusdMarginTotal: z.string().meta({ examples: ['0'] }),
        tradeInfoVos: z.array(
          z.object({
            userId: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [1000138138384] })
              .exactOptional(),
            btc: z
              .float32()
              .meta({ examples: [0] })
              .exactOptional(),
            btcFutures: z
              .float32()
              .meta({ examples: [0] })
              .exactOptional(),
            btcMargin: z
              .float32()
              .meta({ examples: [0] })
              .exactOptional(),
            busd: z
              .float32()
              .meta({ examples: [0] })
              .exactOptional(),
            busdFutures: z
              .float32()
              .meta({ examples: [0] })
              .exactOptional(),
            busdMargin: z
              .float32()
              .meta({ examples: [0] })
              .exactOptional(),
            date: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [1676851200000] })
              .exactOptional(),
          }),
        ),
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
      z.object({
        email: z.string(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        email: z.string().meta({ examples: ['alice@test.com'] }),
        isEOptionsEnabled: z.boolean().meta({ examples: [true] }),
      }),
    ),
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
      z.object({
        email: z.string(),
        subAccountApiKey: z.string(),
        status: z.string().meta({ examples: ['1'] }),
        thirdPartyName: z.string().exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        status: z.string().meta({ examples: ['2'] }),
        ipList: z
          .array(z.string())
          .meta({ examples: [['69.210.67.14', '8.34.21.10', 'thirdPartyName']] }),
        updateTime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1636369557189] }),
        apiKey: z
          .string()
          .meta({ examples: ['k5V49ldtn4tszj6W3hystegdfvmGbqDzjmkCtpTvC0G74WhK7yd4rfCTo4lShf'] }),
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
      z.object({
        email: z.string(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        balances: z.array(
          z.object({
            asset: z.string().meta({ examples: ['BNB'] }),
            free: z.string().meta({ examples: ['10000'] }),
            locked: z.string().meta({ examples: ['0'] }),
          }),
        ),
      }),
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
    .output(
      z.object({
        listenKey: z
          .string()
          .meta({ examples: ['pqia91ma19a5s61cv6a81va65sdf19v8a65a1a5s61cv6a81va65sdf19v8a65a1'] }),
      }),
    ),
  putApiV3UserDataStream: oc
    .route({
      method: 'PUT',
      path: '/api/v3/userDataStream',
      tags: ['Stream'],
      summary: 'Ping/Keep-alive a ListenKey (USER_STREAM)',
      description:
        "Keepalive a user data stream to prevent a time out. User data streams will close after 60 minutes. It's recommended to send a ping about every 30 minutes.\n\nWeight: 2",
    })
    .input(
      z.object({
        listenKey: z
          .string()
          .meta({ examples: ['pqia91ma19a5s61cv6a81va65sdf19v8a65a1a5s61cv6a81va65sdf19v8a65a1'] })
          .exactOptional(),
      }),
    )
    .output(z.object({})),
  deleteApiV3UserDataStream: oc
    .route({
      method: 'DELETE',
      path: '/api/v3/userDataStream',
      tags: ['Stream'],
      summary: 'Close a ListenKey (USER_STREAM)',
      description: 'Close out a user data stream.\n\nWeight: 2',
    })
    .input(
      z.object({
        listenKey: z
          .string()
          .meta({ examples: ['pqia91ma19a5s61cv6a81va65sdf19v8a65a1a5s61cv6a81va65sdf19v8a65a1'] })
          .exactOptional(),
      }),
    )
    .output(z.object({})),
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
    .output(
      z.object({
        listenKey: z
          .string()
          .meta({ examples: ['pqia91ma19a5s61cv6a81va65sdf19v8a65a1a5s61cv6a81va65sdf19v8a65a1'] }),
      }),
    ),
  putSapiV1UserDataStream: oc
    .route({
      method: 'PUT',
      path: '/sapi/v1/userDataStream',
      tags: ['Margin Stream'],
      summary: 'Ping/Keep-alive a ListenKey (USER_STREAM)',
      description:
        "Keepalive a user data stream to prevent a time out. User data streams will close after 60 minutes. It's recommended to send a ping about every 30 minutes.\n\nWeight: 1",
    })
    .input(
      z.object({
        listenKey: z
          .string()
          .meta({ examples: ['pqia91ma19a5s61cv6a81va65sdf19v8a65a1a5s61cv6a81va65sdf19v8a65a1'] })
          .exactOptional(),
      }),
    )
    .output(z.object({})),
  deleteSapiV1UserDataStream: oc
    .route({
      method: 'DELETE',
      path: '/sapi/v1/userDataStream',
      tags: ['Margin Stream'],
      summary: 'Close a ListenKey (USER_STREAM)',
      description: 'Close out a user data stream.\n\nWeight: 1',
    })
    .input(
      z.object({
        listenKey: z
          .string()
          .meta({ examples: ['pqia91ma19a5s61cv6a81va65sdf19v8a65a1a5s61cv6a81va65sdf19v8a65a1'] })
          .exactOptional(),
      }),
    )
    .output(z.object({})),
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
    .output(
      z.object({
        listenKey: z
          .string()
          .meta({ examples: ['T3ee22BIYuWqmvne0HNq2A2WsFlEtLhvWCtItw6ffhhdmjifQ2tRbuKkTHhr'] }),
      }),
    ),
  putSapiV1UserDataStreamIsolated: oc
    .route({
      method: 'PUT',
      path: '/sapi/v1/userDataStream/isolated',
      tags: ['Isolated Margin Stream'],
      summary: 'Ping/Keep-alive a Listen Key (USER_STREAM)',
      description:
        "Keepalive a user data stream to prevent a time out. User data streams will close after 60 minutes. It's recommended to send a ping about every 30 minutes.\n\nWeight: 1",
    })
    .input(
      z.object({
        listenKey: z
          .string()
          .meta({ examples: ['pqia91ma19a5s61cv6a81va65sdf19v8a65a1a5s61cv6a81va65sdf19v8a65a1'] })
          .exactOptional(),
      }),
    )
    .output(z.object({})),
  deleteSapiV1UserDataStreamIsolated: oc
    .route({
      method: 'DELETE',
      path: '/sapi/v1/userDataStream/isolated',
      tags: ['Isolated Margin Stream'],
      summary: 'Close a ListenKey (USER_STREAM)',
      description: 'Close out a user data stream.\n\nWeight: 1',
    })
    .input(
      z.object({
        listenKey: z
          .string()
          .meta({ examples: ['pqia91ma19a5s61cv6a81va65sdf19v8a65a1a5s61cv6a81va65sdf19v8a65a1'] })
          .exactOptional(),
      }),
    )
    .output(z.object({})),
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
      z.object({
        transactionType: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0).max(1),
        ),
        beginTime: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [1626144956000] })
          .exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [300] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        code: z.string().meta({ examples: ['000000'] }),
        message: z.string().meta({ examples: ['success'] }),
        data: z.array(
          z.object({
            orderNo: z.string().meta({ examples: ['7d76d611-0568-4f43-afb6-24cac7767365'] }),
            fiatCurrency: z.string().meta({ examples: ['BRL'] }),
            indicatedAmount: z.string().meta({ examples: ['10.00'] }),
            amount: z.string().meta({ examples: ['10.00'] }),
            totalFee: z.string().meta({ examples: ['0.00'] }),
            method: z.string().meta({ examples: ['BankAccount'] }),
            status: z
              .string()
              .meta({
                description:
                  'Processing, Failed, Successful, Finished, Refunding, Refunded, Refund Failed, Order Partial credit Stopped',
                examples: ['Expired'],
              }),
            createTime: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [1626144956000] }),
            updateTime: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [1626400907000] }),
          }),
        ),
        total: z.int32().meta({ examples: [1] }),
        success: z.boolean(),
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
      z.object({
        transactionType: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0).max(1),
        ),
        beginTime: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [1626144956000] })
          .exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [300] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        code: z.string().meta({ examples: ['000000'] }),
        message: z.string().meta({ examples: ['success'] }),
        data: z.array(
          z.object({
            orderNo: z.string().meta({ examples: ['353fca443f06466db0c4dc89f94f027a'] }),
            sourceAmount: z
              .string()
              .meta({ description: 'Fiat trade amount', examples: ['20.00'] }),
            fiatCurrency: z.string().meta({ description: 'Fiat token', examples: ['EUR'] }),
            obtainAmount: z
              .string()
              .meta({ description: 'Crypto trade amount', examples: ['4.462'] }),
            cryptoCurrency: z.string().meta({ description: 'Crypto token', examples: ['LUNA'] }),
            totalFee: z.string().meta({ description: 'Trade fee', examples: ['0.2'] }),
            price: z.string().meta({ examples: ['4.437472'] }),
            status: z
              .string()
              .meta({
                description: 'Processing, Completed, Failed, Refunded',
                examples: ['Failed'],
              }),
            createTime: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [1624529919000] }),
            updateTime: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [1624529919000] }),
          }),
        ),
        total: z.int32().meta({ examples: [1] }),
        success: z.boolean(),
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
      z.object({
        asset: z
          .string()
          .meta({ examples: ['BNB'] })
          .exactOptional(),
        type: z.enum(['ACTIVITY', 'CUSTOMIZED_FIXED']),
        status: z.enum(['ALL', 'SUBSCRIBABLE', 'UNSUBSCRIBABLE']).exactOptional(),
        isSortAsc: z.stringbool().exactOptional(),
        sortBy: z.enum(['START_TIME', 'LOT_SIZE', 'INTEREST_RATE', 'DURATION']).exactOptional(),
        current: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [100] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.array(
        z.object({
          asset: z.string().meta({ examples: ['USDT'] }),
          displayPriority: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ examples: [1] }),
          duration: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ examples: [90] }),
          interestPerLot: z.string().meta({ examples: ['1.35810000'] }),
          interestRate: z.string().meta({ examples: ['0.05510000'] }),
          lotSize: z.string().meta({ examples: ['100.00000000'] }),
          lotsLowLimit: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ examples: [1] }),
          lotsPurchased: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ examples: [74155] }),
          lotsUpLimit: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ examples: [80000] }),
          maxLotsPerUser: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ examples: [2000] }),
          needKyc: z.boolean(),
          projectId: z.string().meta({ examples: ['CUSDT90DAYSS001'] }),
          projectName: z.string().meta({ examples: ['USDT'] }),
          status: z.string().meta({ examples: ['PURCHASING'] }),
          type: z.string().meta({ examples: ['CUSTOMIZED_FIXED'] }),
          withAreaLimitation: z.boolean(),
        }),
      ),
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
      z.object({
        projectId: z.string(),
        lot: z.string(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(z.object({ purchaseId: z.string().meta({ examples: ['18356'] }) })),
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
      z.object({
        asset: z.string().meta({ examples: ['BTC'] }),
        projectId: z.string().exactOptional(),
        status: z.enum(['ALL', 'SUBSCRIBABLE', 'UNSUBSCRIBABLE']).exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.array(
        z.object({
          asset: z.string().meta({ examples: ['USDT'] }),
          canTransfer: z.boolean(),
          createTimestamp: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ examples: [1587010770000] }),
          duration: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ examples: [14] }),
          endTime: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ examples: [1588291200000] }),
          interest: z.string().meta({ examples: ['0.19950000'] }),
          interestRate: z.string().meta({ examples: ['0.05201250'] }),
          lot: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ examples: [1] }),
          positionId: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ examples: [51724] }),
          principal: z.string().meta({ examples: ['100.00000000'] }),
          projectId: z.string().meta({ examples: ['CUSDT14DAYSS001'] }),
          projectName: z.string().meta({ examples: ['USDT'] }),
          purchaseTime: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ examples: [1587010771000] }),
          redeemDate: z.iso.date().meta({ examples: ['2020-05-01'] }),
          startTime: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ examples: [1587081600000] }),
          status: z.string().meta({ examples: ['HOLDING'] }),
          type: z.string().meta({ examples: ['CUSTOMIZED_FIXED'] }),
        }),
      ),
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
      z.object({
        projectId: z.string(),
        lot: z.string(),
        positionId: z.string().exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        dailyPurchaseId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [862290] }),
        success: z.boolean(),
        time: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1577233578000] }),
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
      z.object({
        code: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [0] }),
        msg: z.string().meta({ examples: [''] }),
        data: z.array(
          z.object({
            algoName: z.string().meta({ examples: ['sha256'] }),
            algoId: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [1] }),
            poolIndex: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [0] }),
            unit: z.string().meta({ examples: ['h/s'] }),
          }),
        ),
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
      z.object({
        code: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [0] }),
        msg: z.string().meta({ examples: [''] }),
        data: z.array(
          z.object({
            coinName: z.string().meta({ examples: ['BTC'] }),
            coinId: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [1] }),
            poolIndex: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [0] }),
            algoId: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [1] }),
            algoName: z.string().meta({ examples: ['sha256'] }),
          }),
        ),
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
      z.object({
        algo: z.string(),
        userName: z.string(),
        workerName: z.string(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        code: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [0] }),
        msg: z.string().meta({ examples: [''] }),
        data: z.array(
          z.object({
            workerName: z
              .string()
              .meta({ description: 'Mining Account name', examples: ['bhdc1.16A10404B'] }),
            type: z
              .string()
              .meta({ description: 'Type of hourly hashrate', examples: ['H_hashrate'] }),
            hashrateDatas: z.array(
              z.object({
                time: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ examples: [1587902400000] }),
                hashrate: z.string().meta({ examples: ['0'] }),
                reject: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ description: 'Rejection Rate', examples: [0] }),
              }),
            ),
          }),
        ),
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
      z.object({
        algo: z.string(),
        userName: z.string(),
        pageIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sort: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sortColumn: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        workerStatus: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        code: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [0] }),
        msg: z.string().meta({ examples: [''] }),
        data: z.object({
          workerDatas: z.array(
            z.object({
              workerId: z.string().meta({ examples: ['1420554439452400131'] }),
              workerName: z.string().meta({ examples: ['2X73'] }),
              status: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({
                  description: 'Status：1 valid, 2 invalid, 3 no longer valid',
                  examples: [3],
                }),
              hashRate: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'Real-time rate', examples: [0] }),
              dayHashRate: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: '24H Hashrate', examples: [0] }),
              rejectRate: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'Real-time Rejection Rate', examples: [0] }),
              lastShareTime: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'Last submission time', examples: [1587712919000] }),
            }),
          ),
          totalNum: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ examples: [18530] }),
          pageSize: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ examples: [20] }),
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
      z.object({
        algo: z.string(),
        userName: z.string(),
        coin: z
          .string()
          .meta({ examples: ['BNB'] })
          .exactOptional(),
        startDate: z.string().exactOptional(),
        endDate: z.string().exactOptional(),
        pageIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z.string().exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        code: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [0] }),
        msg: z.string().meta({ examples: [''] }),
        data: z.object({
          accountProfits: z.array(
            z.object({
              time: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'Mining date', examples: [1586188800000] }),
              type: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({
                  description:
                    '0:Mining Wallet,5:Mining Address,7:Pool Savings,8:Transferred,31:Income Transfer ,32:Hashrate Resale-Mining Wallet 33:Hashrate Resale-Pool Savings',
                  examples: [31],
                }),
              hashTransfer: z.int().meta({ description: 'Transferred Hashrate', examples: [null] }),
              transferAmount: z
                .number()
                .meta({ description: 'Transferred Income', examples: [null] }),
              dayHashRate: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'Daily Hashrate', examples: [129129903378244] }),
              profitAmount: z
                .number()
                .meta({ description: 'Earnings Amount', examples: [8.6083060304] }),
              coinName: z.string().meta({ description: 'Coin Type', examples: ['BTC'] }),
              status: z
                .int32()
                .meta({ description: 'Status：0:Unpaid, 1:Paying  2：Paid', examples: [2] }),
            }),
          ),
          totalNum: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'Total Rows', examples: [3] }),
          pageSize: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'Rows per page', examples: [20] }),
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
      z.object({
        algo: z.string(),
        userName: z.string(),
        coin: z
          .string()
          .meta({ examples: ['BNB'] })
          .exactOptional(),
        startDate: z.string().exactOptional(),
        endDate: z.string().exactOptional(),
        pageIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z.string().exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        code: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [0] }),
        msg: z.string().meta({ examples: [''] }),
        data: z.object({
          otherProfits: z.array(
            z.object({
              time: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'Mining date', examples: [1607443200000] }),
              coinName: z.string().meta({ description: 'Coin Name', examples: ['BTC'] }),
              type: z
                .int32()
                .meta({
                  description:
                    '1: Merged Mining, 2: Activity Bonus, 3:Rebate 4:Smart Pool 6:Income Transfer 7:Pool Savings',
                  examples: [4],
                }),
              profitAmount: z.number().meta({ examples: [0.0011859] }),
              status: z.int32().meta({ description: '0:Unpaid, 1:Paying  2：Paid', examples: [2] }),
            }),
          ),
          totalNum: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'Total Rows', examples: [3] }),
          pageSize: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'Rows per page', examples: [20] }),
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
      z.object({
        pageIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z.string().exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        code: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [0] }),
        msg: z.string().meta({ examples: [''] }),
        data: z.object({
          configDetails: z.array(
            z.object({
              configId: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'Mining ID', examples: [168] }),
              poolUsername: z
                .string()
                .meta({ description: 'Transfer out of subaccount', examples: ['123'] }),
              toPoolUsername: z
                .string()
                .meta({ description: 'Transfer into subaccount', examples: ['user1'] }),
              algoName: z
                .string()
                .meta({ description: 'Transfer algorithm', examples: ['Ethash'] }),
              hashRate: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'Transferred Hashrate quantity', examples: [5000000] }),
              startDay: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'Start date', examples: [20201210] }),
              endDay: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'End date', examples: [20210405] }),
              status: z
                .int32()
                .meta({ description: '0 Processing, 1：Cancelled, 2：Terminated ', examples: [1] }),
            }),
          ),
          totalNum: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ examples: [21] }),
          pageSize: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ examples: [200] }),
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
      z.object({
        configId: z.string(),
        userName: z.string(),
        pageIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z.string().exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        code: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [0] }),
        msg: z.string().meta({ examples: [''] }),
        data: z.object({
          profitTransferDetails: z.array(
            z.object({
              poolUsername: z
                .string()
                .meta({ description: 'Transfer out of sub-account', examples: ['test4001'] }),
              toPoolUsername: z
                .string()
                .meta({ description: 'Transfer into subaccount', examples: ['pop'] }),
              algoName: z
                .string()
                .meta({ description: 'Transfer algorithm', examples: ['sha256'] }),
              hashRate: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'Transferred Hashrate quantity', examples: [200000000000] }),
              day: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'Transfer date', examples: [20201213] }),
              amount: z.number().meta({ description: 'Transfer income', examples: [0.2256872] }),
              coinName: z.string().meta({ examples: ['BTC'] }),
            }),
          ),
          totalNum: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ examples: [8] }),
          pageSize: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ examples: [200] }),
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
      z.object({
        userName: z.string(),
        algo: z.string(),
        startDate: z.string().exactOptional(),
        endDate: z.string().exactOptional(),
        toPoolUser: z.string(),
        hashRate: z.string(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        code: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [0] }),
        msg: z.string().meta({ examples: [''] }),
        data: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Mining Account', examples: [171] }),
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
      z.object({
        configId: z.string(),
        userName: z.string(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        code: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [0] }),
        msg: z.string().meta({ examples: [''] }),
        data: z.boolean(),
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
      z.object({
        algo: z.string(),
        userName: z.string(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        code: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [0] }),
        msg: z.string().meta({ examples: [''] }),
        data: z.object({
          fifteenMinHashRate: z.string().meta({ examples: ['457835490067496409.00000000'] }),
          dayHashRate: z.string().meta({ examples: ['214289268068874127.65000000'] }),
          validNum: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ examples: [0] }),
          invalidNum: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ examples: [17562] }),
          profitToday: z.object({
            BTC: z.string().meta({ examples: ['0.00314332'] }),
            BSV: z.string().meta({ examples: ['56.17055953'] }),
            BCH: z.string().meta({ examples: ['106.61586001'] }),
          }),
          profitYesterday: z.object({
            BTC: z.string().meta({ examples: ['0.00314332'] }),
            BSV: z.string().meta({ examples: ['56.17055953'] }),
            BCH: z.string().meta({ examples: ['106.61586001'] }),
          }),
          userName: z.string().meta({ examples: ['test'] }),
          unit: z.string().meta({ examples: ['h/s'] }),
          algo: z.string().meta({ examples: ['sha256'] }),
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
      z.object({
        algo: z.string(),
        userName: z.string(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        code: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [0] }),
        msg: z.string().meta({ examples: [''] }),
        data: z.array(
          z.object({
            type: z.string().meta({ examples: ['H_hashrate'] }),
            userName: z.string().meta({ examples: ['test'] }),
            list: z.array(
              z.object({
                time: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ examples: [1585267200000] }),
                hashrate: z.string().meta({ examples: ['0.00000000'] }),
                reject: z.string().meta({ examples: ['0.00000000'] }),
              }),
            ),
          }),
        ),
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
      z.object({
        algo: z.string(),
        startDate: z.string().exactOptional(),
        endDate: z.string().exactOptional(),
        pageIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z.string().exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        code: z.int32().meta({ examples: [0] }),
        msg: z.string().meta({ examples: [''] }),
        data: z.object({
          accountProfits: z.array(
            z.object({
              time: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ examples: [1607443200000] }),
              coinName: z.string().meta({ examples: ['BTC'] }),
              type: z.int32().meta({ description: '0:Referral 1:Refund 2:Rebate', examples: [2] }),
              puid: z.int32().meta({ description: 'puid', examples: [59985472] }),
              subName: z.string().meta({ description: 'Mining account', examples: ['vdvaghani'] }),
              amount: z.number().meta({ examples: [0.09186957] }),
            }),
          ),
          totalNum: z.int32().meta({ examples: [3] }),
          pageSize: z.int32().meta({ examples: [20] }),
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
      z.object({
        asset: z.string().meta({ examples: ['BTC'] }),
        startTime: z.coerce.bigint().pipe(z.int64()),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        current: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [100] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        rows: z.array(
          z.object({
            asset: z.string().meta({ examples: ['USDT'] }),
            tranId: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [100000001] }),
            amount: z.string().meta({ examples: ['40.84624400'] }),
            type: z.string().meta({ examples: ['1'] }),
            timestamp: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [1555056425000] }),
            status: z
              .string()
              .meta({
                description:
                  'one of PENDING (pending to execution), CONFIRMED (successfully transfered), FAILED (execution failed, nothing happened to your account);',
                examples: ['CONFIRMED'],
              }),
          }),
        ),
        total: z.int32().meta({ examples: [1] }),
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
      z.object({
        asset: z.string().meta({ examples: ['BTC'] }),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: ['1.01'] }),
        type: z.coerce.bigint().pipe(z.int64()),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        tranId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [100000001] }),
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
      z.object({
        symbol: z.string().meta({ examples: ['BTCUSDT'] }),
        dataType: z.enum(['T_DEPTH', 'S_DEPTH']).meta({ examples: ['T_DEPTH'] }),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        data: z.array(
          z.object({
            day: z.string().meta({ examples: ['2023-06-30'] }),
            url: z
              .string()
              .meta({
                examples: [
                  'https://bin-prod-user-rebate-bucket.s3.ap-northeast-1.amazonaws.com/xxx',
                ],
              }),
          }),
        ),
      }),
    ),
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
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        side: z.enum(['SELL', 'BUY']).meta({ examples: ['SELL'] }),
        positionSide: z
          .enum(['BOTH', 'LONG', 'SHORT'])
          .meta({ examples: ['BOTH'] })
          .exactOptional(),
        quantity: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        urgency: z.enum(['LOW', 'MEDIUM', 'HIGH']).meta({ examples: ['LOW'] }),
        clientAlgoId: z
          .string()
          .meta({ examples: ['00358ce6a268403398bd34eaa36dffe7'] })
          .exactOptional(),
        reduceOnly: z.stringbool().exactOptional(),
        limitPrice: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        clientAlgoId: z.string().meta({ examples: ['00358ce6a268403398bd34eaa36dffe7'] }),
        success: z.boolean().meta({ examples: [true] }),
        code: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [0] }),
        msg: z.string().meta({ examples: ['OK'] }),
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
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        side: z.enum(['SELL', 'BUY']).meta({ examples: ['SELL'] }),
        positionSide: z
          .enum(['BOTH', 'LONG', 'SHORT'])
          .meta({ examples: ['BOTH'] })
          .exactOptional(),
        quantity: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        duration: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [300] }),
        clientAlgoId: z
          .string()
          .meta({ examples: ['00358ce6a268403398bd34eaa36dffe7'] })
          .exactOptional(),
        reduceOnly: z.stringbool().exactOptional(),
        limitPrice: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        clientAlgoId: z.string().meta({ examples: ['00358ce6a268403398bd34eaa36dffe7'] }),
        success: z.boolean().meta({ examples: [true] }),
        code: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [0] }),
        msg: z.string().meta({ examples: ['OK'] }),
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
      z.object({
        algoId: z.coerce.bigint().pipe(z.int64()),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        algoId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [14511] }),
        success: z.boolean().meta({ examples: [true] }),
        code: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [0] }),
        msg: z.string().meta({ examples: ['OK'] }),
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
      z.object({
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        total: z.int32().meta({ examples: [1] }),
        orders: z
          .array(
            z.object({
              algoId: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ examples: [14517] }),
              symbol: z.string().meta({ examples: ['ETHUSDT'] }),
              side: z.string().meta({ examples: ['SELL'] }),
              positionSide: z.string().meta({ examples: ['SHORT'] }),
              totalQty: z.string().meta({ examples: ['5.00'] }),
              executedQty: z.string().meta({ examples: ['0.000'] }),
              executedAmt: z.string().meta({ examples: ['0.00000000'] }),
              avgPrice: z.string().meta({ examples: ['0.00'] }),
              clientAlgoId: z.string().meta({ examples: ['d7096549481642f8a0bb69e9e2e31f2e'] }),
              bookTime: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ examples: [1649756817004] }),
              endTime: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ examples: [0] }),
              algoStatus: z.string().meta({ examples: ['WORKING'] }),
              algoType: z.string().meta({ examples: ['VP'] }),
              urgency: z.string().meta({ examples: ['LOW'] }),
            }),
          )
          .exactOptional(),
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
      z.object({
        symbol: z
          .string()
          .meta({ examples: ['BNBUSDT'] })
          .exactOptional(),
        side: z
          .enum(['SELL', 'BUY'])
          .meta({ examples: ['SELL'] })
          .exactOptional(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        pageSize: z.string().exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        total: z.int32().meta({ examples: [1] }),
        orders: z.array(
          z.object({
            algoId: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [14517] }),
            symbol: z.string().meta({ examples: ['ETHUSDT'] }),
            side: z.string().meta({ examples: ['SELL'] }),
            positionSide: z.string().meta({ examples: ['SHORT'] }),
            totalQty: z.string().meta({ examples: ['5.00'] }),
            executedQty: z.string().meta({ examples: ['0.000'] }),
            executedAmt: z.string().meta({ examples: ['0.00000000'] }),
            avgPrice: z.string().meta({ examples: ['0.00'] }),
            clientAlgoId: z.string().meta({ examples: ['d7096549481642f8a0bb69e9e2e31f2e'] }),
            bookTime: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [1649756817004] }),
            endTime: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [1649757088101] }),
            algoStatus: z.string().meta({ examples: ['WORKING'] }),
            algoType: z.string().meta({ examples: ['VP'] }),
            urgency: z.string().meta({ examples: ['LOW'] }),
          }),
        ),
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
      z.object({
        algoId: z.coerce.bigint().pipe(z.int64()),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        pageSize: z.string().exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        total: z.int32().meta({ examples: [1] }),
        executedQty: z.string().meta({ examples: ['1.000'] }),
        executedAmt: z.string().meta({ examples: ['3229.44000000'] }),
        subOrders: z.array(
          z.object({
            algoId: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [13723] }),
            orderId: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [8389765519993909000] }),
            orderStatus: z.string().meta({ examples: ['FILLED'] }),
            executedQty: z
              .string()
              .meta({ examples: ['1.000'] })
              .exactOptional(),
            executedAmt: z.string().meta({ examples: ['3229.44000000'] }),
            feeAmt: z.string().meta({ examples: ['-1.61471999'] }),
            feeAsset: z.string().meta({ examples: ['USDT'] }),
            bookTime: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [1649756817004] }),
            avgPrice: z.string().meta({ examples: ['3229.44'] }),
            side: z.string().meta({ examples: ['SELL'] }),
            symbol: z.string().meta({ examples: ['ETHUSDT'] }),
            subId: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [1] }),
            timeInForce: z.string().meta({ examples: ['IMMEDIATE_OR_CANCEL'] }),
            origQty: z.string().meta({ examples: ['1.000'] }),
          }),
        ),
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
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        side: z.enum(['SELL', 'BUY']).meta({ examples: ['SELL'] }),
        quantity: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [1] }),
        duration: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [300] }),
        clientAlgoId: z.string().exactOptional(),
        limitPrice: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        clientAlgoId: z.string().meta({ examples: ['65ce1630101a480b85915d7e11fd5078'] }),
        success: z.boolean().meta({ examples: [true] }),
        code: z.int().meta({ examples: [0] }),
        msg: z.string().meta({ examples: ['OK'] }),
      }),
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
      z.object({
        algoId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [1] }),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        algoId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [14511] }),
        success: z.boolean().meta({ examples: [true] }),
        code: z.int().meta({ examples: [0] }),
        msg: z.string().meta({ examples: ['OK'] }),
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
      z.object({
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        total: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1] }),
        orders: z.array(
          z.object({
            algoId: z.int().meta({ examples: [14517] }),
            symbol: z.string().meta({ examples: ['ETHUSDT'] }),
            side: z.string().meta({ examples: ['SELL'] }),
            totalQty: z.string().meta({ examples: ['5.000'] }),
            executedQty: z.string().meta({ examples: ['0.000'] }),
            executedAmt: z.string().meta({ examples: ['0.000'] }),
            avgPrice: z.string().meta({ examples: ['0.00'] }),
            clientAlgoId: z.string().meta({ examples: ['d7096549481642f8a0bb69e9e2e31f2e'] }),
            bookTime: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [1649756817004] }),
            endTime: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [1649756817004] }),
            algoStatus: z.string().meta({ examples: ['WORKING'] }),
            algoType: z.string().meta({ examples: ['TWAP'] }),
            urgency: z.string().meta({ examples: ['LOW'] }),
          }),
        ),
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
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        side: z.enum(['SELL', 'BUY']).meta({ examples: ['SELL'] }),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        pageSize: z.string().exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        total: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1] }),
        orders: z.array(
          z.object({
            algoId: z.int().meta({ examples: [14517] }),
            symbol: z.string().meta({ examples: ['ETHUSDT'] }),
            side: z.string().meta({ examples: ['SELL'] }),
            totalQty: z.string().meta({ examples: ['5.000'] }),
            executedQty: z.string().meta({ examples: ['0.000'] }),
            executedAmt: z.string().meta({ examples: ['0.000'] }),
            avgPrice: z.string().meta({ examples: ['0.00'] }),
            clientAlgoId: z.string().meta({ examples: ['d7096549481642f8a0bb69e9e2e31f2e'] }),
            bookTime: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [1649756817004] }),
            endTime: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [1649756817004] }),
            algoStatus: z.string().meta({ examples: ['WORKING'] }),
            algoType: z.string().meta({ examples: ['VP'] }),
            urgency: z.string().meta({ examples: ['LOW'] }),
          }),
        ),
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
      z.object({
        algoId: z.coerce.bigint().pipe(z.int64()),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        pageSize: z.string().exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        total: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1] }),
        executedQty: z.string().meta({ examples: ['1.000'] }),
        executedAmt: z.string().meta({ examples: ['3229.44000000'] }),
        subOrders: z.array(
          z.object({
            algoId: z.int().meta({ examples: [14517] }),
            orderId: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [8389765519993909000] }),
            orderStatus: z.string().meta({ examples: ['FILLED'] }),
            executedQty: z.string().meta({ examples: ['0.000'] }),
            executedAmt: z.string().meta({ examples: ['0.000'] }),
            feeAmt: z.string().meta({ examples: ['-1.61471999'] }),
            feeAsset: z.string().meta({ examples: ['USDT'] }),
            bookTime: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [1649319001964] }),
            avgPrice: z.string().meta({ examples: ['3229.44'] }),
            side: z.string().meta({ examples: ['SELL'] }),
            symbol: z.string().meta({ examples: ['ETHUSDT'] }),
            subId: z.int().meta({ examples: [1] }),
            timeInForce: z.string().meta({ examples: ['IMMEDIATE_OR_CANCEL'] }),
            origQty: z.string().meta({ examples: ['1.000'] }),
          }),
        ),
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
      z.object({
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        uniMMR: z
          .string()
          .meta({
            description: 'Classic Portfolio margin account maintenance margin rate',
            examples: ['1.87987800'],
          }),
        accountEquity: z
          .string()
          .meta({ description: 'Account equity, unit is USD', examples: ['122607.35137903'] }),
        actualEquity: z
          .string()
          .meta({ description: 'Actual equity, unit is USD', examples: ['142607.35137903'] }),
        accountMaintMargin: z
          .string()
          .meta({
            description: 'Classic Portfolio margin account maintenance margin, unit is USD',
            examples: ['23.72469206'],
          }),
        accountStatus: z
          .string()
          .meta({
            description:
              'Classic Portfolio margin account status:"NORMAL", "MARGIN_CALL", "SUPPLY_MARGIN", "REDUCE_ONLY", "ACTIVE_LIQUIDATION", "FORCE_LIQUIDATION", "BANKRUPTED"',
            examples: ['NORMAL'],
          }),
        accountType: z
          .string()
          .meta({ description: 'PM_1 for classic PM, PM_2 for PM', examples: ['PM_1'] }),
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
    .output(
      z.array(
        z.object({
          asset: z.string().meta({ examples: ['USDC'] }),
          collateralRate: z.string().meta({ examples: ['1.0000'] }),
        }),
      ),
    ),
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
      z.object({
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.array(
        z.object({
          asset: z.string().meta({ examples: ['BNB'] }),
          collateralInfo: z.array(
            z.object({
              tierFloor: z.string().meta({ examples: ['0.0000'] }),
              tierCap: z.string().meta({ examples: ['1000.0000'] }),
              collateralRate: z.string().meta({ examples: ['1.0000'] }),
            }),
          ),
        }),
      ),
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
      z.object({
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        asset: z.string().meta({ examples: ['BUSD'] }),
        amount: z.string().meta({ examples: ['579.45'] }),
      }),
    ),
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
      z.object({
        from: z
          .string()
          .meta({ examples: ['SPOT'] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        tranId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [58203331886213500] }),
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
      z.object({
        asset: z.string().meta({ examples: ['BTC'] }),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [100] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.array(
        z.object({
          asset: z.string().meta({ examples: ['USDT'] }),
          interest: z.string().meta({ examples: ['24.4440'] }),
          interestAccruedTime: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ examples: [1672801339253] }),
          interestRate: z.string().meta({ examples: ['0.0001164'] }),
          principal: z.string().meta({ examples: ['210000'] }),
        }),
      ),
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
    .input(
      z.object({
        asset: z
          .string()
          .meta({ examples: ['BTC'] })
          .exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          asset: z.string().meta({ examples: ['USDT'] }),
          assetIndexPrice: z.string().meta({ examples: ['28251.9136906'] }),
          time: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ examples: [1683518338121] }),
        }),
      ),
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
      z.object({
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(z.object({ msg: z.string().meta({ examples: ['success'] }) })),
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
      z.object({
        transferSide: z.enum(['TO_UM', 'FROM_UM']).meta({ examples: ['TO_UM'] }),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: ['1.01'] }),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        tranId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [100000001] }),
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
      z.object({
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(z.object({ autoRepay: z.boolean().meta({ examples: [true] }) })),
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
      z.object({
        autoRepay: z.stringbool().meta({ examples: [true] }),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(z.object({ msg: z.string().meta({ examples: ['success'] }) })),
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
      z.object({
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(z.object({ msg: z.string().meta({ examples: ['success'] }) })),
  getSapiV1PortfolioMarginAssetLeverage: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/portfolio/margin-asset-leverage',
      tags: ['Portfolio Margin'],
      summary: 'Get Portfolio Margin Asset Leverage (USER_DATA)',
      description: 'Weight(IP): 50',
      successDescription: 'Classic Portfolio Margin Collateral Rate',
    })
    .output(
      z.array(
        z.object({
          asset: z
            .string()
            .meta({ examples: ['USDC'] })
            .exactOptional(),
          collateralRate: z
            .string()
            .meta({ examples: ['1.0000'] })
            .exactOptional(),
        }),
      ),
    ),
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
      z.object({
        asset: z.string().meta({ examples: ['BTC'] }),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(z.object({ msg: z.string().meta({ examples: ['success'] }) })),
  getSapiV1BlvtTokenInfo: oc
    .route({
      method: 'GET',
      path: '/sapi/v1/blvt/tokenInfo',
      tags: ['BLVT'],
      summary: 'BLVT Info (MARKET_DATA)',
      description: 'Weight(IP): 1',
      successDescription: 'List of token information',
    })
    .input(z.object({ tokenName: z.string().exactOptional() }))
    .output(
      z.array(
        z.object({
          tokenName: z.string().meta({ examples: ['BTCDOWN'] }),
          description: z.string().meta({ examples: ['3X Short Bitcoin Token'] }),
          underlying: z.string().meta({ examples: ['BTC'] }),
          tokenIssued: z.string().meta({ examples: ['717953.95'] }),
          basket: z.string().meta({ examples: ['-821.474 BTCUSDT Futures'] }),
          currentBaskets: z.array(
            z.object({
              symbol: z.string().meta({ examples: ['BTCUSDT'] }),
              amount: z.string().meta({ examples: ['-1183.984'] }),
              notionalValue: z.string().meta({ examples: ['-22871089.96704'] }),
            }),
          ),
          nav: z.string().meta({ examples: ['4.79'] }),
          realLeverage: z.string().meta({ examples: ['-2.316'] }),
          fundingRate: z.string().meta({ examples: ['0.001020'] }),
          dailyManagementFee: z.string().meta({ examples: ['0.0001'] }),
          purchaseFeePct: z.string().meta({ examples: ['0.0010'] }),
          dailyPurchaseLimit: z.string().meta({ examples: ['100000.00'] }),
          redeemFeePct: z.string().meta({ examples: ['0.0010'] }),
          dailyRedeemLimit: z.string().meta({ examples: ['1000000.00'] }),
          timestamp: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ examples: [1583127900000] }),
        }),
      ),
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
      z.object({
        tokenName: z.string(),
        cost: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [123] }),
        status: z
          .string()
          .meta({
            description: 'S, P, and F for "success", "pending", and "failure"',
            examples: ['S'],
          }),
        tokenName: z.string().meta({ examples: ['LINKUP'] }),
        amount: z
          .string()
          .meta({ description: 'subscribed token amount', examples: ['0.9559090500'] }),
        cost: z
          .string()
          .meta({ description: 'subscription cost in usdt', examples: ['9.99999995'] }),
        timestamp: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1600249972899] }),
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
      z.object({
        tokenName: z.string().exactOptional(),
        id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [5] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1] }),
        tokenName: z.string().meta({ examples: ['LINKUP'] }),
        amount: z.string().meta({ description: 'Subscription amount', examples: ['0.54216292'] }),
        nav: z
          .string()
          .meta({ description: 'NAV price of subscription', examples: ['18.42621386'] }),
        fee: z.string().meta({ description: 'Subscription fee in usdt', examples: ['0.00999000'] }),
        totalCharge: z
          .string()
          .meta({ description: 'Subscription cost in usdt', examples: ['9.99999991'] }),
        timestamp: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1599127217916] }),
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
      z.object({
        tokenName: z.string(),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: ['1.01'] }),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [123] }),
        status: z
          .string()
          .meta({
            description: 'S, P, and F for "success", "pending", and "failure"',
            examples: ['S'],
          }),
        tokenName: z.string().meta({ examples: ['LINKUP'] }),
        redeemAmount: z
          .string()
          .meta({ description: 'Redemption token amount', examples: ['0.95590905'] }),
        amount: z
          .string()
          .meta({ description: 'Redemption value in usdt', examples: ['10.05022099'] }),
        timestamp: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1600250279614] }),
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
      z.object({
        tokenName: z.string().exactOptional(),
        id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.array(
        z.object({
          id: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ examples: [1] }),
          tokenName: z.string().meta({ examples: ['LINKUP'] }),
          amount: z.string().meta({ description: 'Redemption amount', examples: ['0.54216292'] }),
          nav: z.string().meta({ description: 'NAV of redemption', examples: ['18.36345064'] }),
          fee: z.string().meta({ description: 'Reemption fee', examples: ['0.00995598'] }),
          netProceed: z
            .string()
            .meta({ description: 'Net redemption value in usdt', examples: ['9.94602604'] }),
          timestamp: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ examples: [1599128003050] }),
        }),
      ),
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
      z.object({
        tokenName: z.string().exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.array(
        z.object({
          tokenName: z.string().meta({ examples: ['LINKUP'] }),
          userDailyTotalPurchaseLimit: z.string().meta({ description: 'USDT', examples: ['1000'] }),
          userDailyTotalRedeemLimit: z.string().meta({ description: 'USDT', examples: ['1000'] }),
        }),
      ),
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
      z.object({
        tradeType: z.enum(['BUY', 'SELL']),
        startTimestamp: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTimestamp: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        code: z.string().meta({ examples: ['000000'] }),
        message: z.string().meta({ examples: ['success'] }),
        data: z.array(
          z.object({
            orderNumber: z.string().meta({ examples: ['20219644646554779648'] }),
            advNo: z.string().meta({ examples: ['11218246497340923904'] }),
            tradeType: z.string().meta({ examples: ['SELL'] }),
            asset: z.string().meta({ examples: ['BUSD'] }),
            fiat: z.string().meta({ examples: ['CNY'] }),
            fiatSymbol: z.string().meta({ examples: ['￥'] }),
            amount: z
              .string()
              .meta({ description: 'Quantity (in Crypto)', examples: ['5000.00000000'] }),
            totalPrice: z.string().meta({ examples: ['33400.00000000'] }),
            unitPrice: z.string().meta({ description: 'Unit Price (in Fiat)', examples: ['6.68'] }),
            orderStatus: z
              .string()
              .meta({
                description:
                  'PENDING, TRADING, BUYER_PAYED, DISTRIBUTING, COMPLETED, IN_APPEAL, CANCELLED, CANCELLED_BY_SYSTEM',
                examples: ['COMPLETED'],
              }),
            createTime: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [1619361369000] }),
            commission: z
              .string()
              .meta({ description: 'Transaction Fee (in Crypto)', examples: ['0'] }),
            counterPartNickName: z.string().meta({ examples: ['ab***'] }),
            advertisementRole: z.string().meta({ examples: ['TAKER'] }),
          }),
        ),
        total: z.int32().meta({ examples: [1] }),
        success: z.boolean(),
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
      z.object({
        orderId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        collateralAccountId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        loanCoin: z
          .string()
          .meta({ examples: ['BUSD'] })
          .exactOptional(),
        collateralCoin: z
          .string()
          .meta({ examples: ['BNB'] })
          .exactOptional(),
        current: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [10] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        rows: z.array(
          z.object({
            orderId: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [100000001] }),
            loanCoin: z.string().meta({ examples: ['BUSD'] }),
            totalDebt: z.string().meta({ examples: ['10000'] }),
            residualInterest: z.string().meta({ examples: ['10.27687923'] }),
            collateralAccountId: z.string().meta({ examples: ['12345678, 23456789'] }),
            collateralCoin: z.string().meta({ examples: ['BNB,BTC,ETH'] }),
            collateralValue: z
              .string()
              .meta({
                description: 'locked collateral value shown in USD value',
                examples: ['25000.27565492'],
              }),
            totalCollateralValueAfterHaircut: z
              .string()
              .meta({ examples: ['25000.27565492'] })
              .exactOptional(),
            lockedCollateralValue: z
              .string()
              .meta({ examples: ['25000.27565492'] })
              .exactOptional(),
            currentLTV: z.string().meta({ examples: ['0.57'] }),
            expirationTime: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [1575018510000] }),
            loanDate: z.string().meta({ examples: ['1676851200000'] }),
            loanRate: z.string().meta({ examples: ['0.0123'] }),
            loanTerm: z.string().meta({ examples: ['30days'] }),
          }),
        ),
        total: z.int32().meta({ examples: [1] }),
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
      z.object({
        orderId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: ['1.01'] }),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        loanCoin: z.string().meta({ examples: ['BUSD'] }),
        repayAmount: z.string().meta({ examples: ['200.5'] }),
        remainingPrincipal: z.string().meta({ examples: ['100.5'] }),
        remainingInterest: z.string().meta({ examples: ['0'] }),
        collateralCoin: z.string().meta({ examples: ['BNB,BTC,ETH'] }),
        currentLTV: z.string().meta({ examples: ['0.25'] }),
        repayStatus: z
          .string()
          .meta({ description: 'Repaid, Repaying, Failed', examples: ['Repaid'] }),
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
      z.object({
        orderId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        loanCoin: z
          .string()
          .meta({ examples: ['BUSD'] })
          .exactOptional(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        current: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [10] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        rows: z.array(
          z.object({
            loanCoin: z.string().meta({ examples: ['BUSD'] }),
            repayAmount: z.string().meta({ examples: ['10000'] }),
            collateralCoin: z.string().meta({ examples: ['BNB,BTC,ETH'] }),
            repayStatus: z
              .string()
              .meta({ description: 'Repaid, Repaying, Failed', examples: ['Repaid'] }),
            repayTime: z.string().meta({ examples: ['1575018510000'] }),
            orderId: z.string().meta({ examples: ['756783308056935434'] }),
          }),
        ),
        total: z.int32().meta({ examples: [1] }),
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
      z.object({
        orderId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        collateralAccountId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        rows: z.array(
          z.object({
            collateralAccountId: z.string().meta({ examples: ['12345678'] }),
            collateralCoin: z.string().meta({ examples: ['BNB,BTC,ETH'] }),
            collateralValue: z
              .string()
              .meta({
                description: 'locked collateral value shown in USD value',
                examples: ['500.27565492'],
              }),
          }),
        ),
        total: z.int32().meta({ examples: [1] }),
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
      z.object({
        loanAccountId: z.coerce.bigint().pipe(z.int64()),
        loanCoin: z
          .string()
          .meta({ examples: ['BUSD'] })
          .exactOptional(),
        loanAmount: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        ),
        collateralAccountId: z.string(),
        collateralCoin: z.string(),
        isFlexibleRate: z.enum(['TRUE', 'FALSE']).meta({ examples: ['TRUE'] }),
        loanTerm: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        loanAccountId: z.string().meta({ examples: ['12345678'] }),
        requestId: z.string().meta({ examples: ['12345678'] }),
        loanCoin: z.string().meta({ examples: ['BTC'] }),
        isFlexibleRate: z.string().meta({ examples: ['No'] }),
        loanAmount: z.string().meta({ examples: ['100.55'] }),
        collateralAccountId: z.string().meta({ examples: ['12345678,12345678,12345678'] }),
        collateralCoin: z.string().meta({ examples: ['BUSD,USDT,ETH'] }),
        loanTerm: z
          .string()
          .meta({ examples: ['30'] })
          .exactOptional(),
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
      z.object({
        loanCoin: z
          .string()
          .meta({ examples: ['BUSD'] })
          .exactOptional(),
        vipLevel: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        total: z.int().meta({ examples: [1] }),
        rows: z.array(
          z.object({
            loanCoin: z.string().meta({ examples: ['BUSD'] }),
            _flexibleDailyInterestRate: z.string().meta({ examples: ['0.001503'] }),
            _flexibleYearlyInterestRate: z.string().meta({ examples: ['0.548595'] }),
            _30dDailyInterestRate: z.string().meta({ examples: ['0.000136'] }),
            _30dYearlyInterestRate: z.string().meta({ examples: ['0.03450'] }),
            _60dDailyInterestRate: z.string().meta({ examples: ['0.000145'] }),
            _60dYearlyInterestRate: z.string().meta({ examples: ['0.04103'] }),
            minLimit: z.string().meta({ examples: ['100'] }),
            maxLimit: z.string().meta({ examples: ['1000000'] }),
            vipLevel: z.int().meta({ examples: [1] }),
          }),
        ),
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
      z.object({
        collateralCoin: z
          .string()
          .meta({ examples: ['BNB'] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        rows: z.array(
          z.object({
            collateralCoin: z.string().meta({ examples: ['BUSD'] }),
            _1stCollateralRatio: z.string().meta({ examples: ['100%'] }),
            _1stCollateralRange: z.string().meta({ examples: ['1-10000000'] }),
            _2ndCollateralRatio: z.string().meta({ examples: ['80%'] }),
            _2ndCollateralRange: z.string().meta({ examples: ['10000000-100000000'] }),
            _3rdCollateralRatio: z.string().meta({ examples: ['60%'] }),
            _3rdCollateralRange: z.string().meta({ examples: ['100000000-1000000000'] }),
            _4thCollateralRatio: z.string().meta({ examples: ['0%'] }),
            _4thCollateralRange: z.string().meta({ examples: ['>10000000000'] }),
          }),
        ),
        total: z.int32().meta({ examples: [1] }),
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
      z.object({
        current: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [5] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        total: z.int().meta({ examples: [1] }),
        rows: z.array(
          z.object({
            loanAccountId: z.string().meta({ examples: ['12345678'] }),
            orderId: z.string().meta({ examples: ['12345678'] }),
            requestId: z.string().meta({ examples: ['12345678'] }),
            loanCoin: z.string().meta({ examples: ['BTC'] }),
            loanAmount: z.string().meta({ examples: ['100.5'] }),
            collateralAccountId: z.string().meta({ examples: ['12345678,12345678,12345678'] }),
            collateralCoin: z.string().meta({ examples: ['BUSD,USDT,ETH'] }),
            loanTerm: z.int().meta({ examples: ['30'] }),
            status: z.int().meta({ examples: ['Repaid'] }),
          }),
        ),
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
      z.object({
        loanCoin: z
          .string()
          .meta({ examples: ['BUSD'] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.array(
        z.object({
          asset: z.string().meta({ examples: ['BUSD'] }),
          flexibleDailyInterestRate: z.string().meta({ examples: ['0.001503'] }),
          flexibleYearlyInterestRate: z.string().meta({ examples: ['0.548595'] }),
          time: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ examples: [1577233578000] }),
        }),
      ),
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
      z.object({
        orderId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        loanTerm: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [30] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        loanAccountId: z.string().meta({ examples: ['12345678'] }),
        loanCoin: z.string().meta({ examples: ['BTC'] }),
        loanAmount: z.string().meta({ examples: ['100.55'] }),
        collateralAccountId: z.string().meta({ examples: ['12345677,12345678,12345679'] }),
        collateralCoin: z.string().meta({ examples: ['BUSD,USDT,ETH'] }),
        loanTerm: z.string().meta({ examples: ['30'] }),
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
      z.object({
        asset: z
          .string()
          .meta({ examples: ['BNB'] })
          .exactOptional(),
        type: z
          .enum([
            'borrowIn',
            'collateralSpent',
            'repayAmount',
            'collateralReturn',
            'addCollateral',
            'removeCollateral',
            'collateralReturnAfterLiquidation',
          ])
          .exactOptional(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.array(
        z.object({
          asset: z.string().meta({ examples: ['BUSD'] }),
          type: z.string().meta({ examples: ['borrowIn'] }),
          amount: z.string().meta({ examples: ['100'] }),
          timestamp: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ examples: [1633771139847] }),
          tranId: z.string().meta({ examples: ['80423589583'] }),
        }),
      ),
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
      z.object({
        loanCoin: z.string().meta({ examples: ['BUSD'] }),
        loanAmount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .meta({ examples: [100.1] })
          .exactOptional(),
        collateralCoin: z.string().meta({ examples: ['BNB'] }),
        collateralAmount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .meta({ examples: [50.5] })
          .exactOptional(),
        loanTerm: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [30] }),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        loanCoin: z.string().meta({ examples: ['BUSD'] }),
        loanAmount: z.string().meta({ examples: ['100.5'] }),
        collateralCoin: z.string().meta({ examples: ['BNB'] }),
        collateralAmount: z.string().meta({ examples: ['50.5'] }),
        hourlyInterestRate: z.string().meta({ examples: ['0.001234'] }),
        orderId: z.string().meta({ examples: ['100000001'] }),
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
      z.object({
        orderId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [10] })
          .exactOptional(),
        loanCoin: z
          .string()
          .meta({ examples: ['BUSD'] })
          .exactOptional(),
        collateralCoin: z
          .string()
          .meta({ examples: ['BNB'] })
          .exactOptional(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        current: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        limit: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [10] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        rows: z.array(
          z.object({
            orderId: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [100000001] }),
            loanCoin: z.string().meta({ examples: ['BUSD'] }),
            initialLoanAmount: z.string().meta({ examples: ['10000'] }),
            hourlyInterestRate: z.string().meta({ examples: ['0.000057'] }),
            loanTerm: z.string().meta({ examples: ['7'] }),
            collateralCoin: z.string().meta({ examples: ['BNB'] }),
            initialCollateralAmount: z.string().meta({ examples: ['49.27565492'] }),
            borrowTime: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [1575018510000] }),
            status: z
              .string()
              .meta({
                examples: [
                  'Accruing_Interest, Overdue, Liquidating, Repaying, Repaid, Liquidated, Pending, Failed',
                ],
              }),
          }),
        ),
        total: z.int32().meta({ examples: [1] }),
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
      z.object({
        orderId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [10] })
          .exactOptional(),
        loanCoin: z
          .string()
          .meta({ examples: ['BUSD'] })
          .exactOptional(),
        collateralCoin: z
          .string()
          .meta({ examples: ['BNB'] })
          .exactOptional(),
        current: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        limit: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [10] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        rows: z.array(
          z.object({
            orderId: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [100000001] }),
            loanCoin: z.string().meta({ examples: ['BUSD'] }),
            totalDebt: z.string().meta({ examples: ['10000'] }),
            residualInterest: z.string().meta({ examples: ['10.27687923'] }),
            collateralCoin: z.string().meta({ examples: ['BNB'] }),
            collateralAmount: z.string().meta({ examples: ['49.27565492'] }),
            currentLTV: z.string().meta({ examples: ['0.57'] }),
            expirationTime: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [1575018510000] }),
          }),
        ),
        total: z.int32().meta({ examples: [1] }),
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
      z.object({
        orderId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [123456789] }),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [100.5] }),
        type: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        collateralReturn: z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(z.xor([RepaymentInfoSchema, RepaymentInfo2Schema])),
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
      z.object({
        orderId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [10] })
          .exactOptional(),
        loanCoin: z
          .string()
          .meta({ examples: ['BUSD'] })
          .exactOptional(),
        collateralCoin: z
          .string()
          .meta({ examples: ['BNB'] })
          .exactOptional(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        current: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        limit: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [10] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        rows: z.array(
          z.object({
            loanCoin: z.string().meta({ examples: ['BUSD'] }),
            repayAmount: z.string().meta({ examples: ['10000'] }),
            collateralCoin: z.string().meta({ examples: ['BNB'] }),
            collateralUsed: z.string().meta({ examples: ['0'] }),
            collateralReturn: z.string().meta({ examples: ['49.27565492'] }),
            repayType: z.string().meta({ examples: ['1'] }),
            repayStatus: z
              .string()
              .meta({
                description:
                  "'repayType': '1' // 1 for 'repay with borrowed coin', 2 for 'repay with collateral' 'repayStatus': 'Repaid' // Repaid, Repaying, Failed",
                examples: ['Repaid'],
              }),
            repayTime: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [1575018510000] }),
            orderId: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [756783308056935400] }),
          }),
        ),
        total: z.int32().meta({ examples: [1] }),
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
      z.object({
        orderId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [123456789] }),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [100.5] }),
        direction: z.enum(['ADDITIONAL', 'REDUCED']).meta({ examples: ['ADDITIONAL'] }),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        loanCoin: z.string().meta({ examples: ['BUSD'] }),
        collateralCoin: z.string().meta({ examples: ['BNB'] }),
        direction: z.string().meta({ examples: ['ADDITIONAL'] }),
        amount: z.string().meta({ examples: ['5.235'] }),
        currentLTV: z.string().meta({ examples: ['0.52'] }),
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
      z.object({
        orderId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [10] })
          .exactOptional(),
        loanCoin: z
          .string()
          .meta({ examples: ['BUSD'] })
          .exactOptional(),
        collateralCoin: z
          .string()
          .meta({ examples: ['BNB'] })
          .exactOptional(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        current: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        limit: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [10] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        rows: z.array(
          z.object({
            loanCoin: z.string().meta({ examples: ['BUSD'] }),
            collateralCoin: z.string().meta({ examples: ['BNB'] }),
            direction: z.string().meta({ examples: ['ADDITIONAL'] }),
            amount: z.string().meta({ examples: ['5.235'] }),
            preLTV: z.string().meta({ examples: ['0.78'] }),
            afterLTV: z.string().meta({ examples: ['0.56'] }),
            adjustTime: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [1575018510000] }),
            orderId: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [756783308056935400] }),
          }),
        ),
        total: z.int32().meta({ examples: [1] }),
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
      z.object({
        loanCoin: z
          .string()
          .meta({ examples: ['BUSD'] })
          .exactOptional(),
        vipLevel: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        rows: z.array(
          z.object({
            loanCoin: z.string().meta({ examples: ['BUSD'] }),
            _7dHourlyInterestRate: z.string().meta({ examples: ['0.00000491'] }),
            _7dDailyInterestRate: z.string().meta({ examples: ['0.000118'] }),
            _14dHourlyInterestRate: z.string().meta({ examples: ['0.00000491'] }),
            _14dDailyInterestRate: z.string().meta({ examples: ['0.000118'] }),
            _30dHourlyInterestRate: z.string().meta({ examples: ['0.00000567'] }),
            _30dDailyInterestRate: z.string().meta({ examples: ['0.000136'] }),
            _90dHourlyInterestRate: z.string().meta({ examples: ['0.00000596'] }),
            _90dDailyInterestRate: z.string().meta({ examples: ['0.000143'] }),
            _180dHourlyInterestRate: z.string().meta({ examples: ['0.00000631'] }),
            _180dDailyInterestRate: z.string().meta({ examples: ['0.000151'] }),
            minLimit: z.string().meta({ examples: ['100'] }),
            maxLimit: z.string().meta({ examples: ['1000000'] }),
            vipLevel: z.int32().meta({ examples: [1] }),
          }),
        ),
        total: z.int32().meta({ examples: [1] }),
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
      z.object({
        collateralCoin: z
          .string()
          .meta({ examples: ['BNB'] })
          .exactOptional(),
        vipLevel: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        rows: z.array(
          z.object({
            collateralCoin: z.string().meta({ examples: ['BNB'] }),
            initialLTV: z.string().meta({ examples: ['0.65'] }),
            marginCallLTV: z.string().meta({ examples: ['0.75'] }),
            liquidationLTV: z.string().meta({ examples: ['0.83'] }),
            maxLimit: z.string().meta({ examples: ['1000000'] }),
            vipLevel: z.int32().meta({ examples: [1] }),
          }),
        ),
        total: z.int32().meta({ examples: [1] }),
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
      z.object({
        loanCoin: z.string().meta({ examples: ['BUSD'] }),
        collateralCoin: z.string().meta({ examples: ['BNB'] }),
        repayAmount: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        ),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        loanCoin: z.string().meta({ examples: ['BUSD'] }),
        collateralCoin: z.string().meta({ examples: ['BUSD'] }),
        repayAmount: z.string().meta({ examples: ['1000'] }),
        rate: z
          .string()
          .meta({ description: 'rate of collateral coin/loan coin', examples: ['300.36781234'] }),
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
      z.object({
        orderId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        collateralCoin: z
          .string()
          .meta({ examples: ['BNB'] })
          .exactOptional(),
        marginCall: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        ),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        rows: z.array(
          z.object({
            orderId: z.string().meta({ examples: ['100000001'] }),
            collateralCoin: z.string().meta({ examples: ['BNB'] }),
            preMarginCall: z.string().meta({ examples: ['0.8'] }),
            afterMarginCall: z.string().meta({ examples: ['0.7'] }),
            customizeTime: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [1575018510000] }),
          }),
        ),
        total: z.int32().meta({ examples: [1] }),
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
      z.object({
        loanCoin: z
          .string()
          .meta({ examples: ['BUSD'] })
          .exactOptional(),
        loanAmount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .meta({ examples: [100.1] })
          .exactOptional(),
        collateralCoin: z
          .string()
          .meta({ examples: ['BNB'] })
          .exactOptional(),
        collateralAmount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .meta({ examples: [50.5] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        loanCoin: z.string().meta({ examples: ['BUSD'] }),
        loanAmount: z.string().meta({ examples: ['100.5'] }),
        collateralCoin: z
          .string()
          .meta({ examples: ['BNB'] })
          .exactOptional(),
        collateralAmount: z.string().meta({ examples: ['50.5'] }),
        status: z.string().meta({ examples: ['Succeeds'] }),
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
      z.object({
        loanCoin: z
          .string()
          .meta({ examples: ['BUSD'] })
          .exactOptional(),
        collateralCoin: z
          .string()
          .meta({ examples: ['BNB'] })
          .exactOptional(),
        current: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [5] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        total: z.int32().meta({ examples: [1] }),
        rows: z.array(
          z.object({
            loanCoin: z.string().meta({ examples: ['BUSD'] }),
            totalDebt: z.string().meta({ examples: ['10000'] }),
            collateralCoin: z.string().meta({ examples: ['BNB'] }),
            collateralAmount: z.string().meta({ examples: ['49.27565492'] }),
            currentLTV: z.string().meta({ examples: ['0.57'] }),
          }),
        ),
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
      z.object({
        loanCoin: z
          .string()
          .meta({ examples: ['BUSD'] })
          .exactOptional(),
        collateralCoin: z
          .string()
          .meta({ examples: ['BNB'] })
          .exactOptional(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        current: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [5] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        total: z.int().meta({ examples: [1] }),
        rows: z.array(
          z.object({
            loanCoin: z.string().meta({ examples: ['BUSD'] }),
            initialLoanAmount: z.string().meta({ examples: ['10000'] }),
            collateralCoin: z.string().meta({ examples: ['BNB'] }),
            initialCollateralAmount: z.string().meta({ examples: ['49.27565492'] }),
            borrowTime: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [1575018510000] }),
            status: z.string().meta({ examples: ['Succeeds'] }),
          }),
        ),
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
      z.object({
        loanCoin: z
          .string()
          .meta({ examples: ['BUSD'] })
          .exactOptional(),
        collateralCoin: z
          .string()
          .meta({ examples: ['BNB'] })
          .exactOptional(),
        repayAmount: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        ),
        collateralReturn: z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
        fullRepayment: z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        loanCoin: z.string().meta({ examples: ['BUSD'] }),
        collateralCoin: z.string().meta({ examples: ['BNB'] }),
        remainingDebt: z.string().meta({ examples: ['50.5'] }),
        remainingCollateral: z.string().meta({ examples: ['50.5'] }),
        fullRepayment: z.boolean().meta({ examples: [false] }),
        currentLTV: z.string().meta({ examples: ['50.5'] }),
        repayStatus: z
          .string()
          .meta({ description: 'Repaid, Repaying, Failed', examples: ['Repaid'] }),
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
      z.object({
        loanCoin: z
          .string()
          .meta({ examples: ['BUSD'] })
          .exactOptional(),
        collateralCoin: z
          .string()
          .meta({ examples: ['BNB'] })
          .exactOptional(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        current: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [5] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        rows: z.array(
          z.object({
            loanCoin: z.string().meta({ examples: ['BUSD'] }),
            repayAmount: z.string().meta({ examples: ['10000'] }),
            collateralCoin: z.string().meta({ examples: ['BNB'] }),
            collateralReturn: z.string().meta({ examples: ['100'] }),
            repayStatus: z.string().meta({ examples: ['Repaid'] }),
            repayTime: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [1575018510000] }),
          }),
        ),
        total: z.int32().meta({ examples: [1] }),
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
      z.object({
        loanCoin: z
          .string()
          .meta({ examples: ['BUSD'] })
          .exactOptional(),
        collateralCoin: z
          .string()
          .meta({ examples: ['BNB'] })
          .exactOptional(),
        adjustmentAmount: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        ),
        direction: z.enum(['ADDITIONAL', 'REDUCED']),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        loanCoin: z.string().meta({ examples: ['BUSD'] }),
        collateralCoin: z.string().meta({ examples: ['BNB'] }),
        direction: z.string().meta({ examples: ['ADDITIONAL'] }),
        adjustmentAmount: z.string().meta({ examples: ['5.235'] }),
        currentLTV: z.string().meta({ examples: ['0.235'] }),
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
      z.object({
        loanCoin: z
          .string()
          .meta({ examples: ['BUSD'] })
          .exactOptional(),
        collateralCoin: z
          .string()
          .meta({ examples: ['BNB'] })
          .exactOptional(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        current: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [5] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        rows: z.array(
          z.object({
            loanCoin: z.string().meta({ examples: ['BNB'] }),
            collateralCoin: z.string().meta({ examples: ['BNB'] }),
            direction: z.string().meta({ examples: ['ADDITIONAL'] }),
            collateralAmount: z.string().meta({ examples: ['5.75'] }),
            preLTV: z.string().meta({ examples: ['0.83'] }),
            afterLTV: z.string().meta({ examples: ['0.5'] }),
            adjustTime: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [1575018510000] }),
          }),
        ),
        total: z.int32().meta({ examples: [1] }),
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
      z.object({
        loanCoin: z
          .string()
          .meta({ examples: ['BUSD'] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        rows: z.array(
          z.object({
            loanCoin: z.string().meta({ examples: ['BNB'] }),
            flexibleInterestRate: z.string().meta({ examples: ['0.01'] }),
            flexibleMinLimit: z.string().meta({ examples: ['100'] }),
            flexibleMaxLimit: z.string().meta({ examples: ['1000000'] }),
          }),
        ),
        total: z.int32().meta({ examples: [1] }),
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
      z.object({
        collateralCoin: z
          .string()
          .meta({ examples: ['BNB'] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        rows: z.array(
          z.object({
            collateralCoin: z.string().meta({ examples: ['BNB'] }),
            initialLTV: z.string().meta({ examples: ['0.01'] }),
            marginCallLTV: z.string().meta({ examples: ['0.7'] }),
            liquidationLTV: z.string().meta({ examples: ['0.8'] }),
            maxLimit: z.string().meta({ examples: ['1000000'] }),
          }),
        ),
        total: z.int32().meta({ examples: [1] }),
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
      z.object({
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [100] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        code: z.string().meta({ examples: ['000000'] }),
        message: z.string().meta({ examples: ['success'] }),
        data: z.array(
          z.object({
            orderType: z
              .string()
              .meta({
                description:
                  'Enum：PAY(C2B Merchant Acquiring Payment), PAY_REFUND(C2B Merchant Acquiring Payment,refund), C2C(C2C Transfer Payment),CRYPTO_BOX(Crypto box), CRYPTO_BOX_RF(Crypto Box, refund), C2C_HOLDING(Transfer to new Binance user), C2C_HOLDING_RF(Transfer to new Binance user,refund), PAYOUT(B2C Disbursement Payment)',
                examples: ['C2C'],
              }),
            transactionId: z.string().meta({ examples: ['M_P_71505104267788288'] }),
            transactionTime: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [1610090460133] }),
            amount: z
              .string()
              .meta({
                description:
                  'order amount(up to 8 decimal places), positive is income, negative is expenditure',
                examples: ['23.72469206'],
              }),
            currency: z.string().meta({ examples: ['BNB'] }),
            walletType: z.int().meta({ examples: [1] }),
            walletTypes: z.array(z.int()),
            fundsDetail: z.array(
              z.object({ currency: z.string(), amount: z.string() }).meta({
                examples: [
                  [
                    { currency: 'USDT', amount: '1.2' },
                    { currency: 'ETH', amount: '0.0001' },
                  ],
                ],
              }),
            ),
            payerInfo: z.object({
              name: z.string().meta({ examples: ['Jack'] }),
              type: z.string().meta({ examples: ['USER'] }),
              binanceId: z.string().meta({ examples: ['12345678'] }),
              accountId: z.string().meta({ examples: ['67736251'] }),
            }),
            receiverInfo: z.object({
              name: z.string().meta({ examples: ['Alan'] }),
              type: z.string().meta({ examples: ['MERCHANT'] }),
              email: z.string().meta({ examples: ['alan@test.com'] }),
              binanceId: z.string().meta({ examples: ['34355667'] }),
              accountId: z.string().meta({ examples: ['21326891'] }),
              countryCode: z.string().meta({ examples: ['1'] }),
              phoneNumber: z.string().meta({ examples: ['8057651210'] }),
              mobileCode: z.string().meta({ examples: ['US'] }),
              extend: z
                .array(
                  z.object({
                    institutionName: z.string(),
                    cardNumber: z.string(),
                    digitalWalletId: z.string(),
                  }),
                )
                .exactOptional(),
            }),
          }),
        ),
        success: z.boolean(),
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
    .input(
      z.object({
        fromAsset: z
          .string()
          .meta({ examples: ['BTC'] })
          .exactOptional(),
        toAsset: z
          .string()
          .meta({ examples: ['USDT'] })
          .exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          fromAsset: z.string().meta({ examples: ['BTC'] }),
          toAsset: z.string().meta({ examples: ['USDT'] }),
          fromAssetMinAmount: z.string().meta({ examples: ['0.0004'] }),
          fromAssetMaxAmount: z.string().meta({ examples: ['50'] }),
          toAssetMinAmount: z.string().meta({ examples: ['20'] }),
          toAssetMaxAmount: z.string().meta({ examples: ['2500000'] }),
        }),
      ),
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
      z.object({
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.array(
        z.object({
          asset: z.string().meta({ examples: ['BTC'] }),
          fraction: z.int32().meta({ examples: [8] }),
        }),
      ),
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
      z.object({
        fromAsset: z.string().meta({ examples: ['BTC'] }),
        toAsset: z.string().meta({ examples: ['USDT'] }),
        fromAmount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        toAmount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        validTime: z
          .string()
          .meta({ examples: ['10s'] })
          .exactOptional(),
        walletType: z
          .string()
          .meta({ examples: ['SPOT'] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        quoteId: z.string().meta({ examples: ['12415572564'] }),
        ratio: z.string().meta({ examples: ['38163.7'] }),
        inverseRatio: z.string().meta({ examples: ['0.0000262'] }),
        validTimestamp: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1623319461670] }),
        toAmount: z.string().meta({ examples: ['3816.37'] }),
        fromAmount: z.string().meta({ examples: ['0.1'] }),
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
      z.object({
        quoteId: z.string().meta({ examples: [1000] }),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        orderId: z.string().meta({ examples: ['933256278426274426'] }),
        createTime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1623381330472] }),
        orderStatus: z.string().meta({ examples: ['PROCESS'] }),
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
      z.object({
        orderId: z
          .string()
          .meta({ examples: [1000] })
          .exactOptional(),
        quoteId: z
          .string()
          .meta({ examples: [1000] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        orderId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [933256278426274400] }),
        orderStatus: z.string().meta({ examples: ['SUCCESS'] }),
        fromAsset: z.string().meta({ examples: ['BTC'] }),
        fromAmount: z.string().meta({ examples: ['0.00054414'] }),
        toAsset: z.string().meta({ examples: ['USDT'] }),
        toAmount: z.string().meta({ examples: ['20'] }),
        ratio: z.string().meta({ examples: ['36755'] }),
        inverseRatio: z.string().meta({ examples: ['0.00002721'] }),
        createTime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1623381330472] }),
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
      z.object({
        baseAsset: z.string().meta({ examples: ['BUSD'] }),
        quoteAsset: z.string().meta({ examples: ['USDT'] }),
        limitPrice: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        baseAmount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        quoteAmount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        side: z.enum(['SELL', 'BUY']).meta({ examples: ['SELL'] }),
        walletType: z
          .enum(['SPOT', 'FUNDING', 'SPOT_FUNDING'])
          .meta({ examples: ['SPOT'] })
          .exactOptional(),
        expiredType: z
          .enum(['1_D', '3_D', '7_D', '30_D'])
          .meta({ examples: ['1_D'] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        orderId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: ['1603680255057330400'] }),
        status: z.string().meta({ examples: ['PROCESS'] }),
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
      z.object({
        orderId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [1603680255057330400] }),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        orderId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1603680255057330400] }),
        status: z.string().meta({ examples: ['CANCELED'] }),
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
      z.object({
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        list: z.array(
          z.object({
            quoteId: z.string().meta({ examples: ['18sdf87kh9df'] }),
            orderId: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: ['1603680255057330400'] }),
            orderStatus: z.string().meta({ examples: ['SUCCESS'] }),
            fromAsset: z.string().meta({ examples: ['BNB'] }),
            fromAmount: z.string().meta({ examples: ['10'] }),
            toAsset: z.string().meta({ examples: ['USDT'] }),
            toAmount: z.string().meta({ examples: ['2317.89'] }),
            ratio: z.string().meta({ examples: ['231.789'] }),
            inverseRatio: z.string().meta({ examples: ['0.00431427'] }),
            createTime: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [1614089498000] }),
            expiredTimestamp: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [1614099498000] }),
          }),
        ),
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
      z.object({
        startTime: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [1624248872184] }),
        endTime: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [1624248872185] }),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [100] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        list: z.array(
          z.object({
            quoteId: z.string().meta({ examples: ['f3b91c525b2644c7bc1e1cd31b6e1aa6'] }),
            orderId: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [940708407462087200] }),
            orderStatus: z.string().meta({ examples: ['SUCCESS'] }),
            fromAsset: z.string().meta({ examples: ['USDT'] }),
            fromAmount: z.string().meta({ examples: ['20'] }),
            toAsset: z.string().meta({ examples: ['BNB'] }),
            toAmount: z.string().meta({ examples: ['0.06154036'] }),
            ratio: z.string().meta({ description: 'price ratio', examples: ['0.00307702'] }),
            inverseRatio: z.string().meta({ description: 'inverse price', examples: ['324.99'] }),
            createTime: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [1624248872184] }),
          }),
        ),
        startTime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1623824139000] }),
        endTime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1626416139000] }),
        limit: z.int32().meta({ examples: [100] }),
        moreData: z.boolean().meta({ examples: [false] }),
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
      z.object({
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        status: z.string().meta({ examples: ['OK'] }),
        type: z.string().meta({ examples: ['GENERAL'] }),
        code: z.string().meta({ examples: ['000000000'] }),
        data: z.object({
          page: z.int32().meta({ examples: [1] }),
          totalRecords: z.int32().meta({ examples: [2] }),
          totalPageNum: z.int32().meta({ examples: [1] }),
          data: z.array(
            z.object({
              asset: z.string().meta({ examples: ['USDT'] }),
              type: z
                .int32()
                .meta({
                  description: 'rebate type：1 is commission rebate，2 is referral kickback',
                  examples: [1],
                }),
              amount: z.string().meta({ examples: ['0.0001126'] }),
              updateTime: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ examples: [1637651320000] }),
            }),
          ),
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
      z.object({
        orderType: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] }),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [50] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        total: z.int32().meta({ examples: [1] }),
        list: z.array(
          z.object({
            orderNo: z
              .string()
              .meta({
                description:
                  '0: purchase order, 1: sell order, 2: royalty income, 3: primary market order, 4: mint fee',
                examples: ['1_470502070600699904'],
              }),
            tokens: z.array(
              z.object({
                network: z.string().meta({ examples: ['BSC'] }),
                tokenId: z.string().meta({ examples: ['216000000496'] }),
                contractAddress: z.string().meta({ examples: ['MYSTERY_BOX0000087'] }),
              }),
            ),
            tradeTime: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [1626941236000] }),
            tradeAmount: z.string().meta({ examples: ['19.60000000'] }),
            tradeCurrency: z.string().meta({ examples: ['BNB'] }),
          }),
        ),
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
      z.object({
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [50] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        total: z.int32().meta({ examples: [1] }),
        list: z.array(
          z.object({
            network: z.string().meta({ examples: ['ETH'] }),
            txID: z
              .int()
              .nullable()
              .meta({ examples: [null] }),
            contractAdrress: z
              .string()
              .meta({ examples: ['0xe507c961ee127d4439977a61af39c34eafee0dc6'] }),
            tokenId: z.string().meta({ examples: ['10014'] }),
            timestamp: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [1629986047000] }),
          }),
        ),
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
      z.object({
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [50] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        total: z.int32().meta({ examples: [178] }),
        list: z.array(
          z.object({
            network: z.string().meta({ examples: ['ETH'] }),
            txID: z
              .string()
              .meta({
                examples: ['0x2be5eed31d787fdb4880bc631c8e76bdfb6150e137f5cf1732e0416ea206f57f'],
              }),
            contractAdrress: z
              .string()
              .meta({ examples: ['0xe507c961ee127d4439977a61af39c34eafee0dc6'] }),
            tokenId: z.string().meta({ examples: ['1000001247'] }),
            timestamp: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [1633674433000] }),
            fee: z.number().meta({ examples: [0.1] }),
            feeAsset: z.string().meta({ examples: ['ETH'] }),
          }),
        ),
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [50] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        total: z.int32().meta({ examples: [347] }),
        list: z.array(
          z.object({
            network: z.string().meta({ examples: ['BSC'] }),
            contractAddress: z.string().meta({ examples: ['REGULAR11234567891779'] }),
            tokenId: z.string().meta({ examples: ['100900000017'] }),
          }),
        ),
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
      z.object({
        token: z.string(),
        amount: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        code: z.string().meta({ examples: ['000000'] }),
        message: z.string().meta({ examples: ['success'] }),
        data: z.object({
          referenceNo: z.string().meta({ examples: ['0033002327977405'] }),
          code: z.string().meta({ examples: ['AOGANK3NB4GIT3C6'] }),
          expiredTime: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ examples: [1727417154000] }),
        }),
        success: z.boolean(),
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
      z.object({
        code: z.string(),
        externalUid: z.string().exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        code: z.string().meta({ examples: ['000000'] }),
        message: z.string().meta({ examples: ['success'] }),
        data: z.object({
          token: z.string().meta({ examples: ['BNB'] }),
          amount: z.string().meta({ examples: ['10'] }),
          referenceNo: z.string().meta({ examples: ['0033002327977405'] }),
          identityNo: z.string().meta({ examples: ['10316281761814589440'] }),
        }),
        success: z.boolean(),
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
      z.object({
        referenceNo: z.string(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        code: z.string().meta({ examples: ['000000'] }),
        message: z.string().meta({ examples: ['success'] }),
        data: z.object({
          valid: z.boolean(),
          token: z.string().meta({ examples: ['BNB'] }),
          amount: z.string().meta({ examples: ['0.00000001'] }),
        }),
        success: z.boolean(),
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
      z.object({
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        code: z.string().meta({ examples: ['000000'] }),
        message: z.string().meta({ examples: ['success'] }),
        data: z
          .string()
          .meta({
            examples: [
              'MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQCXBBVKLAc1GQ5FsIFFqOHrPTox5noBONIKr+IAedTR9FkVxq6e65updEbfdhRNkMOeYIO2i0UylrjGC0X8YSoIszmrVHeV0l06Zh1oJuZos1+7N+WLuz9JvlPaawof3GUakTxYWWCa9+8KIbLKsoKMdfS96VT+8iOXO3quMGKUmQIDAQAB',
            ],
          }),
        success: z.boolean().meta({ examples: [true] }),
      }),
    ),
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
      z.object({
        baseToken: z.string(),
        faceToken: z.string(),
        baseTokenAmount: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        code: z.string().meta({ examples: ['000000'] }),
        message: z.string().meta({ examples: ['success'] }),
        data: z.object({
          referenceNo: z.string().meta({ examples: ['0033002327977405'] }),
          code: z.string().meta({ examples: ['AOGANK3NB4GIT3C6'] }),
          expiredTime: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ examples: [1727417154000] }),
        }),
        success: z.boolean(),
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
      z.object({
        baseToken: z.string(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        code: z.string().meta({ examples: ['000000'] }),
        message: z.string().meta({ examples: ['success'] }),
        data: z
          .looseObject({
            coin: z
              .string()
              .meta({ examples: ['BNB'] })
              .exactOptional(),
            fromMin: z
              .string()
              .meta({ examples: ['0.01'] })
              .exactOptional(),
            fromMax: z
              .string()
              .meta({ examples: ['1'] })
              .exactOptional(),
          })
          .refine((val) => ['referenceNo', 'code'].every((key) => key in val)),
        success: z.boolean(),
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
      z.object({
        targetAsset: z.string().exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [100] })
          .exactOptional(),
        current: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        targetAssets: z
          .string()
          .meta({ examples: ['BTC'] })
          .exactOptional(),
        autoInvestAssetList: z
          .array(
            z.object({
              targetAsset: z.string().meta({ examples: ['BTC'] }),
              roiAndDimensionTypeList: z.array(
                z.object({
                  simulateRoi: z.string().meta({ examples: ['5.004'] }),
                  dimensionValue: z.string().meta({ examples: ['3'] }),
                  dimensionUnit: z.string().meta({ examples: ['year'] }),
                }),
              ),
            }),
          )
          .exactOptional(),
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
      z.object({
        targetAsset: z.string().meta({ examples: ['BTC'] }),
        hisRoiType: z.string().meta({ examples: ['FIVE_YEAR'] }),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.array(
        z.object({
          date: z.string().meta({ examples: ['1648378800000'] }),
          simulateRoi: z.string().meta({ examples: ['1.75'] }),
        }),
      ),
    ),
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
      z.object({
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        targetAssets: z.array(z.string().meta({ examples: [['BTC', 'BNB']] })),
        sourceAssets: z.array(z.string().meta({ examples: [['BTC', 'BNB']] })),
      }),
    ),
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
      z.object({
        targetAsset: z
          .string()
          .meta({ examples: ['BTC'] })
          .exactOptional(),
        indexId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [1] })
          .exactOptional(),
        usageType: z.string().meta({ examples: ['RECURRING'] }),
        flexibleAllowedToUse: z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        feeRate: z.string().meta({ examples: ['0.002'] }),
        sourceAssets: z.array(
          z.object({
            sourceAsset: z.string().meta({ examples: ['USDT'] }),
            assetMinAmount: z.string().meta({ examples: ['0.1'] }),
            assetMaxAmount: z.string().meta({ examples: ['1000000'] }),
            scale: z.string().meta({ examples: ['2'] }),
            flexibleAmount: z.string().meta({ examples: ['1111'] }),
          }),
        ),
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
      z.object({
        sourceType: z.enum(['MAIN_SITE', 'TR']).meta({ examples: ['MAIN_SITE'] }),
        requestId: z.string().exactOptional(),
        planType: z.enum(['SINGLE', 'PORTFOLIO', 'INDEX']).meta({ examples: ['SINGLE'] }),
        IndexId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        subscriptionAmount: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        ),
        subscriptionCycle: z.enum([
          'H1',
          'H4',
          'H8',
          'H12',
          'WEEKLY',
          'DAILY',
          'MONTHLY',
          'BI_WEEKLY',
        ]),
        subscriptionStartDay: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        subscriptionStartWeekday: z
          .enum(['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'])
          .exactOptional(),
        subscriptionStartTime: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        sourceAsset: z.string().meta({ examples: ['USDT'] }),
        flexibleAllowedToUse: z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
        details: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.object({
              targetAsset: z
                .string()
                .meta({ examples: ['BTC'] })
                .exactOptional(),
              percentage: z.coerce.bigint().pipe(z.int64()).exactOptional(),
            }),
          ),
        ),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        planId: z.int().meta({ examples: [12345] }),
        nextExecutionDateTime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1648378800000] }),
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
      z.object({
        planId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        subscriptionAmount: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        ),
        subscriptionCycle: z.enum([
          'H1',
          'H4',
          'H8',
          'H12',
          'WEEKLY',
          'DAILY',
          'MONTHLY',
          'BI_WEEKLY',
        ]),
        subscriptionStartDay: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        subscriptionStartWeekday: z
          .enum(['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'])
          .exactOptional(),
        subscriptionStartTime: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        sourceAsset: z.string().meta({ examples: ['USDT'] }),
        flexibleAllowedToUse: z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
        details: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                targetAsset: z
                  .string()
                  .meta({ examples: ['BTC'] })
                  .exactOptional(),
                percentage: z.coerce.bigint().pipe(z.int64()).exactOptional(),
              }),
            ),
          )
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        planId: z.int().meta({ examples: [12345] }),
        nextExecutionDateTime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1648378800000] }),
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
      z.object({
        planId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        status: z.enum(['ONGOING', 'PAUSED', 'REMOVED']),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        planId: z.int().meta({ examples: [12345] }),
        nextExecutionDateTime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1648378800000] }),
        status: z.string().meta({ examples: ['ONGOING'] }),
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
      z.object({
        planType: z.string(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        planValueInUSD: z.string().meta({ examples: ['123'] }),
        planValueInBTC: z.string().meta({ examples: ['0.1'] }),
        pnlInUSD: z.string().meta({ examples: ['120'] }),
        roi: z.string().meta({ examples: ['2.3'] }),
        plan: z.array(
          z.object({
            planId: z.int().meta({ examples: [12345] }),
            planType: z.string().meta({ examples: ['SINGLE'] }),
            editAllowed: z.string().meta({ examples: ['true'] }),
            creationDateTime: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [1648378800000] }),
            firstExecutionDateTime: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [1648378800000] }),
            nextExecutionDateTime: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [1648378800000] }),
            status: z.string().meta({ examples: ['ONGOING'] }),
            lastUpdatedDateTime: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [1648378800000] }),
            targetAsset: z.string().meta({ examples: ['BTC'] }),
            totalTargetAmount: z.string().meta({ examples: ['0.111'] }),
            sourceAsset: z.string().meta({ examples: ['BUSD'] }),
            totalInvestedInUSD: z.string().meta({ examples: ['4.555'] }),
            subscriptionAmount: z.string().meta({ examples: ['0.1'] }),
            subscriptionCycle: z.string().meta({ examples: ['WEEKLY'] }),
            subscriptionStartDay: z.string().meta({ examples: ['1'] }),
            subscriptionStartWeekday: z.string().meta({ examples: ['MON'] }),
            subscriptionStartTime: z.string().meta({ examples: ['1'] }),
            sourceWallet: z.string().meta({ examples: ['SPOT_WALLET'] }),
            flexibleAllowedToUse: z.string().meta({ examples: ['false'] }),
            planValueInUSD: z.string().meta({ examples: ['101.2'] }),
            pnlInUSD: z.string().meta({ examples: ['101.2'] }),
            roi: z.string().meta({ examples: ['1.02'] }),
          }),
        ),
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
      z.object({
        planId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        requestId: z.string().exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        planValueInUSD: z
          .string()
          .meta({ examples: ['123'] })
          .exactOptional(),
        planValueInBTC: z
          .string()
          .meta({ examples: ['0.1'] })
          .exactOptional(),
        pnlInUSD: z
          .string()
          .meta({ examples: ['120'] })
          .exactOptional(),
        roi: z
          .string()
          .meta({ examples: ['2.3'] })
          .exactOptional(),
        plan: z
          .array(
            z.object({
              planId: z.int().meta({ examples: [12345] }),
              planType: z.string().meta({ examples: ['SINGLE'] }),
              editAllowed: z.string().meta({ examples: ['true'] }),
              flexibleAllowedToUse: z.string().meta({ examples: ['false'] }),
              creationDateTime: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ examples: [1648378800000] }),
              firstExecutionDateTime: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ examples: [1648378800000] }),
              nextExecutionDateTime: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ examples: [1648378800000] }),
              status: z.string().meta({ examples: ['ONGOING'] }),
              targetAsset: z.string().meta({ examples: ['BTC'] }),
              sourceAsset: z.string().meta({ examples: ['BUSD'] }),
              totalInvestedInUSD: z.string().meta({ examples: ['4.555'] }),
              planValueInUSD: z.string().meta({ examples: ['101.2'] }),
              pnlInUSD: z.string().meta({ examples: ['101.2'] }),
              roi: z.string().meta({ examples: ['1.02'] }),
              details: z.array(
                z.object({
                  targetAsset: z.string().meta({ examples: ['ADA'] }),
                  averagePriceInUSD: z.string().meta({ examples: ['3.4'] }),
                  totalInvestedInUSD: z.string().meta({ examples: ['222.21'] }),
                  purchasedAmount: z.string().meta({ examples: ['122.12345678'] }),
                  purchasedAmountUnit: z.string().meta({ examples: ['ADA'] }),
                  pnlInUSD: z.string().meta({ examples: ['109.2'] }),
                  roi: z.string().meta({ examples: ['0.1'] }),
                  percentage: z.string().meta({ examples: ['50'] }),
                  assetStatus: z.string().meta({ examples: ['ACTIVE'] }),
                  availableAmount: z.string().meta({ examples: ['122.12345678'] }),
                  availableAmountUnit: z.string().meta({ examples: ['ADA'] }),
                  redeemedAmout: z.string().meta({ examples: ['122.12345678'] }),
                  redeemedAmoutUnit: z.string().meta({ examples: ['ADA'] }),
                  assetValueInUSD: z.string().meta({ examples: ['101.2'] }),
                }),
              ),
            }),
          )
          .exactOptional(),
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
      z.object({
        planId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        targetAsset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        planType: z.enum(['SINGLE', 'PORTFOLIO', 'INDEX', 'ALL']).exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [100] })
          .exactOptional(),
        current: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.array(
        z.object({
          id: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ examples: [12345] }),
          targetAsset: z.string().meta({ examples: ['BTC'] }),
          planType: z.string().meta({ examples: ['SINGLE'] }),
          planName: z.string().meta({ examples: ['BTC'] }),
          planId: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ examples: [1234] }),
          transactionDateTime: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ examples: [1648378800000] }),
          transactionStatus: z.string().meta({ examples: ['SUCCESS'] }),
          failedType: z.string().meta({ examples: ['INSUFFICIENT_BALANCE'] }),
          sourceAsset: z.string().meta({ examples: ['BUSD'] }),
          sourceAssetAmount: z.string().meta({ examples: ['297.12345'] }),
          targetAssetAmount: z.string().meta({ examples: ['297.12345'] }),
          sourceWallet: z.string().meta({ examples: ['SPOT_WALLET'] }),
          flexibleUsed: z.string().meta({ examples: ['false'] }),
          transactionFee: z.string().meta({ examples: ['0.002'] }),
          transactionFeeUnit: z.string().meta({ examples: ['BUSD'] }),
          executionPrice: z.string().meta({ examples: ['2342'] }),
          executionType: z.string().meta({ examples: ['RECURRING'] }),
          subscriptionCycle: z.string().meta({ examples: ['WEEKLY'] }),
        }),
      ),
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
      z.object({
        indexId: z.coerce.bigint().pipe(z.int64()),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        indexId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1] }),
        indexName: z.string().meta({ examples: ['BINANCE TOP 10 EW'] }),
        status: z.string().meta({ examples: ['RUNNING'] }),
        assetAllocation: z.array(
          z.object({
            targetAsset: z.string().meta({ examples: ['ADA'] }),
            allocation: z.string().meta({ examples: ['10'] }),
          }),
        ),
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
      z.object({
        indexId: z.coerce.bigint().pipe(z.int64()),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        indexId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1] }),
        totalInvestedInUSD: z.string().meta({ examples: ['114.555'] }),
        currentInvestedInUSD: z
          .string()
          .meta({ description: 'current invest', examples: ['101.2'] }),
        pnlInUSD: z
          .string()
          .meta({
            description: 'PNL of the plan in USD based on current amount',
            examples: ['101.2'],
          }),
        roi: z
          .string()
          .meta({ description: 'ROI of the plan based on current amount', examples: ['1.023'] }),
        assetAllocation: z.array(
          z.object({
            targetAsset: z.string().meta({ description: 'for pie chart', examples: ['ADA'] }),
            allocation: z.string().meta({ examples: ['10'] }),
          }),
        ),
        details: z.array(
          z.object({
            targetAsset: z.string().meta({ examples: ['ADA'] }),
            averagePriceInUSD: z
              .string()
              .meta({ description: 'average price of the asset in USD', examples: ['3.4'] }),
            totalInvestedInUSD: z
              .string()
              .meta({
                description:
                  'total source asset invested for this target asset in equivilent of USD',
                examples: ['222.21'],
              }),
            currentInvestedInUSD: z
              .string()
              .meta({ description: 'current invest', examples: ['101.2'] }),
            purchasedAmount: z
              .string()
              .meta({ description: 'purchased amount of target asset', examples: ['122.2'] }),
            pnlInUSD: z
              .string()
              .meta({ description: 'PNL denominated in USD', examples: ['109.2'] }),
            roi: z.string().meta({ description: 'ROI calculated in decimal', examples: ['0.2'] }),
            percentage: z
              .string()
              .meta({
                description: "asset allocation in the plan. If it's single plan, then it's 100",
                examples: ['10'],
              }),
            availableAmount: z.string().meta({ examples: ['122.12345678'] }),
            redeemedAmount: z.string().meta({ examples: ['122'] }),
            assetValueInUSD: z.string().meta({ examples: ['101'] }),
          }),
        ),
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
      z.object({
        sourceType: z.string().meta({ examples: ['MAIN_SITE'] }),
        requestId: z
          .string()
          .meta({ examples: ['TR12354859'] })
          .exactOptional(),
        subscriptionAmount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .meta({ examples: [10.1] }),
        sourceAsset: z.string().meta({ examples: ['USDT'] }),
        flexibleAllowedToUse: z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
        planId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [12345] })
          .exactOptional(),
        indexId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [1] })
          .exactOptional(),
        details: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                targetAsset: z
                  .string()
                  .meta({ examples: ['BTC'] })
                  .exactOptional(),
                percentage: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .meta({ examples: [40] })
                  .exactOptional(),
              }),
            ),
          )
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        transactionId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [12345] }),
        waitSecond: z.int32().meta({ examples: [5] }),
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
      z.object({
        transactionId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [12345] }),
        requestId: z
          .string()
          .meta({ examples: ['TR12354859'] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        transactionId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [12345] }),
        status: z.string().meta({ examples: ['SUCCESS'] }),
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
      z.object({
        indexId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [123456] }),
        requestId: z
          .string()
          .meta({ examples: ['TR12354859'] })
          .exactOptional(),
        redemptionPercentage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [10] }),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        redemptionId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [12345] }),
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
      z.object({
        requestId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [12345] }),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        current: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        asset: z
          .string()
          .meta({ examples: ['BTC'] })
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [100] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.array(
        z.object({
          indexId: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ examples: [1] }),
          indexName: z.string().meta({ examples: ['BINANCE TOP 10 EW'] }),
          redemptionId: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ examples: [11] }),
          status: z.string().meta({ examples: ['SUCCESS'] }),
          asset: z.string().meta({ examples: ['BTC'] }),
          amount: z.string().meta({ examples: ['0.005'] }),
          redemptionDateTime: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ examples: [1648378800000] }),
          transactionFee: z.string().meta({ examples: ['0'] }),
          transactionFeeUnit: z.string().meta({ examples: ['USDT'] }),
        }),
      ),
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
      z.object({
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        current: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [100] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.array(
        z.object({
          indexId: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ examples: [1] }),
          indexName: z.string().meta({ examples: ['BINANCE TOP 10 EW'] }),
          rebalanceId: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ examples: [11] }),
          status: z.string().meta({ examples: ['SUCCESS'] }),
          rebalanceFee: z.string().meta({ examples: ['10'] }),
          rebalanceFeeUnit: z.string().meta({ examples: ['USDT'] }),
          transactionDetails: z.array(
            z.object({
              asset: z.string().meta({ examples: ['BTC'] }),
              transactionDateTime: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ examples: [1648378800000] }),
              rebalanceDirection: z.string().meta({ examples: ['BUY'] }),
              rebalanceAmount: z.string().meta({ examples: ['0.005'] }),
            }),
          ),
        }),
      ),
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
      z.object({
        amount: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        success: z.boolean().meta({ examples: [true] }),
        wbethAmount: z.string().meta({ examples: ['0.23092091'] }),
        conversionRatio: z
          .string()
          .meta({ description: 'ETH amount per 1 WBETH', examples: ['1.001212342342'] }),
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
      z.object({
        asset: z.string().exactOptional(),
        amount: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        success: z.boolean().meta({ examples: [true] }),
        arrivalTime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1575018510000] }),
        ethAmount: z.string().meta({ examples: ['0.23092091'] }),
        conversionRatio: z.string().meta({ examples: ['1.00121234'] }),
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
      z.object({
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        current: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [100] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        rows: z.array(
          z.object({
            time: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [1575018510000] }),
            asset: z.string().meta({ examples: ['ETH'] }),
            amount: z.string().meta({ examples: ['21312.23223'] }),
            status: z
              .string()
              .meta({ description: 'PENDING, SUCCESS, FAILED', examples: ['SUCCESS'] }),
            distributeAmount: z.string().meta({ examples: ['21286.42584'] }),
            conversionRatio: z.string().meta({ examples: ['1.00121234'] }),
          }),
        ),
        total: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1] }),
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
      z.object({
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        current: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [100] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        rows: z.array(
          z.object({
            time: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [1575018510000] }),
            arrivalTime: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [1575018510000] }),
            asset: z.string().meta({ examples: ['BETH'] }),
            amount: z.string().meta({ examples: ['21312.23223'] }),
            status: z
              .string()
              .meta({ description: 'PENDING, SUCCESS, FAILED', examples: ['SUCCESS'] }),
            distributeAsset: z.string().meta({ examples: ['ETH'] }),
            distributeAmount: z.string().meta({ examples: ['21338.0699'] }),
            conversionRatio: z.string().meta({ examples: ['1.00121234'] }),
          }),
        ),
        total: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1] }),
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
      z.object({
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        current: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [100] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        rows: z.array(
          z.object({
            time: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [1575018510000] }),
            asset: z.string().meta({ examples: ['ETH'] }),
            holding: z.string().meta({ description: 'BETH holding balance', examples: ['2.3223'] }),
            amount: z.string().meta({ description: 'Distributed rewards', examples: ['0.23223'] }),
            annualPercentageRate: z
              .string()
              .meta({ description: '0.5 means 50% here', examples: ['0.5'] }),
            status: z.string().meta({ examples: ['SUCCESS'] }),
          }),
        ),
        total: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1] }),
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
      z.object({
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        leftStakingPersonalQuota: z
          .string()
          .meta({
            description: 'Show min(Daily available limit, total personal staking quota)',
            examples: ['1000'],
          }),
        leftRedemptionPersonalQuota: z
          .string()
          .meta({
            description: 'Show min(Daily personal redeem quota, total redemption limit)',
            examples: ['1000'],
          }),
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
      z.object({
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        current: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [100] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        rows: z.array(
          z.object({
            annualPercentageRate: z.string().meta({ description: 'BETH APR', examples: ['0.5'] }),
            exchangeRate: z
              .string()
              .meta({ description: 'BETH value per 1 WBETH', examples: ['1.00121234'] }),
            time: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [1575018510000] }),
          }),
        ),
        total: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1] }),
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
      z.object({
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        holdingInETH: z.string().meta({ examples: ['1.22330928'] }),
        holdings: z.object({
          wbethAmount: z.string().meta({ examples: ['1.10928781'] }),
          bethAmount: z.string().meta({ examples: ['1.90002112'] }),
        }),
        thirtyDaysProfitInETH: z.string().meta({ examples: ['0.22330928'] }),
        profit: z.object({
          amountFromWBETH: z.string().meta({ examples: ['0.12330928'] }),
          amountFromBETH: z.string().meta({ examples: ['0.1'] }),
        }),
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
      z.object({
        amount: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        success: z.boolean().meta({ examples: [true] }),
        wbethAmount: z.string().meta({ examples: ['0.22330928'] }),
        exchangeRate: z.string().meta({ examples: ['1.001212343432'] }),
      }),
    ),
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
      z.object({
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        current: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [100] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        rows: z.array(
          z.object({
            time: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [1575018510000] }),
            fromAsset: z.string().meta({ examples: ['BETH'] }),
            fromAmount: z.string().meta({ examples: ['21312.23223'] }),
            toAsset: z.string().meta({ examples: ['WBETH'] }),
            toAmount: z.string().meta({ examples: ['21312.23223'] }),
            exchangeRate: z
              .string()
              .meta({ description: 'BETH amount per 1 WBETH', examples: ['1.01243253'] }),
            status: z
              .string()
              .meta({ description: 'PENDING, SUCCESS, FAILED', examples: ['SUCCESS'] }),
          }),
        ),
        total: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1] }),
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
      z.object({
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        current: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [100] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        rows: z.array(
          z.object({
            time: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [1575018510000] }),
            fromAsset: z.string().meta({ examples: ['WBETH'] }),
            fromAmount: z.string().meta({ examples: ['21312.23223'] }),
            toAsset: z.string().meta({ examples: ['BETH'] }),
            toAmount: z.string().meta({ examples: ['21312.23223'] }),
            exchangeRate: z
              .string()
              .meta({ description: 'BETH amount per 1 WBETH', examples: ['1.01243253'] }),
            status: z
              .string()
              .meta({ description: 'PENDING, SUCCESS, FAILED', examples: ['SUCCESS'] }),
          }),
        ),
        total: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1] }),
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
      z.object({
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        current: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [100] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        estRewardsInETH: z.string().meta({ examples: ['1.23230920'] }),
        rows: z.array(
          z.object({
            time: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [1575018510000] }),
            amountInETH: z
              .string()
              .meta({
                description: 'Estimated rewards accrued within WBETH',
                examples: ['0.23223'],
              }),
            holding: z
              .string()
              .meta({ description: 'WBETH holding balance', examples: ['2.3223'] }),
            holdingInETH: z.string().meta({ examples: ['2.4231'] }),
            annualPercentageRate: z.string().meta({ examples: ['0.5'] }),
          }),
        ),
        total: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1] }),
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
      z.object({
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        code: z.string().meta({ examples: ['000000'] }),
        message: z.string().meta({ examples: ['success'] }),
        data: z.object({
          isLeadTrader: z.boolean().meta({ examples: [true] }),
          time: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ examples: [1717382310843] }),
        }),
        success: z.boolean().meta({ examples: [true] }),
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
      z.object({
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        code: z.string().meta({ examples: ['000000'] }),
        message: z.string().meta({ examples: ['success'] }),
        data: z.object({
          symbol: z.string().meta({ examples: ['BTCUSDT'] }),
          baseAsset: z.string().meta({ examples: ['BTC'] }),
          quoteAsset: z.string().meta({ examples: ['USDT'] }),
        }),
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
      z.object({
        asset: z
          .string()
          .meta({ examples: ['BTC'] })
          .exactOptional(),
        current: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [100] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        rows: z.array(
          z.object({
            asset: z.string().meta({ examples: ['BTC'] }),
            latestAnnualPercentageRate: z.string().meta({ examples: ['0.05000000'] }),
            tierAnnualPercentageRate: z.object({
              '0-5BTC': z.number().meta({ examples: [0.05] }),
              '5-10BTC': z.number().meta({ examples: [0.03] }),
            }),
            airDropPercentageRate: z.string().meta({ examples: ['0.05000000'] }),
            canPurchase: z.boolean().meta({ examples: [true] }),
            canRedeem: z.boolean().meta({ examples: [true] }),
            isSoldOut: z.boolean().meta({ examples: [true] }),
            hot: z.boolean().meta({ examples: [true] }),
            minPurchaseAmount: z.string().meta({ examples: ['0.01000000'] }),
            productId: z.string().meta({ examples: ['BTC001'] }),
            subscriptionStartTime: z.string().meta({ examples: ['1646182276000'] }),
            status: z.string().meta({ examples: ['PURCHASING'] }),
          }),
        ),
        total: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1] }),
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
      z.object({
        asset: z
          .string()
          .meta({ examples: ['BNB'] })
          .exactOptional(),
        current: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [100] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        rows: z.array(
          z.object({
            projectId: z.string().meta({ examples: ['BNB'] }),
            detail: z.object({
              asset: z.string().meta({ examples: ['AXS'] }),
              rewardAsset: z.string().meta({ examples: ['AXS'] }),
              duration: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ examples: [90] }),
              renewable: z.boolean().meta({ examples: [true] }),
              isSoldOut: z.boolean().meta({ examples: [true] }),
              apr: z.string().meta({ examples: ['1.2069'] }),
              status: z.string().meta({ examples: ['CREATED'] }),
              subscriptionStartTime: z.string().meta({ examples: ['1646182276000'] }),
              extraRewardAsset: z.string().meta({ examples: ['BNB'] }),
              extraRewardAPR: z.string().meta({ examples: ['0.23'] }),
            }),
            quota: z.object({
              totalPersonalQuota: z.string().meta({ examples: ['2'] }),
              minimum: z.string().meta({ examples: ['0.001'] }),
            }),
          }),
        ),
        total: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1] }),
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
      z.object({
        productId: z.string(),
        amount: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        autoSubscribe: z.stringbool().exactOptional(),
        sourceAccount: z.string().exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        purchaseId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [40607] }),
        success: z.boolean().meta({ examples: [true] }),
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
      z.object({
        projectId: z.string(),
        amount: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        autoSubscribe: z.stringbool().exactOptional(),
        sourceAccount: z.string().exactOptional(),
        redeemTo: z.enum(['SPOT', 'FLEXIBLE']).exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        purchaseId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [40607] }),
        positionId: z.string().meta({ examples: ['12345'] }),
        success: z.boolean().meta({ examples: [true] }),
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
      z.object({
        productId: z.string(),
        redeemAll: z.stringbool().exactOptional(),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        destAccount: z.string().exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        redeemId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [40607] }),
        success: z.boolean().meta({ examples: [true] }),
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
      z.object({
        positionId: z.string(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        redeemId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [40607] }),
        success: z.boolean().meta({ examples: [true] }),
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
      z.object({
        asset: z.string().exactOptional(),
        productId: z.string().exactOptional(),
        current: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [100] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        rows: z.array(
          z.object({
            totalAmount: z.string().meta({ examples: ['75.46000000'] }),
            tierAnnualPercentageRate: z.object({
              '0-5BTC': z.number().meta({ examples: [0.05] }),
              '5-10BTC': z.number().meta({ examples: [0.03] }),
            }),
            latestAnnualPercentageRate: z.string().meta({ examples: ['0.02599895'] }),
            yesterdayAirdropPercentageRate: z.string().meta({ examples: ['0.02599895'] }),
            asset: z.string().meta({ examples: ['USDT'] }),
            airDropAsset: z.string().meta({ examples: ['BETH'] }),
            canRedeem: z.boolean().meta({ examples: [true] }),
            collateralAmount: z.string().meta({ examples: ['232.23123213'] }),
            productId: z.string().meta({ examples: ['USDT001'] }),
            yesterdayRealTimeRewards: z.string().meta({ examples: ['0.10293829'] }),
            cumulativeBonusRewards: z.string().meta({ examples: ['0.22759183'] }),
            cumulativeRealTimeRewards: z.string().meta({ examples: ['0.22759183'] }),
            cumulativeTotalRewards: z.string().meta({ examples: ['0.45459183'] }),
            autoSubscribe: z.boolean().meta({ examples: [true] }),
          }),
        ),
        total: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1] }),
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
      z.object({
        asset: z.string().exactOptional(),
        positionId: z.string().exactOptional(),
        projectId: z.string().exactOptional(),
        current: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [100] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        rows: z.array(
          z.object({
            positionId: z.string().meta({ examples: ['123123'] }),
            parentPositionId: z.string().meta({ examples: ['123122'] }),
            projectId: z.string().meta({ examples: ['Axs*90'] }),
            asset: z.string().meta({ examples: ['AXS'] }),
            amount: z.string().meta({ examples: ['122.09202928'] }),
            purchaseTime: z.string().meta({ examples: ['1646182276000'] }),
            duration: z.string().meta({ examples: ['60'] }),
            accrualDays: z.string().meta({ examples: ['4'] }),
            rewardAsset: z.string().meta({ examples: ['AXS'] }),
            APY: z.string().meta({ examples: ['0.23'] }),
            rewardAmt: z.string().meta({ description: 'Earned amount', examples: ['5.17181528'] }),
            extraRewardAsset: z
              .string()
              .meta({ description: 'Rewards assets of extra staking type', examples: ['BNB'] }),
            extraRewardAPR: z
              .string()
              .meta({ description: 'APR of extra staking type', examples: ['0.0203'] }),
            estExtraRewardAmt: z
              .string()
              .meta({
                description: 'Rewards of extra staking type, distribute when order expires',
                examples: ['5.17181528'],
              }),
            nextPay: z
              .string()
              .meta({ description: 'Next estimated rewards payment', examples: ['1.29295383'] }),
            nextPayDate: z
              .string()
              .meta({ description: 'Next rewards payment date', examples: ['1646697600000'] }),
            payPeriod: z.string().meta({ description: 'Payment cycle', examples: ['1'] }),
            redeemAmountEarly: z
              .string()
              .meta({ description: 'Early redemption amount', examples: ['2802.24068892'] }),
            rewardsEndDate: z
              .string()
              .meta({ description: 'Rewards accrual end date', examples: ['1651449600000'] }),
            deliverDate: z
              .string()
              .meta({ description: 'Redemption arrival time', examples: ['1651536000000'] }),
            redeemPeriod: z.string().meta({ description: 'Redemption interval', examples: ['1'] }),
            redeemingAmt: z
              .string()
              .meta({ description: 'Amount under redemption', examples: ['232.2323'] }),
            redeemTo: z
              .string()
              .meta({
                description: 'Redeem to Flexible product or Spot wallet',
                examples: ['FLEXIBLE'],
              }),
            partialAmtDeliverDate: z
              .string()
              .meta({
                description: 'Arrival time of partial redemption amount of order',
                examples: ['1651536000000'],
              }),
            canRedeemEarly: z
              .boolean()
              .meta({
                description: 'When it is true, early redemption can be operated',
                examples: [true],
              }),
            canFastRedemption: z
              .boolean()
              .meta({
                description: 'When it is true, fast redemption can be operated',
                examples: [true],
              }),
            autoSubscribe: z
              .boolean()
              .meta({
                description: 'When it is true, auto staking can be operated',
                examples: [true],
              }),
            type: z
              .string()
              .meta({ description: 'Order type is auto subscribe or normal', examples: ['AUTO'] }),
            status: z.string().meta({ examples: ['HOLDING'] }),
            canReStake: z.boolean().meta({ examples: [true] }),
          }),
        ),
        total: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1] }),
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
      z.object({
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        totalAmountInBTC: z.string().meta({ examples: ['0.01067982'] }),
        totalAmountInUSDT: z.string().meta({ examples: ['77.13289230'] }),
        totalFlexibleAmountInBTC: z.string().meta({ examples: ['0.00000000'] }),
        totalFlexibleAmountInUSDT: z.string().meta({ examples: ['0.00000000'] }),
        totalLockedInBTC: z.string().meta({ examples: ['0.01067982'] }),
        totalLockedInUSDT: z.string().meta({ examples: ['77.13289230'] }),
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
      z.object({
        productId: z.string().exactOptional(),
        purchaseId: z.string().exactOptional(),
        asset: z.string().exactOptional(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        current: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [100] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        rows: z.array(
          z.object({
            amount: z.string().meta({ examples: ['100.00000000'] }),
            asset: z.string().meta({ examples: ['USDT'] }),
            time: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [1575018510000] }),
            purchaseId: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [26055] }),
            productId: z.string().meta({ examples: ['USDT001'] }),
            type: z
              .string()
              .meta({
                description:
                  'AUTO for auto subscribe, NORMAL for normal subscription, CONVERT for Locked to Flexible, LOAN for flexible loan collateral, AI for Auto Invest subscribe, TRANSFER for Locked Savings to Flexible',
                examples: ['AUTO'],
              }),
            sourceAccount: z
              .string()
              .meta({ description: 'SPOT, FUNDING, SPOTANDFUNDING', examples: ['SPOT'] }),
            amtFromSpot: z
              .string()
              .meta({
                description: 'Display if sourceAccount is SPOTANDFUNDING ',
                examples: ['30'],
              }),
            amtFromFunding: z
              .string()
              .meta({
                description: 'Display if sourceAccount is SPOTANDFUNDING',
                examples: ['70'],
              }),
            status: z
              .string()
              .meta({ description: 'PURCHASING/SUCCESS/FAILED', examples: ['SUCCESS'] }),
          }),
        ),
        total: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1] }),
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
      z.object({
        purchaseId: z.string().exactOptional(),
        asset: z.string().exactOptional(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        current: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [100] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        rows: z.array(
          z.object({
            positionId: z.string().meta({ examples: ['123123'] }),
            purchaseId: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [26055] }),
            projectId: z.string().meta({ examples: ['Axs*90'] }),
            time: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [1575018510000] }),
            asset: z.string().meta({ examples: ['BNB'] }),
            amount: z.string().meta({ examples: ['21312.23223'] }),
            lockPeriod: z.string().meta({ examples: ['30'] }),
            type: z
              .string()
              .meta({
                description:
                  'NORMAL for normal subscription, AUTO for auto-subscription order, ACTIVITY for activity order, TRIAL for trial fund order, RESTAKE for restake order',
                examples: ['AUTO'],
              }),
            sourceAccount: z
              .string()
              .meta({ description: 'SPOT, FUNDING, SPOTANDFUNDING', examples: ['SPOT'] }),
            amtFromSpot: z
              .string()
              .meta({
                description: 'Display if sourceAccount is SPOTANDFUNDING ',
                examples: ['30'],
              }),
            amtFromFunding: z
              .string()
              .meta({
                description: 'Display if sourceAccount is SPOTANDFUNDING',
                examples: ['70'],
              }),
            status: z
              .string()
              .meta({ description: 'PURCHASING/SUCCESS/FAILED', examples: ['SUCCESS'] }),
          }),
        ),
        total: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1] }),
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
      z.object({
        productId: z.string().exactOptional(),
        redeemId: z.string().exactOptional(),
        asset: z.string().exactOptional(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        current: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [100] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        rows: z.array(
          z.object({
            amount: z.string().meta({ examples: ['10.54000000'] }),
            asset: z.string().meta({ examples: ['USDT'] }),
            time: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [1577257222000] }),
            projectId: z.string().meta({ examples: ['USDT001'] }),
            redeemId: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [40607] }),
            destAccount: z.string().meta({ description: 'SPOT, FUNDING', examples: ['SPOT'] }),
            status: z.string().meta({ examples: ['PAID'] }),
          }),
        ),
        total: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1] }),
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
      z.object({
        positionId: z.string().exactOptional(),
        redeemId: z.string().exactOptional(),
        asset: z.string().exactOptional(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        current: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [100] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        rows: z.array(
          z.object({
            positionId: z.string().meta({ examples: ['123123'] }),
            redeemId: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [40607] }),
            time: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [1575018510000] }),
            asset: z.string().meta({ examples: ['BNB'] }),
            lockPeriod: z.string().meta({ examples: ['30'] }),
            amount: z.string().meta({ examples: ['21312.23223'] }),
            originalAmount: z.string().meta({ examples: ['21312.23223'] }),
            type: z
              .string()
              .meta({
                description:
                  'MATURE for redeem to Spot Wallet, NEW_TRANSFERRED for redeem to Flexible product, AHEAD for early redemption',
                examples: ['MATURE'],
              }),
            deliverDate: z.string().meta({ examples: ['1575018510000'] }),
            lossAmount: z
              .string()
              .meta({
                description: 'Loss of profit on early redemption',
                examples: ['0.00001232'],
              }),
            isComplete: z.boolean().meta({ examples: ['true,'] }),
            rewardAsset: z.string().meta({ examples: ['AXS'] }),
            rewardAmt: z.string().meta({ examples: ['5.17181528'] }),
            extraRewardAsset: z.string().meta({ examples: ['BNB'] }),
            estExtraRewardAmt: z.string().meta({ examples: ['5.17181528'] }),
            status: z.string().meta({ examples: ['PAID'] }),
          }),
        ),
        total: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1] }),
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
      z.object({
        productId: z.string().exactOptional(),
        asset: z.string().exactOptional(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        type: z.string(),
      }),
    )
    .output(
      z.object({
        rows: z.array(
          z.object({
            asset: z.string().meta({ examples: ['BUSD'] }),
            rewards: z.string().meta({ examples: ['0.00006408'] }),
            projectId: z.string().meta({ examples: ['USDT001'] }),
            type: z.string().meta({ examples: ['BONUS'] }),
            time: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [1577257222000] }),
          }),
        ),
        total: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [2] }),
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
      z.object({
        positionId: z.string().exactOptional(),
        asset: z.string().exactOptional(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [100] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        rows: z.array(
          z.object({
            positionId: z.string().meta({ examples: ['123123'] }),
            time: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [1577257222000] }),
            asset: z.string().meta({ examples: ['BNB'] }),
            lockPeriod: z.string().meta({ examples: ['30'] }),
            amount: z.string().meta({ examples: ['21312.23223'] }),
          }),
        ),
        total: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1] }),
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
      z.object({
        productId: z.string(),
        autoSubscribe: z.stringbool(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(z.object({ success: z.boolean().meta({ examples: [true] }) })),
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
      z.object({
        positionId: z.string(),
        autoSubscribe: z.stringbool(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(z.object({ success: z.boolean().meta({ examples: [true] }) })),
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
      z.object({
        productId: z.string(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(z.object({ leftPersonalQuota: z.string().meta({ examples: ['1000'] }) })),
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
      z.object({
        projectId: z.string(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(z.object({ leftPersonalQuota: z.string().meta({ examples: ['1000'] }) })),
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
      z.object({
        productId: z.string(),
        amount: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        totalAmount: z.string().meta({ examples: ['1232.32230982'] }),
        rewardAsset: z.string().meta({ examples: ['BUSD'] }),
        airDropAsset: z.string().meta({ examples: ['BETH'] }),
        estDailyBonusRewards: z.string().meta({ examples: ['0.22759183'] }),
        estDailyRealTimeRewards: z.string().meta({ examples: ['0.22759183'] }),
        estDailyAirdropRewards: z.string().meta({ examples: ['0.22759183'] }),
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
      z.object({
        projectId: z.string(),
        amount: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        autoSubscribe: z.stringbool().exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.array(
        z.object({
          rewardAsset: z.string().meta({ examples: ['AXS'] }),
          totalRewardAmt: z.string().meta({ examples: ['5.17181528'] }),
          extraRewardAsset: z.string().meta({ examples: ['BNB'] }),
          estTotalExtraRewardAmt: z.string().meta({ examples: ['5.17181528'] }),
          nextPay: z.string().meta({ examples: ['1.29295383'] }),
          nextPayDate: z.string().meta({ examples: ['1646697600000'] }),
          valueDate: z.string().meta({ examples: ['1646697600000'] }),
          rewardsEndDate: z.string().meta({ examples: ['1651449600000'] }),
          deliverDate: z.string().meta({ examples: ['1651536000000'] }),
          nextSubscriptionDate: z.string().meta({ examples: ['1651536000000'] }),
        }),
      ),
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
      z.object({
        positionId: z.string(),
        redeemTo: z.enum(['SPOT', 'FLEXIBLE']).exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(z.object({ success: z.boolean().meta({ examples: [true] }) })),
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
      z.object({
        productId: z.string(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        current: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [100] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        rows: z.array(
          z.object({
            productId: z.string().meta({ examples: ['BUSD001'] }),
            asset: z.string().meta({ examples: ['BUSD'] }),
            annualPercentageRate: z.string().meta({ examples: ['0.00006408'] }),
            time: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [1577233578000] }),
          }),
        ),
        total: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1] }),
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
      z.object({
        productId: z.string().exactOptional(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        current: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [100] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        rows: z.array(
          z.object({
            amount: z.string().meta({ examples: ['100.00000000'] }),
            productId: z.string().meta({ examples: ['BUSD001'] }),
            asset: z.string().meta({ examples: ['USDT'] }),
            createTime: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [1575018510000] }),
            type: z.string().meta({ examples: ['REPAY'] }),
            productName: z.string().meta({ examples: ['USDT'] }),
            orderId: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [26055] }),
          }),
        ),
        total: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1] }),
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
      z.object({
        optionType: z.enum(['CALL', 'PUT']),
        exercisedCoin: z.string(),
        investCoin: z.string(),
        pageSize: z.string().exactOptional(),
        pageIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        total: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1] }),
        list: z.array(
          z.object({
            id: z.string().meta({ examples: ['741590'] }),
            investCoin: z.string().meta({ examples: ['USDT'] }),
            exercisedCoin: z.string().meta({ examples: ['BNB'] }),
            strikePrice: z.string().meta({ examples: ['380'] }),
            duration: z.int32().meta({ examples: [4] }),
            settleDate: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [1709020800000] }),
            purchaseDecimal: z.int32().meta({ examples: [8] }),
            purchaseEndTime: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [1708934400000] }),
            canPurchase: z.boolean().meta({ examples: [true] }),
            apr: z.string().meta({ examples: ['0.6076'] }),
            orderId: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [8257205859] }),
            minAmount: z.string().meta({ examples: ['0.1'] }),
            maxAmount: z.string().meta({ examples: ['25265.7'] }),
            createTimestamp: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [1708560084000] }),
            optionType: z.string().meta({ examples: ['PUT'] }),
            isAutoCompoundEnable: z.boolean().meta({ examples: [true] }),
            autoCompoundPlanList: z.array(z.string()).meta({ examples: [['STANDARD', 'ADVANCE']] }),
          }),
        ),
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
      z.object({
        id: z.string(),
        orderId: z.string(),
        depositAmount: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        autoCompoundPlan: z.enum(['NONE', 'STANDARD', 'ADVANCE']),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z
        .looseObject({
          positionId: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ examples: [10208824] }),
          investCoin: z.string().meta({ examples: ['BNB'] }),
          exercisedCoin: z.string().meta({ examples: ['USDT'] }),
          subscriptionAmount: z.string().meta({ examples: ['0.002'] }),
          duration: z.int32().meta({ examples: [4] }),
          autoCompoundPlan: z
            .string()
            .meta({
              description:
                "STANDARD, ADVANCED, this field won't display when autocompound is set to None",
              examples: ['STANDARD'],
            }),
          strikePrice: z.string().meta({ examples: ['380'] }),
          settleDate: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ examples: [1709020800000] }),
          purchaseStatus: z.string().meta({ examples: ['PURCHASE_SUCCESS'] }),
          apr: z.string().meta({ examples: ['0.7397'] }),
          orderId: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ examples: [8259117597] }),
          purchaseTime: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ examples: [1708677583874] }),
          'optionType"': z
            .string()
            .meta({ examples: ['CALL'] })
            .exactOptional(),
        })
        .refine((val) => ['optionType'].every((key) => key in val)),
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
      z.object({
        status: z
          .enum([
            'PENDING',
            'PURCHASE_SUCCESS',
            'SETTLED',
            'PURCHASE_FAIL',
            'REFUNDING',
            'REFUND_SUCCESS',
            'SETTLING',
          ])
          .exactOptional(),
        pageSize: z.string().exactOptional(),
        pageIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        total: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1] }),
        list: z.array(
          z.object({
            id: z.string().meta({ examples: ['741590'] }),
            investCoin: z.string().meta({ examples: ['USDT'] }),
            exercisedCoin: z.string().meta({ examples: ['BNB'] }),
            subscriptionAmount: z.string().meta({ examples: ['0.5'] }),
            strikePrice: z.string().meta({ examples: ['380'] }),
            duration: z.int32().meta({ examples: [4] }),
            settleDate: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [1709020800000] }),
            purchaseStatus: z.string().meta({ examples: ['PURCHASE_SUCCESS'] }),
            apr: z.string().meta({ examples: ['0.0365'] }),
            orderId: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [7973677530] }),
            purchaseEndTime: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [1708329600000] }),
            optionType: z.string().meta({ examples: ['PUT'] }),
            autoCompoundPlan: z.string().meta({ examples: ['STANDARD'] }),
          }),
        ),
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
      z.object({
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        totalAmountInBTC: z
          .string()
          .meta({ description: 'Total BTC amounts in Dual Investment', examples: ['0.01067982'] }),
        totalAmountInUSDT: z
          .string()
          .meta({
            description: 'Total USDT equivalents in BTC in Dual Investment',
            examples: ['77.13289230'],
          }),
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
      z.object({
        positionId: z.coerce.bigint().pipe(z.int64()),
        autoCompoundPlan: z.enum(['NONE', 'STANDARD', 'ADVANCE']),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(
      z.object({
        positionId: z.string().meta({ examples: [123456789] }),
        autoCompoundPlan: z
          .string()
          .meta({ description: 'NONE, STANDARD, ADVANCED', examples: ['ADVANCED'] }),
      }),
    ),
}
