import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AccountSchema,
  AggTradeSchema,
  BookTickerListSchema,
  BookTickerSchema,
  DayTickerListSchema,
  DayTickerSchema,
  MyTradeSchema,
  OcoOrderSchema,
  OrderDetailsSchema,
  OrderResponseAckSchema,
  OrderResponseFullSchema,
  OrderResponseResultSchema,
  OrderSchema,
  PriceTickerListSchema,
  PriceTickerSchema,
  TickerListSchema,
  TickerSchema,
  TradeSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV3Ping: t.procedure.output(v.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV3Time: t.procedure
    .output(
      v.object({
        serverTime: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [1499827319559] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3ExchangeInfo: t.procedure
    .input(
      v.partial(
        v.object({
          symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
          symbols: v.pipe(v.string(), v.metadata({ examples: ['["BTCUSDT","BNBBTC"]'] })),
          permissions: v.pipe(
            v.string(),
            v.metadata({ examples: ["'SPOT' or ['MARGIN','LEVERAGED']"] }),
          ),
        }),
      ),
    )
    .output(
      v.object({
        timezone: v.pipe(v.string(), v.metadata({ examples: ['UTC'] })),
        serverTime: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [1592882214236] }),
        ),
        rateLimits: v.array(
          v.object({
            rateLimitType: v.pipe(v.string(), v.metadata({ examples: ['REQUEST_WEIGHT'] })),
            interval: v.pipe(v.string(), v.metadata({ examples: ['MINUTE'] })),
            intervalNum: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.metadata({ examples: [1] }),
            ),
            limit: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.metadata({ examples: [1200] }),
            ),
          }),
        ),
        exchangeFilters: v.array(v.object({})),
        symbols: v.array(
          v.object({
            symbol: v.pipe(v.string(), v.metadata({ examples: ['ETHBTC'] })),
            status: v.pipe(v.string(), v.metadata({ examples: ['TRADING'] })),
            baseAsset: v.pipe(v.string(), v.metadata({ examples: ['ETH'] })),
            baseAssetPrecision: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.metadata({ examples: [8] }),
            ),
            quoteAsset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
            quoteAssetPrecision: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.metadata({ examples: [8] }),
            ),
            baseCommissionPrecision: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.metadata({ examples: [8] }),
            ),
            quoteCommissionPrecision: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.metadata({ examples: [8] }),
            ),
            orderTypes: v.array(v.pipe(v.string(), v.metadata({ examples: ['LIMIT'] }))),
            icebergAllowed: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
            ocoAllowed: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
            otoAllowed: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
            quoteOrderQtyMarketAllowed: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
            allowTrailingStop: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
            cancelReplaceAllowed: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
            isSpotTradingAllowed: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
            isMarginTradingAllowed: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
            filters: v.array(
              v.object({
                filterType: v.pipe(v.string(), v.metadata({ examples: ['PRICE_FILTER'] })),
                minPrice: v.pipe(v.string(), v.metadata({ examples: ['0.00000100'] })),
                maxPrice: v.pipe(v.string(), v.metadata({ examples: ['100000.00000000'] })),
                tickSize: v.pipe(v.string(), v.metadata({ examples: ['0.00000100'] })),
              }),
            ),
            permissions: v.array(v.pipe(v.string(), v.metadata({ examples: ['SPOT'] }))),
            permissionSets: v.array(
              v.array(v.pipe(v.string(), v.metadata({ examples: [['SPOT', 'MARGIN']] }))),
            ),
            defaultSelfTradePreventionMode: v.pipe(v.string(), v.metadata({ examples: ['NONE'] })),
            allowedSelfTradePreventionModes: v.array(
              v.pipe(v.string(), v.metadata({ examples: ['NONE'] })),
            ),
          }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Depth: t.procedure
    .input(
      v.object({
        symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.maxValue(5000),
            ),
            100,
          ),
          v.metadata({ examples: [100] }),
        ),
      }),
    )
    .output(
      v.object({
        lastUpdateId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        bids: v.array(v.array(v.string())),
        asks: v.array(v.array(v.string())),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Trades: t.procedure
    .input(
      v.object({
        symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
        limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [5] }),
          ),
        ),
      }),
    )
    .output(v.array(TradeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3HistoricalTrades: t.procedure
    .input(
      v.object({
        symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
        limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [5] }),
          ),
        ),
        fromId: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    )
    .output(v.array(TradeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AggTrades: t.procedure
    .input(
      v.object({
        symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
        fromId: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        startTime: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        endTime: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [5] }),
          ),
        ),
      }),
    )
    .output(v.array(AggTradeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Klines: t.procedure
    .input(
      v.object({
        symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
        interval: v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: ['"1m"'] }),
        ),
        startTime: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        endTime: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        timeZone: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [5] }),
          ),
        ),
      }),
    )
    .output(
      v.array(
        v.pipe(
          v.array(
            v.union([
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.string(),
            ]),
          ),
          v.metadata({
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3UiKlines: t.procedure
    .input(
      v.object({
        symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
        interval: v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: ['"1m"'] }),
        ),
        startTime: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        endTime: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        timeZone: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [5] }),
          ),
        ),
      }),
    )
    .output(
      v.array(
        v.pipe(
          v.array(
            v.union([
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.string(),
            ]),
          ),
          v.metadata({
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AvgPrice: t.procedure
    .input(v.object({ symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })) }))
    .output(
      v.object({
        mins: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Average price interval (in minutes)'),
          v.metadata({ examples: [5] }),
        ),
        price: v.pipe(
          v.string(),
          v.description('Average price'),
          v.metadata({ examples: ['9.35751834'] }),
        ),
        closeTime: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Last trade time'),
          v.metadata({ examples: [1694061154503] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Ticker24hr: t.procedure
    .input(
      v.partial(
        v.object({
          symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
          symbols: v.pipe(v.string(), v.metadata({ examples: ['["BTCUSDT","BNBBTC"]'] })),
          type: v.pipe(v.picklist(['FULL', 'MINI']), v.metadata({ examples: ['FULL'] })),
        }),
      ),
    )
    .output(v.union([TickerSchema, TickerListSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3TickerTradingDay: t.procedure
    .input(
      v.partial(
        v.object({
          symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
          symbols: v.pipe(v.string(), v.metadata({ examples: ['["BTCUSDT","BNBBTC"]'] })),
          timeZone: v.string(),
          type: v.pipe(v.picklist(['FULL', 'MINI']), v.metadata({ examples: ['FULL'] })),
        }),
      ),
    )
    .output(v.union([DayTickerSchema, DayTickerListSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3TickerPrice: t.procedure
    .input(
      v.partial(
        v.object({
          symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
          symbols: v.pipe(v.string(), v.metadata({ examples: ['["BTCUSDT","BNBBTC"]'] })),
        }),
      ),
    )
    .output(v.union([PriceTickerSchema, PriceTickerListSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3TickerBookTicker: t.procedure
    .input(
      v.partial(
        v.object({
          symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
          symbols: v.pipe(v.string(), v.metadata({ examples: ['["BTCUSDT","BNBBTC"]'] })),
        }),
      ),
    )
    .output(v.union([BookTickerSchema, BookTickerListSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Ticker: t.procedure
    .input(
      v.partial(
        v.object({
          symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
          symbols: v.pipe(v.string(), v.metadata({ examples: ['["BTCUSDT","BNBBTC"]'] })),
          windowSize: v.string(),
          type: v.string(),
        }),
      ),
    )
    .output(
      v.object({
        symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBBTC'] })),
        priceChange: v.pipe(v.string(), v.metadata({ examples: ['-8.00000000'] })),
        priceChangePercent: v.pipe(v.string(), v.metadata({ examples: ['-88.889'] })),
        weightedAvgPrice: v.pipe(v.string(), v.metadata({ examples: ['2.60427807'] })),
        openPrice: v.pipe(v.string(), v.metadata({ examples: ['9.00000000'] })),
        highPrice: v.pipe(v.string(), v.metadata({ examples: ['9.00000000'] })),
        lowPrice: v.pipe(v.string(), v.metadata({ examples: ['1.00000000'] })),
        lastPrice: v.pipe(v.string(), v.metadata({ examples: ['1.00000000'] })),
        volume: v.pipe(v.string(), v.metadata({ examples: ['187.00000000'] })),
        quoteVolume: v.pipe(v.string(), v.metadata({ examples: ['487.00000000'] })),
        openTime: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [1641859200000] }),
        ),
        closeTime: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [1642031999999] }),
        ),
        firstId: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [0] }),
        ),
        lastId: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [60] }),
        ),
        count: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [61] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3OrderTest: t.procedure
    .input(
      v.object({
        symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
        side: v.pipe(v.picklist(['SELL', 'BUY']), v.metadata({ examples: ['SELL'] })),
        type: v.pipe(
          v.picklist([
            'LIMIT',
            'MARKET',
            'STOP_LOSS',
            'STOP_LOSS_LIMIT',
            'TAKE_PROFIT',
            'TAKE_PROFIT_LIMIT',
            'LIMIT_MAKER',
          ]),
          v.metadata({ examples: ['LIMIT'] }),
        ),
        timeInForce: v.optional(
          v.pipe(v.picklist(['GTC', 'IOC', 'FOK']), v.metadata({ examples: ['GTC'] })),
        ),
        quantity: v.optional(v.pipe(v.number(), v.metadata({ examples: [1] }))),
        quoteOrderQty: v.optional(v.number()),
        price: v.optional(v.pipe(v.number(), v.metadata({ examples: [219] }))),
        newClientOrderId: v.optional(v.string()),
        strategyId: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        strategyType: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        stopPrice: v.optional(v.pipe(v.number(), v.metadata({ examples: [221.01] }))),
        trailingDelta: v.optional(v.number()),
        icebergQty: v.optional(v.number()),
        newOrderRespType: v.optional(v.picklist(['ACK', 'RESULT', 'FULL'])),
        recvWindow: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [5000] }),
          ),
        ),
        computeCommissionRates: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
        timestamp: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        signature: v.string(),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Order: t.procedure
    .input(
      v.object({
        symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
        orderId: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        origClientOrderId: v.optional(v.string()),
        recvWindow: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [5000] }),
          ),
        ),
        timestamp: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        signature: v.string(),
      }),
    )
    .output(OrderDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3Order: t.procedure
    .input(
      v.object({
        symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
        side: v.pipe(v.picklist(['SELL', 'BUY']), v.metadata({ examples: ['SELL'] })),
        type: v.pipe(
          v.picklist([
            'LIMIT',
            'MARKET',
            'STOP_LOSS',
            'STOP_LOSS_LIMIT',
            'TAKE_PROFIT',
            'TAKE_PROFIT_LIMIT',
            'LIMIT_MAKER',
          ]),
          v.metadata({ examples: ['LIMIT'] }),
        ),
        timeInForce: v.optional(
          v.pipe(v.picklist(['GTC', 'IOC', 'FOK']), v.metadata({ examples: ['GTC'] })),
        ),
        quantity: v.optional(v.pipe(v.number(), v.metadata({ examples: [1] }))),
        quoteOrderQty: v.optional(v.number()),
        price: v.optional(v.pipe(v.number(), v.metadata({ examples: [219] }))),
        newClientOrderId: v.optional(v.string()),
        strategyId: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        strategyType: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        stopPrice: v.optional(v.pipe(v.number(), v.metadata({ examples: [221.01] }))),
        trailingDelta: v.optional(v.number()),
        icebergQty: v.optional(v.number()),
        newOrderRespType: v.optional(v.picklist(['ACK', 'RESULT', 'FULL'])),
        selfTradePreventionMode: v.optional(
          v.pipe(
            v.picklist(['EXPIRE_TAKER', 'EXPIRE_MAKER', 'EXPIRE_BOTH', 'NONE']),
            v.metadata({ examples: ['EXPIRE_TAKER'] }),
          ),
        ),
        recvWindow: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [5000] }),
          ),
        ),
        timestamp: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        signature: v.string(),
      }),
    )
    .output(v.union([OrderResponseAckSchema, OrderResponseResultSchema, OrderResponseFullSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3Order: t.procedure
    .input(
      v.object({
        symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
        orderId: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        origClientOrderId: v.optional(v.string()),
        newClientOrderId: v.optional(v.string()),
        cancelRestrictions: v.optional(
          v.pipe(
            v.picklist(['ONLY_NEW', 'ONLY_PARTIALLY_FILLED']),
            v.metadata({ examples: ['ONLY_NEW'] }),
          ),
        ),
        recvWindow: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [5000] }),
          ),
        ),
        timestamp: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        signature: v.string(),
      }),
    )
    .output(OrderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3OrderCancelReplace: t.procedure
    .input(
      v.object({
        symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
        side: v.pipe(v.picklist(['SELL', 'BUY']), v.metadata({ examples: ['SELL'] })),
        type: v.pipe(
          v.picklist([
            'LIMIT',
            'MARKET',
            'STOP_LOSS',
            'STOP_LOSS_LIMIT',
            'TAKE_PROFIT',
            'TAKE_PROFIT_LIMIT',
            'LIMIT_MAKER',
          ]),
          v.metadata({ examples: ['LIMIT'] }),
        ),
        cancelReplaceMode: v.pipe(v.string(), v.metadata({ examples: ['STOP_ON_FAILURE'] })),
        cancelRestrictions: v.optional(
          v.pipe(
            v.picklist(['ONLY_NEW', 'ONLY_PARTIALLY_FILLED']),
            v.metadata({ examples: ['ONLY_NEW'] }),
          ),
        ),
        timeInForce: v.optional(
          v.pipe(v.picklist(['GTC', 'IOC', 'FOK']), v.metadata({ examples: ['GTC'] })),
        ),
        quantity: v.optional(v.pipe(v.number(), v.metadata({ examples: [1] }))),
        quoteOrderQty: v.optional(v.number()),
        price: v.optional(v.pipe(v.number(), v.metadata({ examples: [219] }))),
        cancelNewClientOrderId: v.optional(v.string()),
        cancelOrigClientOrderId: v.optional(v.string()),
        cancelOrderId: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [12] }),
          ),
        ),
        newClientOrderId: v.optional(v.string()),
        strategyId: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        strategyType: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        stopPrice: v.optional(v.pipe(v.number(), v.metadata({ examples: [221.01] }))),
        trailingDelta: v.optional(v.number()),
        icebergQty: v.optional(v.number()),
        newOrderRespType: v.optional(v.picklist(['ACK', 'RESULT', 'FULL'])),
        selfTradePreventionMode: v.optional(
          v.pipe(
            v.picklist(['EXPIRE_TAKER', 'EXPIRE_MAKER', 'EXPIRE_BOTH', 'NONE']),
            v.metadata({ examples: ['EXPIRE_TAKER'] }),
          ),
        ),
        recvWindow: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [5000] }),
          ),
        ),
        timestamp: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        signature: v.string(),
      }),
    )
    .output(
      v.object({
        cancelResult: v.pipe(v.string(), v.metadata({ examples: ['SUCCESS'] })),
        newOrderResult: v.pipe(v.string(), v.metadata({ examples: ['SUCCESS'] })),
        cancelResponse: v.object({
          symbol: v.pipe(v.string(), v.metadata({ examples: ['BTCUSDT'] })),
          origClientOrderId: v.pipe(
            v.string(),
            v.metadata({ examples: ['DnLo3vTAQcjha43lAZhZ0y'] }),
          ),
          orderId: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [9] }),
          ),
          orderListId: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [-1] }),
          ),
          clientOrderId: v.pipe(v.string(), v.metadata({ examples: ['osxN3JXAtJvKvCqGeMWMVR'] })),
          price: v.pipe(v.string(), v.metadata({ examples: ['0.01000000'] })),
          origQty: v.pipe(v.string(), v.metadata({ examples: ['0.000100'] })),
          executedQty: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
          cummulativeQuoteQty: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
          status: v.pipe(v.string(), v.metadata({ examples: ['CANCELED'] })),
          timeInForce: v.pipe(v.string(), v.metadata({ examples: ['GTC'] })),
          type: v.pipe(v.string(), v.metadata({ examples: ['LIMIT'] })),
          side: v.pipe(v.string(), v.metadata({ examples: ['SELL'] })),
          selfTradePreventionMode: v.pipe(v.string(), v.metadata({ examples: ['NONE'] })),
          transactTime: v.optional(
            v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.metadata({ examples: [1507725176595] }),
            ),
          ),
        }),
        newOrderResponse: v.object({
          symbol: v.pipe(v.string(), v.metadata({ examples: ['BTCUSDT'] })),
          orderId: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [10] }),
          ),
          orderListId: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [-1] }),
          ),
          clientOrderId: v.pipe(v.string(), v.metadata({ examples: ['wOceeeOzNORyLiQfw7jd8S'] })),
          transactTime: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [1652928801803] }),
          ),
          price: v.pipe(v.string(), v.metadata({ examples: ['0.02000000'] })),
          origQty: v.pipe(v.string(), v.metadata({ examples: ['0.040000'] })),
          executedQty: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
          cummulativeQuoteQty: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
          status: v.pipe(v.string(), v.metadata({ examples: ['NEW'] })),
          timeInForce: v.pipe(v.string(), v.metadata({ examples: ['GTC'] })),
          type: v.pipe(v.string(), v.metadata({ examples: ['LIMIT'] })),
          side: v.pipe(v.string(), v.metadata({ examples: ['BUY'] })),
          workingTime: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [1669277163808] }),
          ),
          fills: v.pipe(v.array(v.string()), v.maxLength(0)),
          selfTradePreventionMode: v.pipe(v.string(), v.metadata({ examples: ['NONE'] })),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3OpenOrders: t.procedure
    .input(
      v.object({
        symbol: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] }))),
        recvWindow: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [5000] }),
          ),
        ),
        timestamp: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        signature: v.string(),
      }),
    )
    .output(v.array(OrderDetailsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3OpenOrders: t.procedure
    .input(
      v.object({
        symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
        recvWindow: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [5000] }),
          ),
        ),
        timestamp: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        signature: v.string(),
      }),
    )
    .output(v.array(v.union([OrderSchema, OcoOrderSchema])))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AllOrders: t.procedure
    .input(
      v.object({
        symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
        orderId: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        startTime: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        endTime: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [5] }),
          ),
        ),
        recvWindow: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [5000] }),
          ),
        ),
        timestamp: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        signature: v.string(),
      }),
    )
    .output(v.array(OrderDetailsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3OrderListOco: t.procedure
    .input(
      v.object({
        symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
        listClientOrderId: v.optional(v.string()),
        side: v.pipe(v.picklist(['SELL', 'BUY']), v.metadata({ examples: ['SELL'] })),
        quantity: v.pipe(v.number(), v.metadata({ examples: [1] })),
        aboveType: v.string(),
        aboveClientOrderId: v.optional(v.string()),
        aboveIcebergQty: v.optional(v.number()),
        abovePrice: v.optional(v.number()),
        aboveStopPrice: v.optional(v.number()),
        aboveTrailingDelta: v.optional(v.number()),
        aboveTimeInForce: v.optional(
          v.pipe(v.picklist(['GTC', 'IOC', 'FOK']), v.metadata({ examples: ['GTC'] })),
        ),
        aboveStrategyId: v.optional(v.number()),
        aboveStrategyType: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        belowType: v.string(),
        belowClientOrderId: v.optional(v.string()),
        belowIcebergQty: v.optional(v.number()),
        belowPrice: v.optional(v.number()),
        belowStopPrice: v.optional(v.number()),
        belowTrailingDelta: v.optional(v.number()),
        belowTimeInForce: v.optional(
          v.pipe(v.picklist(['GTC', 'IOC', 'FOK']), v.metadata({ examples: ['GTC'] })),
        ),
        belowStrategyId: v.optional(v.number()),
        belowStrategyType: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        newOrderRespType: v.optional(v.picklist(['ACK', 'RESULT', 'FULL'])),
        selfTradePreventionMode: v.optional(
          v.pipe(
            v.picklist(['EXPIRE_TAKER', 'EXPIRE_MAKER', 'EXPIRE_BOTH', 'NONE']),
            v.metadata({ examples: ['EXPIRE_TAKER'] }),
          ),
        ),
        recvWindow: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [5000] }),
          ),
        ),
        timestamp: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        signature: v.string(),
      }),
    )
    .output(
      v.object({
        orderListId: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [1] }),
        ),
        contingencyType: v.pipe(v.string(), v.metadata({ examples: ['OCO'] })),
        listStatusType: v.pipe(v.string(), v.metadata({ examples: ['EXEC_STARTED'] })),
        listOrderStatus: v.pipe(v.string(), v.metadata({ examples: ['EXECUTING'] })),
        listClientOrderId: v.pipe(v.string(), v.metadata({ examples: ['lH1YDkuQKWiXVXHPSKYEIp'] })),
        transactionTime: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [1710485608839] }),
        ),
        symbol: v.pipe(v.string(), v.metadata({ examples: ['LTCBTC'] })),
        orders: v.array(
          v.pipe(
            v.object({
              symbol: v.string(),
              orderId: v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              clientOrderId: v.string(),
            }),
            v.metadata({
              examples: [
                [
                  { symbol: 'LTCBTC', orderId: 10, clientOrderId: '44nZvqpemY7sVYgPYbvPih' },
                  { symbol: 'LTCBTC', orderId: 11, clientOrderId: 'NuMp0nVYnciDiFmVqfpBqK' },
                ],
              ],
            }),
          ),
        ),
        orderReports: v.pipe(
          v.array(
            v.object({
              symbol: v.string(),
              orderId: v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              orderListId: v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              clientOrderId: v.string(),
              transactTime: v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              price: v.string(),
              origQty: v.string(),
              executedQty: v.string(),
              cummulativeQuoteQty: v.string(),
              status: v.string(),
              timeInForce: v.string(),
              type: v.string(),
              side: v.string(),
              stopPrice: v.string(),
              workingTime: v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              selfTradePreventionMode: v.string(),
            }),
          ),
          v.metadata({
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
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3OrderListOto: t.procedure
    .input(
      v.object({
        symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
        listClientOrderId: v.optional(v.string()),
        newOrderRespType: v.optional(v.picklist(['ACK', 'RESULT', 'FULL'])),
        selfTradePreventionMode: v.optional(
          v.pipe(
            v.picklist(['EXPIRE_TAKER', 'EXPIRE_MAKER', 'EXPIRE_BOTH', 'NONE']),
            v.metadata({ examples: ['EXPIRE_TAKER'] }),
          ),
        ),
        workingType: v.picklist(['LIMIT', 'LIMIT_MAKER']),
        workingSide: v.picklist(['BUY', 'SELL']),
        workingClientOrderId: v.optional(v.string()),
        workingPrice: v.number(),
        workingQuantity: v.number(),
        workingIcebergQty: v.number(),
        workingTimeInForce: v.optional(v.picklist(['GTC', 'IOC', 'FOK'])),
        workingStrategyId: v.optional(v.number()),
        workingStrategyType: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        pendingType: v.picklist([
          'LIMIT',
          'MARKET',
          'STOP_LOSS',
          'STOP_LOSS_LIMIT',
          'TAKE_PROFIT',
          'TAKE_PROFIT_LIMIT',
          'LIMIT_MAKER',
        ]),
        pendingSide: v.picklist(['BUY', 'SELL']),
        pendingClientOrderId: v.optional(v.string()),
        pendingPrice: v.optional(v.number()),
        pendingStopPrice: v.optional(v.number()),
        pendingTrailingDelta: v.optional(v.number()),
        pendingQuantity: v.number(),
        pendingIcebergQty: v.optional(v.number()),
        pendingTimeInForce: v.optional(v.picklist(['GTC', 'IOC', 'FOK'])),
        pendingStrategyId: v.optional(v.number()),
        pendingStrategyType: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        timestamp: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        signature: v.string(),
      }),
    )
    .output(
      v.object({
        orderListId: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [0] }),
        ),
        contingencyType: v.pipe(v.string(), v.metadata({ examples: ['OTO'] })),
        listStatusType: v.pipe(v.string(), v.metadata({ examples: ['EXEC_STARTED'] })),
        listOrderStatus: v.pipe(v.string(), v.metadata({ examples: ['EXECUTING'] })),
        listClientOrderId: v.pipe(v.string(), v.metadata({ examples: ['yl2ERtcar1o25zcWtqVBTC'] })),
        transactionTime: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [1712289389158] }),
        ),
        symbol: v.pipe(v.string(), v.metadata({ examples: ['LTCBTC'] })),
        orders: v.array(
          v.pipe(
            v.object({
              symbol: v.string(),
              orderId: v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              clientOrderId: v.string(),
            }),
            v.metadata({
              examples: [
                [
                  { symbol: 'LTCBTC', orderId: 4, clientOrderId: 'Bq17mn9fP6vyCn75Jw1xya' },
                  { symbol: 'LTCBTC', orderId: 5, clientOrderId: 'arLFo0zGJVDE69cvGBaU0d' },
                ],
              ],
            }),
          ),
        ),
        orderReports: v.array(
          v.pipe(
            v.object({
              symbol: v.string(),
              orderId: v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              orderListId: v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              clientOrderId: v.string(),
              transactTime: v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              price: v.string(),
              origQty: v.string(),
              executedQty: v.string(),
              cummulativeQuoteQty: v.string(),
              status: v.string(),
              timeInForce: v.string(),
              type: v.string(),
              side: v.string(),
              workingTime: v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              selfTradePreventionMode: v.string(),
            }),
            v.metadata({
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
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3OrderListOtoco: t.procedure
    .input(
      v.object({
        symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
        listClientOrderId: v.optional(v.string()),
        newOrderRespType: v.optional(v.picklist(['ACK', 'RESULT', 'FULL'])),
        selfTradePreventionMode: v.optional(
          v.pipe(
            v.picklist(['EXPIRE_TAKER', 'EXPIRE_MAKER', 'EXPIRE_BOTH', 'NONE']),
            v.metadata({ examples: ['EXPIRE_TAKER'] }),
          ),
        ),
        workingType: v.picklist(['LIMIT', 'LIMIT_MAKER']),
        workingSide: v.picklist(['BUY', 'SELL']),
        workingClientOrderId: v.optional(v.string()),
        workingPrice: v.number(),
        workingQuantity: v.number(),
        workingIcebergQty: v.number(),
        workingTimeInForce: v.optional(v.picklist(['GTC', 'IOC', 'FOK'])),
        workingStrategyId: v.optional(v.number()),
        workingStrategyType: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        pendingSide: v.picklist(['BUY', 'SELL']),
        pendingQuantity: v.number(),
        pendingAboveType: v.picklist(['LIMIT_MAKER', 'STOP_LOSS', 'STOP_LOSS_LIMIT']),
        pendingAboveClientOrderId: v.optional(v.string()),
        pendingAbovePrice: v.optional(v.number()),
        pendingAboveStopPrice: v.optional(v.number()),
        pendingAboveTrailingDelta: v.optional(v.number()),
        pendingAboveIcebergQty: v.optional(v.number()),
        pendingAboveTimeInForce: v.optional(v.picklist(['GTC', 'IOC', 'FOK'])),
        pendingAboveStrategyId: v.optional(v.number()),
        pendingAboveStrategyType: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        pendingBelowType: v.optional(v.picklist(['LIMIT_MAKER', 'STOP_LOSS', 'STOP_LOSS_LIMIT'])),
        pendingBelowClientOrderId: v.optional(v.string()),
        pendingBelowPrice: v.optional(v.number()),
        pendingBelowStopPrice: v.optional(v.number()),
        pendingBelowTrailingDelta: v.optional(v.number()),
        pendingBelowIcebergQty: v.optional(v.number()),
        pendingBelowTimeInForce: v.optional(v.picklist(['GTC', 'IOC', 'FOK'])),
        pendingBelowStrategyId: v.optional(v.number()),
        pendingBelowStrategyType: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        recvWindow: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [5000] }),
          ),
        ),
        timestamp: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        signature: v.string(),
      }),
    )
    .output(
      v.object({
        orderListId: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [1] }),
        ),
        contingencyType: v.pipe(v.string(), v.metadata({ examples: ['OTOCO'] })),
        listStatusType: v.pipe(v.string(), v.metadata({ examples: ['EXEC_STARTED'] })),
        listOrderStatus: v.pipe(v.string(), v.metadata({ examples: ['EXECUTING'] })),
        listClientOrderId: v.pipe(v.string(), v.metadata({ examples: ['RumwQpBaDctlUu5jyG5rs0'] })),
        transactionTime: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [1712291372842] }),
        ),
        symbol: v.pipe(v.string(), v.metadata({ examples: ['LTCBTC'] })),
        orders: v.array(
          v.pipe(
            v.object({
              symbol: v.string(),
              orderId: v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              clientOrderId: v.string(),
            }),
            v.metadata({
              examples: [
                [
                  { symbol: 'LTCBTC', orderId: 6, clientOrderId: 'fM9Y4m23IFJVCQmIrlUmMK' },
                  { symbol: 'LTCBTC', orderId: 7, clientOrderId: '6pcQbFIzTXGZQ1e2MkGDq4' },
                  { symbol: 'LTCBTC', orderId: 8, clientOrderId: 'r4JMv9cwAYYUwwBZfbussx' },
                ],
              ],
            }),
          ),
        ),
        orderReports: v.array(
          v.pipe(
            v.object({
              symbol: v.string(),
              orderId: v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              orderListId: v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              clientOrderId: v.string(),
              transactTime: v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              price: v.string(),
              origQty: v.string(),
              executedQty: v.string(),
              cummulativeQuoteQty: v.string(),
              status: v.string(),
              timeInForce: v.string(),
              type: v.string(),
              side: v.string(),
              workingTime: v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              selfTradePreventionMode: v.string(),
            }),
            v.metadata({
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
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3OrderList: t.procedure
    .input(
      v.object({
        orderListId: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        origClientOrderId: v.optional(v.string()),
        recvWindow: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [5000] }),
          ),
        ),
        timestamp: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        signature: v.string(),
      }),
    )
    .output(
      v.object({
        orderListId: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [27] }),
        ),
        contingencyType: v.pipe(v.string(), v.metadata({ examples: ['OCO'] })),
        listStatusType: v.pipe(v.string(), v.metadata({ examples: ['EXEC_STARTED'] })),
        listOrderStatus: v.pipe(v.string(), v.metadata({ examples: ['EXECUTING'] })),
        listClientOrderId: v.pipe(v.string(), v.metadata({ examples: ['h2USkA5YQpaXHPIrkd96xE'] })),
        transactionTime: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [1565245656253] }),
        ),
        symbol: v.pipe(v.string(), v.metadata({ examples: ['LTCBTC'] })),
        orders: v.array(
          v.pipe(
            v.object({
              symbol: v.string(),
              orderId: v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              clientOrderId: v.string(),
            }),
            v.metadata({
              examples: [
                [
                  { symbol: 'LTCBTC', orderId: 4, clientOrderId: 'qD1gy3kc3Gx0rihm9Y3xwS' },
                  { symbol: 'LTCBTC', orderId: 5, clientOrderId: 'ARzZ9I00CPM8i3NhmU9Ega' },
                ],
              ],
            }),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3OrderList: t.procedure
    .input(
      v.object({
        symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
        orderListId: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        listClientOrderId: v.optional(v.string()),
        newClientOrderId: v.optional(v.string()),
        recvWindow: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [5000] }),
          ),
        ),
        timestamp: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        signature: v.string(),
      }),
    )
    .output(OcoOrderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AllOrderList: t.procedure
    .input(
      v.object({
        fromId: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        startTime: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        endTime: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [5] }),
          ),
        ),
        recvWindow: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [5000] }),
          ),
        ),
        timestamp: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        signature: v.string(),
      }),
    )
    .output(
      v.array(
        v.object({
          orderListId: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [29] }),
          ),
          contingencyType: v.pipe(v.string(), v.metadata({ examples: ['OCO'] })),
          listStatusType: v.pipe(v.string(), v.metadata({ examples: ['EXEC_STARTED'] })),
          listOrderStatus: v.pipe(v.string(), v.metadata({ examples: ['EXECUTING'] })),
          listClientOrderId: v.pipe(
            v.string(),
            v.metadata({ examples: ['amEEAXryFzFwYF1FeRpUoZ'] }),
          ),
          transactionTime: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [1565245913483] }),
          ),
          symbol: v.pipe(v.string(), v.metadata({ examples: ['LTCBTC'] })),
          isIsolated: v.boolean(),
          orders: v.array(
            v.pipe(
              v.object({
                symbol: v.string(),
                orderId: v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                clientOrderId: v.string(),
              }),
              v.metadata({
                examples: [
                  [
                    { symbol: 'LTCBTC', orderId: 4, clientOrderId: 'oD7aesZqjEGlZrbtRpy5zB' },
                    { symbol: 'LTCBTC', orderId: 5, clientOrderId: 'Jr1h6xirOxgeJOUuYQS7V3' },
                  ],
                ],
              }),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3OpenOrderList: t.procedure
    .input(
      v.object({
        recvWindow: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [5000] }),
          ),
        ),
        timestamp: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        signature: v.string(),
      }),
    )
    .output(
      v.array(
        v.object({
          orderListId: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [31] }),
          ),
          contingencyType: v.pipe(v.string(), v.metadata({ examples: ['OCO'] })),
          listStatusType: v.pipe(v.string(), v.metadata({ examples: ['EXEC_STARTED'] })),
          listOrderStatus: v.pipe(v.string(), v.metadata({ examples: ['EXECUTING'] })),
          listClientOrderId: v.pipe(
            v.string(),
            v.metadata({ examples: ['wuB13fmulKj3YjdqWEcsnp'] }),
          ),
          transactionTime: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [1565246080644] }),
          ),
          symbol: v.pipe(v.string(), v.metadata({ examples: ['LTCBTC'] })),
          orders: v.array(
            v.pipe(
              v.object({
                symbol: v.string(),
                orderId: v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                clientOrderId: v.string(),
              }),
              v.metadata({
                examples: [
                  [
                    { symbol: 'LTCBTC', orderId: 4, clientOrderId: 'r3EH2N76dHfLoSZWIUw1bT' },
                    { symbol: 'LTCBTC', orderId: 5, clientOrderId: 'Cv1SnyPD3qhqpbjpYEHbd2' },
                  ],
                ],
              }),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3SorOrder: t.procedure
    .input(
      v.object({
        symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
        side: v.pipe(v.picklist(['SELL', 'BUY']), v.metadata({ examples: ['SELL'] })),
        type: v.pipe(
          v.picklist([
            'LIMIT',
            'MARKET',
            'STOP_LOSS',
            'STOP_LOSS_LIMIT',
            'TAKE_PROFIT',
            'TAKE_PROFIT_LIMIT',
            'LIMIT_MAKER',
          ]),
          v.metadata({ examples: ['LIMIT'] }),
        ),
        timeInForce: v.optional(
          v.pipe(v.picklist(['GTC', 'IOC', 'FOK']), v.metadata({ examples: ['GTC'] })),
        ),
        quantity: v.pipe(v.number(), v.metadata({ examples: [1] })),
        price: v.optional(v.number()),
        newClientOrderId: v.optional(v.string()),
        strategyId: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        strategyType: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        icebergQty: v.optional(v.number()),
        newOrderRespType: v.optional(v.picklist(['ACK', 'RESULT', 'FULL'])),
        selfTradePreventionMode: v.optional(
          v.pipe(
            v.picklist(['EXPIRE_TAKER', 'EXPIRE_MAKER', 'EXPIRE_BOTH', 'NONE']),
            v.metadata({ examples: ['EXPIRE_TAKER'] }),
          ),
        ),
        recvWindow: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [5000] }),
          ),
        ),
        timestamp: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        signature: v.string(),
      }),
    )
    .output(
      v.object({
        symbol: v.pipe(v.string(), v.metadata({ examples: ['BTCUSDT'] })),
        orderId: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [2] }),
        ),
        orderListId: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [-1] }),
        ),
        clientOrderId: v.pipe(v.string(), v.metadata({ examples: ['sBI1KM6nNtOfj5tccZSKly'] })),
        transactTime: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [1689149087774] }),
        ),
        price: v.pipe(v.string(), v.metadata({ examples: ['31000.00000000'] })),
        origQty: v.pipe(v.string(), v.metadata({ examples: ['0.50000000'] })),
        executedQty: v.pipe(v.string(), v.metadata({ examples: ['0.50000000'] })),
        cummulativeQuoteQty: v.pipe(v.string(), v.metadata({ examples: ['14000.00000000'] })),
        status: v.pipe(v.string(), v.metadata({ examples: ['FILLED'] })),
        timeInForce: v.pipe(v.string(), v.metadata({ examples: ['GTC'] })),
        type: v.pipe(v.string(), v.metadata({ examples: ['LIMIT'] })),
        side: v.pipe(v.string(), v.metadata({ examples: ['BUY'] })),
        workingTime: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [1689149087774] }),
        ),
        fills: v.array(
          v.object({
            matchType: v.pipe(v.string(), v.metadata({ examples: ['ONE_PARTY_TRADE_REPORT'] })),
            price: v.pipe(v.string(), v.metadata({ examples: ['28000.00000000'] })),
            qty: v.pipe(v.string(), v.metadata({ examples: ['0.50000000'] })),
            commission: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
            commissionAsset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
            tradeId: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.metadata({ examples: [-1] }),
            ),
            allocId: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.metadata({ examples: [0] }),
            ),
          }),
        ),
        workingFloor: v.pipe(v.string(), v.metadata({ examples: ['SOR'] })),
        selfTradePreventionMode: v.pipe(v.string(), v.metadata({ examples: ['NONE'] })),
        usedSor: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3SorOrderTest: t.procedure
    .input(
      v.object({
        symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
        side: v.pipe(v.picklist(['SELL', 'BUY']), v.metadata({ examples: ['SELL'] })),
        type: v.pipe(
          v.picklist([
            'LIMIT',
            'MARKET',
            'STOP_LOSS',
            'STOP_LOSS_LIMIT',
            'TAKE_PROFIT',
            'TAKE_PROFIT_LIMIT',
            'LIMIT_MAKER',
          ]),
          v.metadata({ examples: ['LIMIT'] }),
        ),
        timeInForce: v.optional(
          v.pipe(v.picklist(['GTC', 'IOC', 'FOK']), v.metadata({ examples: ['GTC'] })),
        ),
        quantity: v.pipe(v.number(), v.metadata({ examples: [1] })),
        price: v.optional(v.number()),
        newClientOrderId: v.optional(v.string()),
        strategyId: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        strategyType: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        icebergQty: v.optional(v.number()),
        newOrderRespType: v.optional(v.picklist(['ACK', 'RESULT', 'FULL'])),
        selfTradePreventionMode: v.optional(
          v.pipe(
            v.picklist(['EXPIRE_TAKER', 'EXPIRE_MAKER', 'EXPIRE_BOTH', 'NONE']),
            v.metadata({ examples: ['EXPIRE_TAKER'] }),
          ),
        ),
        computeCommissionRates: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
        recvWindow: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [5000] }),
          ),
        ),
        timestamp: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        signature: v.string(),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Account: t.procedure
    .input(
      v.object({
        recvWindow: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [5000] }),
          ),
        ),
        timestamp: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        signature: v.string(),
      }),
    )
    .output(AccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3MyTrades: t.procedure
    .input(
      v.object({
        symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
        orderId: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        startTime: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        endTime: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        fromId: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [5] }),
          ),
        ),
        recvWindow: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [5000] }),
          ),
        ),
        timestamp: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        signature: v.string(),
      }),
    )
    .output(v.array(MyTradeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3RateLimitOrder: t.procedure
    .input(
      v.object({
        recvWindow: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [5000] }),
          ),
        ),
        timestamp: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        signature: v.string(),
      }),
    )
    .output(
      v.pipe(
        v.array(
          v.object({
            rateLimitType: v.string(),
            interval: v.string(),
            intervalNum: v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            count: v.optional(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
          }),
        ),
        v.metadata({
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3MyPreventedMatches: t.procedure
    .input(
      v.object({
        symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
        preventedMatchId: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        orderId: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        fromPreventedMatchId: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [5] }),
          ),
        ),
        recvWindow: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [5000] }),
          ),
        ),
        timestamp: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        signature: v.string(),
      }),
    )
    .output(
      v.array(
        v.object({
          symbol: v.pipe(v.string(), v.metadata({ examples: ['BTCUSDT'] })),
          preventedMatchId: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [1] }),
          ),
          takerOrderId: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [5] }),
          ),
          makerOrderId: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [3] }),
          ),
          tradeGroupId: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [1] }),
          ),
          selfTradePreventionMode: v.pipe(v.string(), v.metadata({ examples: ['EXPIRE_MAKER'] })),
          price: v.pipe(v.string(), v.metadata({ examples: ['1.100000'] })),
          makerPreventedQuantity: v.pipe(v.string(), v.metadata({ examples: ['1.300000'] })),
          transactTime: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [1669101687094] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3MyAllocations: t.procedure
    .input(
      v.object({
        symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
        startTime: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        endTime: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        fromAllocationId: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [5] }),
          ),
        ),
        orderId: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        recvWindow: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [5000] }),
          ),
        ),
        timestamp: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        signature: v.string(),
      }),
    )
    .output(
      v.array(
        v.object({
          symbol: v.pipe(v.string(), v.metadata({ examples: ['BTCUSDT'] })),
          allocationId: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [0] }),
          ),
          allocationType: v.pipe(v.string(), v.metadata({ examples: ['SOR'] })),
          orderId: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [1] }),
          ),
          orderListId: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [-1] }),
          ),
          price: v.pipe(v.string(), v.metadata({ examples: ['1.00000000'] })),
          qty: v.pipe(v.string(), v.metadata({ examples: ['5.00000000'] })),
          quoteQty: v.pipe(v.string(), v.metadata({ examples: ['5.00000000'] })),
          commission: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
          commissionAsset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
          time: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [1687506878118] }),
          ),
          isBuyer: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          isMaker: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
          isAllocator: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AccountCommission: t.procedure
    .input(
      v.object({
        symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
        timestamp: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        signature: v.string(),
      }),
    )
    .output(
      v.object({
        symbol: v.pipe(v.string(), v.metadata({ examples: ['BTCUSDT'] })),
        standardCommission: v.pipe(
          v.object({
            maker: v.pipe(v.string(), v.metadata({ examples: ['0.00000010'] })),
            taker: v.pipe(v.string(), v.metadata({ examples: ['0.00000020'] })),
            buyer: v.pipe(v.string(), v.metadata({ examples: ['0.00000030'] })),
            seller: v.pipe(v.string(), v.metadata({ examples: ['0.00000040'] })),
          }),
          v.description('Standard commission rates on trades from the order.'),
        ),
        taxCommission: v.pipe(
          v.object({
            maker: v.pipe(v.string(), v.metadata({ examples: ['0.00000112'] })),
            taker: v.pipe(v.string(), v.metadata({ examples: ['0.00000114'] })),
            buyer: v.pipe(v.string(), v.metadata({ examples: ['0.00000118'] })),
            seller: v.pipe(v.string(), v.metadata({ examples: ['0.00000116'] })),
          }),
          v.description('Tax commission rates for trades from the order.'),
        ),
        discount: v.pipe(
          v.partial(
            v.object({
              enabledForAccount: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
              enabledForSymbol: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
              discountAsset: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
              discount: v.pipe(
                v.string(),
                v.description(
                  'Standard commission is reduced by this rate when paying commission in BNB.',
                ),
                v.metadata({ examples: ['0.25000000'] }),
              ),
            }),
          ),
          v.description('Discount commission when paying in BNB.'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3UserDataStream: t.procedure
    .input(
      v.partial(
        v.object({
          listenKey: v.pipe(
            v.string(),
            v.metadata({
              examples: ['pqia91ma19a5s61cv6a81va65sdf19v8a65a1a5s61cv6a81va65sdf19v8a65a1'],
            }),
          ),
        }),
      ),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3UserDataStream: t.procedure
    .output(
      v.object({
        listenKey: v.pipe(
          v.string(),
          v.metadata({
            examples: ['pqia91ma19a5s61cv6a81va65sdf19v8a65a1a5s61cv6a81va65sdf19v8a65a1'],
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3UserDataStream: t.procedure
    .input(
      v.partial(
        v.object({
          listenKey: v.pipe(
            v.string(),
            v.metadata({
              examples: ['pqia91ma19a5s61cv6a81va65sdf19v8a65a1a5s61cv6a81va65sdf19v8a65a1'],
            }),
          ),
        }),
      ),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
