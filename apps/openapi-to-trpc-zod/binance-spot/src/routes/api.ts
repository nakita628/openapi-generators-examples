import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
  getApiV3Ping: t.procedure.output(z.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV3Time: t.procedure
    .output(
      z.object({
        serverTime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1499827319559] }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3ExchangeInfo: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Depth: t.procedure
    .input(
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        limit: z
          .int32()
          .max(5000)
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Trades: t.procedure
    .input(
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        limit: z
          .int32()
          .meta({ examples: [5] })
          .exactOptional(),
      }),
    )
    .output(z.array(TradeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3HistoricalTrades: t.procedure
    .input(
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        limit: z
          .int32()
          .meta({ examples: [5] })
          .exactOptional(),
        fromId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .output(z.array(TradeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AggTrades: t.procedure
    .input(
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        fromId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        startTime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        endTime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        limit: z
          .int32()
          .meta({ examples: [5] })
          .exactOptional(),
      }),
    )
    .output(z.array(AggTradeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Klines: t.procedure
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
        startTime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        endTime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        timeZone: z.string().exactOptional(),
        limit: z
          .int32()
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3UiKlines: t.procedure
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
        startTime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        endTime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        timeZone: z.string().exactOptional(),
        limit: z
          .int32()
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AvgPrice: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Ticker24hr: t.procedure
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
    .output(z.xor([TickerSchema, TickerListSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3TickerTradingDay: t.procedure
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
    .output(z.xor([DayTickerSchema, DayTickerListSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3TickerPrice: t.procedure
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
    .output(z.xor([PriceTickerSchema, PriceTickerListSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3TickerBookTicker: t.procedure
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
    .output(z.xor([BookTickerSchema, BookTickerListSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Ticker: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3OrderTest: t.procedure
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
          .number()
          .meta({ examples: [1] })
          .exactOptional(),
        quoteOrderQty: z.number().exactOptional(),
        price: z
          .number()
          .meta({ examples: [219] })
          .exactOptional(),
        newClientOrderId: z.string().exactOptional(),
        strategyId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        strategyType: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        stopPrice: z
          .number()
          .meta({ examples: [221.01] })
          .exactOptional(),
        trailingDelta: z.number().exactOptional(),
        icebergQty: z.number().exactOptional(),
        newOrderRespType: z.enum(['ACK', 'RESULT', 'FULL']).exactOptional(),
        recvWindow: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        computeCommissionRates: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        timestamp: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Order: t.procedure
    .input(
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        orderId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        origClientOrderId: z.string().exactOptional(),
        recvWindow: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(OrderDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3Order: t.procedure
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
          .number()
          .meta({ examples: [1] })
          .exactOptional(),
        quoteOrderQty: z.number().exactOptional(),
        price: z
          .number()
          .meta({ examples: [219] })
          .exactOptional(),
        newClientOrderId: z.string().exactOptional(),
        strategyId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        strategyType: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        stopPrice: z
          .number()
          .meta({ examples: [221.01] })
          .exactOptional(),
        trailingDelta: z.number().exactOptional(),
        icebergQty: z.number().exactOptional(),
        newOrderRespType: z.enum(['ACK', 'RESULT', 'FULL']).exactOptional(),
        selfTradePreventionMode: z
          .enum(['EXPIRE_TAKER', 'EXPIRE_MAKER', 'EXPIRE_BOTH', 'NONE'])
          .meta({ examples: ['EXPIRE_TAKER'] })
          .exactOptional(),
        recvWindow: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(z.xor([OrderResponseAckSchema, OrderResponseResultSchema, OrderResponseFullSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3Order: t.procedure
    .input(
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        orderId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        origClientOrderId: z.string().exactOptional(),
        newClientOrderId: z.string().exactOptional(),
        cancelRestrictions: z
          .enum(['ONLY_NEW', 'ONLY_PARTIALLY_FILLED'])
          .meta({ examples: ['ONLY_NEW'] })
          .exactOptional(),
        recvWindow: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(OrderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3OrderCancelReplace: t.procedure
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
          .number()
          .meta({ examples: [1] })
          .exactOptional(),
        quoteOrderQty: z.number().exactOptional(),
        price: z
          .number()
          .meta({ examples: [219] })
          .exactOptional(),
        cancelNewClientOrderId: z.string().exactOptional(),
        cancelOrigClientOrderId: z.string().exactOptional(),
        cancelOrderId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [12] })
          .exactOptional(),
        newClientOrderId: z.string().exactOptional(),
        strategyId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        strategyType: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        stopPrice: z
          .number()
          .meta({ examples: [221.01] })
          .exactOptional(),
        trailingDelta: z.number().exactOptional(),
        icebergQty: z.number().exactOptional(),
        newOrderRespType: z.enum(['ACK', 'RESULT', 'FULL']).exactOptional(),
        selfTradePreventionMode: z
          .enum(['EXPIRE_TAKER', 'EXPIRE_MAKER', 'EXPIRE_BOTH', 'NONE'])
          .meta({ examples: ['EXPIRE_TAKER'] })
          .exactOptional(),
        recvWindow: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3OpenOrders: t.procedure
    .input(
      z.object({
        symbol: z
          .string()
          .meta({ examples: ['BNBUSDT'] })
          .exactOptional(),
        recvWindow: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(z.array(OrderDetailsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3OpenOrders: t.procedure
    .input(
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        recvWindow: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(z.array(z.union([OrderSchema, OcoOrderSchema])))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AllOrders: t.procedure
    .input(
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        orderId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        startTime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        endTime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        limit: z
          .int32()
          .meta({ examples: [5] })
          .exactOptional(),
        recvWindow: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(z.array(OrderDetailsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3OrderListOco: t.procedure
    .input(
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        listClientOrderId: z.string().exactOptional(),
        side: z.enum(['SELL', 'BUY']).meta({ examples: ['SELL'] }),
        quantity: z.number().meta({ examples: [1] }),
        aboveType: z.string(),
        aboveClientOrderId: z.string().exactOptional(),
        aboveIcebergQty: z.number().exactOptional(),
        abovePrice: z.number().exactOptional(),
        aboveStopPrice: z.number().exactOptional(),
        aboveTrailingDelta: z.number().exactOptional(),
        aboveTimeInForce: z
          .enum(['GTC', 'IOC', 'FOK'])
          .meta({ examples: ['GTC'] })
          .exactOptional(),
        aboveStrategyId: z.number().exactOptional(),
        aboveStrategyType: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        belowType: z.string(),
        belowClientOrderId: z.string().exactOptional(),
        belowIcebergQty: z.number().exactOptional(),
        belowPrice: z.number().exactOptional(),
        belowStopPrice: z.number().exactOptional(),
        belowTrailingDelta: z.number().exactOptional(),
        belowTimeInForce: z
          .enum(['GTC', 'IOC', 'FOK'])
          .meta({ examples: ['GTC'] })
          .exactOptional(),
        belowStrategyId: z.number().exactOptional(),
        belowStrategyType: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        newOrderRespType: z.enum(['ACK', 'RESULT', 'FULL']).exactOptional(),
        selfTradePreventionMode: z
          .enum(['EXPIRE_TAKER', 'EXPIRE_MAKER', 'EXPIRE_BOTH', 'NONE'])
          .meta({ examples: ['EXPIRE_TAKER'] })
          .exactOptional(),
        recvWindow: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3OrderListOto: t.procedure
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
        workingPrice: z.number(),
        workingQuantity: z.number(),
        workingIcebergQty: z.number(),
        workingTimeInForce: z.enum(['GTC', 'IOC', 'FOK']).exactOptional(),
        workingStrategyId: z.number().exactOptional(),
        workingStrategyType: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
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
        pendingPrice: z.number().exactOptional(),
        pendingStopPrice: z.number().exactOptional(),
        pendingTrailingDelta: z.number().exactOptional(),
        pendingQuantity: z.number(),
        pendingIcebergQty: z.number().exactOptional(),
        pendingTimeInForce: z.enum(['GTC', 'IOC', 'FOK']).exactOptional(),
        pendingStrategyId: z.number().exactOptional(),
        pendingStrategyType: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        timestamp: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3OrderListOtoco: t.procedure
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
        workingPrice: z.number(),
        workingQuantity: z.number(),
        workingIcebergQty: z.number(),
        workingTimeInForce: z.enum(['GTC', 'IOC', 'FOK']).exactOptional(),
        workingStrategyId: z.number().exactOptional(),
        workingStrategyType: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        pendingSide: z.enum(['BUY', 'SELL']),
        pendingQuantity: z.number(),
        pendingAboveType: z.enum(['LIMIT_MAKER', 'STOP_LOSS', 'STOP_LOSS_LIMIT']),
        pendingAboveClientOrderId: z.string().exactOptional(),
        pendingAbovePrice: z.number().exactOptional(),
        pendingAboveStopPrice: z.number().exactOptional(),
        pendingAboveTrailingDelta: z.number().exactOptional(),
        pendingAboveIcebergQty: z.number().exactOptional(),
        pendingAboveTimeInForce: z.enum(['GTC', 'IOC', 'FOK']).exactOptional(),
        pendingAboveStrategyId: z.number().exactOptional(),
        pendingAboveStrategyType: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        pendingBelowType: z.enum(['LIMIT_MAKER', 'STOP_LOSS', 'STOP_LOSS_LIMIT']).exactOptional(),
        pendingBelowClientOrderId: z.string().exactOptional(),
        pendingBelowPrice: z.number().exactOptional(),
        pendingBelowStopPrice: z.number().exactOptional(),
        pendingBelowTrailingDelta: z.number().exactOptional(),
        pendingBelowIcebergQty: z.number().exactOptional(),
        pendingBelowTimeInForce: z.enum(['GTC', 'IOC', 'FOK']).exactOptional(),
        pendingBelowStrategyId: z.number().exactOptional(),
        pendingBelowStrategyType: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        recvWindow: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3OrderList: t.procedure
    .input(
      z.object({
        orderListId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        origClientOrderId: z.string().exactOptional(),
        recvWindow: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3OrderList: t.procedure
    .input(
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        orderListId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        listClientOrderId: z.string().exactOptional(),
        newClientOrderId: z.string().exactOptional(),
        recvWindow: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(OcoOrderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AllOrderList: t.procedure
    .input(
      z.object({
        fromId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        startTime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        endTime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        limit: z
          .int32()
          .meta({ examples: [5] })
          .exactOptional(),
        recvWindow: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3OpenOrderList: t.procedure
    .input(
      z.object({
        recvWindow: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3SorOrder: t.procedure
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
        quantity: z.number().meta({ examples: [1] }),
        price: z.number().exactOptional(),
        newClientOrderId: z.string().exactOptional(),
        strategyId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        strategyType: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        icebergQty: z.number().exactOptional(),
        newOrderRespType: z.enum(['ACK', 'RESULT', 'FULL']).exactOptional(),
        selfTradePreventionMode: z
          .enum(['EXPIRE_TAKER', 'EXPIRE_MAKER', 'EXPIRE_BOTH', 'NONE'])
          .meta({ examples: ['EXPIRE_TAKER'] })
          .exactOptional(),
        recvWindow: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3SorOrderTest: t.procedure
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
        quantity: z.number().meta({ examples: [1] }),
        price: z.number().exactOptional(),
        newClientOrderId: z.string().exactOptional(),
        strategyId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        strategyType: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        icebergQty: z.number().exactOptional(),
        newOrderRespType: z.enum(['ACK', 'RESULT', 'FULL']).exactOptional(),
        selfTradePreventionMode: z
          .enum(['EXPIRE_TAKER', 'EXPIRE_MAKER', 'EXPIRE_BOTH', 'NONE'])
          .meta({ examples: ['EXPIRE_TAKER'] })
          .exactOptional(),
        computeCommissionRates: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        recvWindow: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Account: t.procedure
    .input(
      z.object({
        recvWindow: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(AccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3MyTrades: t.procedure
    .input(
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        orderId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        startTime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        endTime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        fromId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        limit: z
          .int32()
          .meta({ examples: [5] })
          .exactOptional(),
        recvWindow: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        signature: z.string(),
      }),
    )
    .output(z.array(MyTradeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3RateLimitOrder: t.procedure
    .input(
      z.object({
        recvWindow: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3MyPreventedMatches: t.procedure
    .input(
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        preventedMatchId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1] })
          .exactOptional(),
        orderId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        fromPreventedMatchId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1] })
          .exactOptional(),
        limit: z
          .int32()
          .meta({ examples: [5] })
          .exactOptional(),
        recvWindow: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3MyAllocations: t.procedure
    .input(
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        startTime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        endTime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        fromAllocationId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        limit: z
          .int32()
          .meta({ examples: [5] })
          .exactOptional(),
        orderId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        recvWindow: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AccountCommission: t.procedure
    .input(
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        timestamp: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3UserDataStream: t.procedure
    .input(
      z.object({
        listenKey: z
          .string()
          .meta({ examples: ['pqia91ma19a5s61cv6a81va65sdf19v8a65a1a5s61cv6a81va65sdf19v8a65a1'] })
          .exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3UserDataStream: t.procedure
    .output(
      z.object({
        listenKey: z
          .string()
          .meta({ examples: ['pqia91ma19a5s61cv6a81va65sdf19v8a65a1a5s61cv6a81va65sdf19v8a65a1'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3UserDataStream: t.procedure
    .input(
      z.object({
        listenKey: z
          .string()
          .meta({ examples: ['pqia91ma19a5s61cv6a81va65sdf19v8a65a1a5s61cv6a81va65sdf19v8a65a1'] })
          .exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
