import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
  getApiV3Ping: t.procedure.output(Schema.toStandardSchemaV1(Schema.Struct({}))).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV3Time: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serverTime: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ jsonSchemaExamples: [1499827319559] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3ExchangeInfo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['BNBUSDT'] })),
          symbols: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['["BTCUSDT","BNBBTC"]'] }),
          ),
          permissions: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ["'SPOT' or ['MARGIN','LEVERAGED']"] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timezone: Schema.String.annotate({ jsonSchemaExamples: ['UTC'] }),
          serverTime: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ jsonSchemaExamples: [1592882214236] }),
          rateLimits: Schema.Array(
            Schema.Struct({
              rateLimitType: Schema.String.annotate({ jsonSchemaExamples: ['REQUEST_WEIGHT'] }),
              interval: Schema.String.annotate({ jsonSchemaExamples: ['MINUTE'] }),
              intervalNum: Schema.Number.check(Schema.isInt32()).annotate({
                jsonSchemaExamples: [1],
              }),
              limit: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [1200] }),
            }),
          ),
          exchangeFilters: Schema.Array(Schema.Struct({})),
          symbols: Schema.Array(
            Schema.Struct({
              symbol: Schema.String.annotate({ jsonSchemaExamples: ['ETHBTC'] }),
              status: Schema.String.annotate({ jsonSchemaExamples: ['TRADING'] }),
              baseAsset: Schema.String.annotate({ jsonSchemaExamples: ['ETH'] }),
              baseAssetPrecision: Schema.Number.check(Schema.isInt32()).annotate({
                jsonSchemaExamples: [8],
              }),
              quoteAsset: Schema.String.annotate({ jsonSchemaExamples: ['BTC'] }),
              quoteAssetPrecision: Schema.Number.check(Schema.isInt32()).annotate({
                jsonSchemaExamples: [8],
              }),
              baseCommissionPrecision: Schema.Number.check(Schema.isInt32()).annotate({
                jsonSchemaExamples: [8],
              }),
              quoteCommissionPrecision: Schema.Number.check(Schema.isInt32()).annotate({
                jsonSchemaExamples: [8],
              }),
              orderTypes: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['LIMIT'] })),
              icebergAllowed: Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
              ocoAllowed: Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
              otoAllowed: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
              quoteOrderQtyMarketAllowed: Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
              allowTrailingStop: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
              cancelReplaceAllowed: Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
              isSpotTradingAllowed: Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
              isMarginTradingAllowed: Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
              filters: Schema.Array(
                Schema.Struct({
                  filterType: Schema.String.annotate({ jsonSchemaExamples: ['PRICE_FILTER'] }),
                  minPrice: Schema.String.annotate({ jsonSchemaExamples: ['0.00000100'] }),
                  maxPrice: Schema.String.annotate({ jsonSchemaExamples: ['100000.00000000'] }),
                  tickSize: Schema.String.annotate({ jsonSchemaExamples: ['0.00000100'] }),
                }),
              ),
              permissions: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['SPOT'] })),
              permissionSets: Schema.Array(
                Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [['SPOT', 'MARGIN']] })),
              ),
              defaultSelfTradePreventionMode: Schema.String.annotate({
                jsonSchemaExamples: ['NONE'],
              }),
              allowedSelfTradePreventionModes: Schema.Array(
                Schema.String.annotate({ jsonSchemaExamples: ['NONE'] }),
              ),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Depth: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.String.annotate({ jsonSchemaExamples: ['BNBUSDT'] }),
          limit: Schema.Number.check(Schema.isInt32(), Schema.isLessThanOrEqualTo(5000))
            .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
            .annotate({ jsonSchemaExamples: [100] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          lastUpdateId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          bids: Schema.Array(Schema.Array(Schema.String)),
          asks: Schema.Array(Schema.Array(Schema.String)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Trades: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.String.annotate({ jsonSchemaExamples: ['BNBUSDT'] }),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [5] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TradeSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3HistoricalTrades: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.String.annotate({ jsonSchemaExamples: ['BNBUSDT'] }),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [5] }),
          ),
          fromId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TradeSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AggTrades: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.String.annotate({ jsonSchemaExamples: ['BNBUSDT'] }),
          fromId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          startTime: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          endTime: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [5] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AggTradeSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Klines: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.String.annotate({ jsonSchemaExamples: ['BNBUSDT'] }),
          interval: Schema.Literals([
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
          ]).annotate({ jsonSchemaExamples: ['"1m"'] }),
          startTime: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          endTime: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          timeZone: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [5] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Array(
            Schema.Union([
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
              Schema.String,
            ]),
          ).annotate({
            jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.String.annotate({ jsonSchemaExamples: ['BNBUSDT'] }),
          interval: Schema.Literals([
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
          ]).annotate({ jsonSchemaExamples: ['"1m"'] }),
          startTime: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          endTime: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          timeZone: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [5] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Array(
            Schema.Union([
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
              Schema.String,
            ]),
          ).annotate({
            jsonSchemaExamples: [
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
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ symbol: Schema.String.annotate({ jsonSchemaExamples: ['BNBUSDT'] }) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mins: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({
              description: 'Average price interval (in minutes)',
              jsonSchemaExamples: [5],
            }),
          price: Schema.String.annotate({
            description: 'Average price',
            jsonSchemaExamples: ['9.35751834'],
          }),
          closeTime: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ description: 'Last trade time', jsonSchemaExamples: [1694061154503] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Ticker24hr: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['BNBUSDT'] })),
          symbols: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['["BTCUSDT","BNBBTC"]'] }),
          ),
          type: Schema.optionalKey(
            Schema.Literals(['FULL', 'MINI']).annotate({ jsonSchemaExamples: ['FULL'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Union([TickerSchema, TickerListSchema])))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3TickerTradingDay: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['BNBUSDT'] })),
          symbols: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['["BTCUSDT","BNBBTC"]'] }),
          ),
          timeZone: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(
            Schema.Literals(['FULL', 'MINI']).annotate({ jsonSchemaExamples: ['FULL'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Union([DayTickerSchema, DayTickerListSchema])))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3TickerPrice: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['BNBUSDT'] })),
          symbols: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['["BTCUSDT","BNBBTC"]'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Union([PriceTickerSchema, PriceTickerListSchema])))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3TickerBookTicker: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['BNBUSDT'] })),
          symbols: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['["BTCUSDT","BNBBTC"]'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Union([BookTickerSchema, BookTickerListSchema])))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Ticker: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['BNBUSDT'] })),
          symbols: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['["BTCUSDT","BNBBTC"]'] }),
          ),
          windowSize: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.String.annotate({ jsonSchemaExamples: ['BNBBTC'] }),
          priceChange: Schema.String.annotate({ jsonSchemaExamples: ['-8.00000000'] }),
          priceChangePercent: Schema.String.annotate({ jsonSchemaExamples: ['-88.889'] }),
          weightedAvgPrice: Schema.String.annotate({ jsonSchemaExamples: ['2.60427807'] }),
          openPrice: Schema.String.annotate({ jsonSchemaExamples: ['9.00000000'] }),
          highPrice: Schema.String.annotate({ jsonSchemaExamples: ['9.00000000'] }),
          lowPrice: Schema.String.annotate({ jsonSchemaExamples: ['1.00000000'] }),
          lastPrice: Schema.String.annotate({ jsonSchemaExamples: ['1.00000000'] }),
          volume: Schema.String.annotate({ jsonSchemaExamples: ['187.00000000'] }),
          quoteVolume: Schema.String.annotate({ jsonSchemaExamples: ['487.00000000'] }),
          openTime: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ jsonSchemaExamples: [1641859200000] }),
          closeTime: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ jsonSchemaExamples: [1642031999999] }),
          firstId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ jsonSchemaExamples: [0] }),
          lastId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ jsonSchemaExamples: [60] }),
          count: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ jsonSchemaExamples: [61] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3OrderTest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.String.annotate({ jsonSchemaExamples: ['BNBUSDT'] }),
          side: Schema.Literals(['SELL', 'BUY']).annotate({ jsonSchemaExamples: ['SELL'] }),
          type: Schema.Literals([
            'LIMIT',
            'MARKET',
            'STOP_LOSS',
            'STOP_LOSS_LIMIT',
            'TAKE_PROFIT',
            'TAKE_PROFIT_LIMIT',
            'LIMIT_MAKER',
          ]).annotate({ jsonSchemaExamples: ['LIMIT'] }),
          timeInForce: Schema.optionalKey(
            Schema.Literals(['GTC', 'IOC', 'FOK']).annotate({ jsonSchemaExamples: ['GTC'] }),
          ),
          quantity: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          quoteOrderQty: Schema.optionalKey(Schema.Number),
          price: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [219] })),
          newClientOrderId: Schema.optionalKey(Schema.String),
          strategyId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          strategyType: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          stopPrice: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [221.01] })),
          trailingDelta: Schema.optionalKey(Schema.Number),
          icebergQty: Schema.optionalKey(Schema.Number),
          newOrderRespType: Schema.optionalKey(Schema.Literals(['ACK', 'RESULT', 'FULL'])),
          recvWindow: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ jsonSchemaExamples: [5000] }),
          ),
          computeCommissionRates: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
          ),
          timestamp: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          signature: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Order: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.String.annotate({ jsonSchemaExamples: ['BNBUSDT'] }),
          orderId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          origClientOrderId: Schema.optionalKey(Schema.String),
          recvWindow: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ jsonSchemaExamples: [5000] }),
          ),
          timestamp: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          signature: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrderDetailsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3Order: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.String.annotate({ jsonSchemaExamples: ['BNBUSDT'] }),
          side: Schema.Literals(['SELL', 'BUY']).annotate({ jsonSchemaExamples: ['SELL'] }),
          type: Schema.Literals([
            'LIMIT',
            'MARKET',
            'STOP_LOSS',
            'STOP_LOSS_LIMIT',
            'TAKE_PROFIT',
            'TAKE_PROFIT_LIMIT',
            'LIMIT_MAKER',
          ]).annotate({ jsonSchemaExamples: ['LIMIT'] }),
          timeInForce: Schema.optionalKey(
            Schema.Literals(['GTC', 'IOC', 'FOK']).annotate({ jsonSchemaExamples: ['GTC'] }),
          ),
          quantity: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          quoteOrderQty: Schema.optionalKey(Schema.Number),
          price: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [219] })),
          newClientOrderId: Schema.optionalKey(Schema.String),
          strategyId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          strategyType: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          stopPrice: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [221.01] })),
          trailingDelta: Schema.optionalKey(Schema.Number),
          icebergQty: Schema.optionalKey(Schema.Number),
          newOrderRespType: Schema.optionalKey(Schema.Literals(['ACK', 'RESULT', 'FULL'])),
          selfTradePreventionMode: Schema.optionalKey(
            Schema.Literals(['EXPIRE_TAKER', 'EXPIRE_MAKER', 'EXPIRE_BOTH', 'NONE']).annotate({
              jsonSchemaExamples: ['EXPIRE_TAKER'],
            }),
          ),
          recvWindow: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ jsonSchemaExamples: [5000] }),
          ),
          timestamp: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          signature: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([OrderResponseAckSchema, OrderResponseResultSchema, OrderResponseFullSchema]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3Order: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.String.annotate({ jsonSchemaExamples: ['BNBUSDT'] }),
          orderId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          origClientOrderId: Schema.optionalKey(Schema.String),
          newClientOrderId: Schema.optionalKey(Schema.String),
          cancelRestrictions: Schema.optionalKey(
            Schema.Literals(['ONLY_NEW', 'ONLY_PARTIALLY_FILLED']).annotate({
              jsonSchemaExamples: ['ONLY_NEW'],
            }),
          ),
          recvWindow: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ jsonSchemaExamples: [5000] }),
          ),
          timestamp: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          signature: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3OrderCancelReplace: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.String.annotate({ jsonSchemaExamples: ['BNBUSDT'] }),
          side: Schema.Literals(['SELL', 'BUY']).annotate({ jsonSchemaExamples: ['SELL'] }),
          type: Schema.Literals([
            'LIMIT',
            'MARKET',
            'STOP_LOSS',
            'STOP_LOSS_LIMIT',
            'TAKE_PROFIT',
            'TAKE_PROFIT_LIMIT',
            'LIMIT_MAKER',
          ]).annotate({ jsonSchemaExamples: ['LIMIT'] }),
          cancelReplaceMode: Schema.String.annotate({ jsonSchemaExamples: ['STOP_ON_FAILURE'] }),
          cancelRestrictions: Schema.optionalKey(
            Schema.Literals(['ONLY_NEW', 'ONLY_PARTIALLY_FILLED']).annotate({
              jsonSchemaExamples: ['ONLY_NEW'],
            }),
          ),
          timeInForce: Schema.optionalKey(
            Schema.Literals(['GTC', 'IOC', 'FOK']).annotate({ jsonSchemaExamples: ['GTC'] }),
          ),
          quantity: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          quoteOrderQty: Schema.optionalKey(Schema.Number),
          price: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [219] })),
          cancelNewClientOrderId: Schema.optionalKey(Schema.String),
          cancelOrigClientOrderId: Schema.optionalKey(Schema.String),
          cancelOrderId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ jsonSchemaExamples: [12] }),
          ),
          newClientOrderId: Schema.optionalKey(Schema.String),
          strategyId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          strategyType: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          stopPrice: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [221.01] })),
          trailingDelta: Schema.optionalKey(Schema.Number),
          icebergQty: Schema.optionalKey(Schema.Number),
          newOrderRespType: Schema.optionalKey(Schema.Literals(['ACK', 'RESULT', 'FULL'])),
          selfTradePreventionMode: Schema.optionalKey(
            Schema.Literals(['EXPIRE_TAKER', 'EXPIRE_MAKER', 'EXPIRE_BOTH', 'NONE']).annotate({
              jsonSchemaExamples: ['EXPIRE_TAKER'],
            }),
          ),
          recvWindow: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ jsonSchemaExamples: [5000] }),
          ),
          timestamp: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          signature: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cancelResult: Schema.String.annotate({ jsonSchemaExamples: ['SUCCESS'] }),
          newOrderResult: Schema.String.annotate({ jsonSchemaExamples: ['SUCCESS'] }),
          cancelResponse: Schema.Struct({
            symbol: Schema.String.annotate({ jsonSchemaExamples: ['BTCUSDT'] }),
            origClientOrderId: Schema.String.annotate({
              jsonSchemaExamples: ['DnLo3vTAQcjha43lAZhZ0y'],
            }),
            orderId: Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ jsonSchemaExamples: [9] }),
            orderListId: Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ jsonSchemaExamples: [-1] }),
            clientOrderId: Schema.String.annotate({
              jsonSchemaExamples: ['osxN3JXAtJvKvCqGeMWMVR'],
            }),
            price: Schema.String.annotate({ jsonSchemaExamples: ['0.01000000'] }),
            origQty: Schema.String.annotate({ jsonSchemaExamples: ['0.000100'] }),
            executedQty: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
            cummulativeQuoteQty: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
            status: Schema.String.annotate({ jsonSchemaExamples: ['CANCELED'] }),
            timeInForce: Schema.String.annotate({ jsonSchemaExamples: ['GTC'] }),
            type: Schema.String.annotate({ jsonSchemaExamples: ['LIMIT'] }),
            side: Schema.String.annotate({ jsonSchemaExamples: ['SELL'] }),
            selfTradePreventionMode: Schema.String.annotate({ jsonSchemaExamples: ['NONE'] }),
            transactTime: Schema.optionalKey(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                )
                .annotate({ jsonSchemaExamples: [1507725176595] }),
            ),
          }),
          newOrderResponse: Schema.Struct({
            symbol: Schema.String.annotate({ jsonSchemaExamples: ['BTCUSDT'] }),
            orderId: Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ jsonSchemaExamples: [10] }),
            orderListId: Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ jsonSchemaExamples: [-1] }),
            clientOrderId: Schema.String.annotate({
              jsonSchemaExamples: ['wOceeeOzNORyLiQfw7jd8S'],
            }),
            transactTime: Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ jsonSchemaExamples: [1652928801803] }),
            price: Schema.String.annotate({ jsonSchemaExamples: ['0.02000000'] }),
            origQty: Schema.String.annotate({ jsonSchemaExamples: ['0.040000'] }),
            executedQty: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
            cummulativeQuoteQty: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
            status: Schema.String.annotate({ jsonSchemaExamples: ['NEW'] }),
            timeInForce: Schema.String.annotate({ jsonSchemaExamples: ['GTC'] }),
            type: Schema.String.annotate({ jsonSchemaExamples: ['LIMIT'] }),
            side: Schema.String.annotate({ jsonSchemaExamples: ['BUY'] }),
            workingTime: Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ jsonSchemaExamples: [1669277163808] }),
            fills: Schema.Array(Schema.String).check(Schema.isMaxLength(0)),
            selfTradePreventionMode: Schema.String.annotate({ jsonSchemaExamples: ['NONE'] }),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3OpenOrders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['BNBUSDT'] })),
          recvWindow: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ jsonSchemaExamples: [5000] }),
          ),
          timestamp: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          signature: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(OrderDetailsSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3OpenOrders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.String.annotate({ jsonSchemaExamples: ['BNBUSDT'] }),
          recvWindow: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ jsonSchemaExamples: [5000] }),
          ),
          timestamp: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          signature: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Union([OrderSchema, OcoOrderSchema]))))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AllOrders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.String.annotate({ jsonSchemaExamples: ['BNBUSDT'] }),
          orderId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          startTime: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          endTime: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [5] }),
          ),
          recvWindow: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ jsonSchemaExamples: [5000] }),
          ),
          timestamp: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          signature: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(OrderDetailsSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3OrderListOco: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.String.annotate({ jsonSchemaExamples: ['BNBUSDT'] }),
          listClientOrderId: Schema.optionalKey(Schema.String),
          side: Schema.Literals(['SELL', 'BUY']).annotate({ jsonSchemaExamples: ['SELL'] }),
          quantity: Schema.Number.annotate({ jsonSchemaExamples: [1] }),
          aboveType: Schema.String,
          aboveClientOrderId: Schema.optionalKey(Schema.String),
          aboveIcebergQty: Schema.optionalKey(Schema.Number),
          abovePrice: Schema.optionalKey(Schema.Number),
          aboveStopPrice: Schema.optionalKey(Schema.Number),
          aboveTrailingDelta: Schema.optionalKey(Schema.Number),
          aboveTimeInForce: Schema.optionalKey(
            Schema.Literals(['GTC', 'IOC', 'FOK']).annotate({ jsonSchemaExamples: ['GTC'] }),
          ),
          aboveStrategyId: Schema.optionalKey(Schema.Number),
          aboveStrategyType: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          belowType: Schema.String,
          belowClientOrderId: Schema.optionalKey(Schema.String),
          belowIcebergQty: Schema.optionalKey(Schema.Number),
          belowPrice: Schema.optionalKey(Schema.Number),
          belowStopPrice: Schema.optionalKey(Schema.Number),
          belowTrailingDelta: Schema.optionalKey(Schema.Number),
          belowTimeInForce: Schema.optionalKey(
            Schema.Literals(['GTC', 'IOC', 'FOK']).annotate({ jsonSchemaExamples: ['GTC'] }),
          ),
          belowStrategyId: Schema.optionalKey(Schema.Number),
          belowStrategyType: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          newOrderRespType: Schema.optionalKey(Schema.Literals(['ACK', 'RESULT', 'FULL'])),
          selfTradePreventionMode: Schema.optionalKey(
            Schema.Literals(['EXPIRE_TAKER', 'EXPIRE_MAKER', 'EXPIRE_BOTH', 'NONE']).annotate({
              jsonSchemaExamples: ['EXPIRE_TAKER'],
            }),
          ),
          recvWindow: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ jsonSchemaExamples: [5000] }),
          ),
          timestamp: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          signature: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orderListId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ jsonSchemaExamples: [1] }),
          contingencyType: Schema.String.annotate({ jsonSchemaExamples: ['OCO'] }),
          listStatusType: Schema.String.annotate({ jsonSchemaExamples: ['EXEC_STARTED'] }),
          listOrderStatus: Schema.String.annotate({ jsonSchemaExamples: ['EXECUTING'] }),
          listClientOrderId: Schema.String.annotate({
            jsonSchemaExamples: ['lH1YDkuQKWiXVXHPSKYEIp'],
          }),
          transactionTime: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ jsonSchemaExamples: [1710485608839] }),
          symbol: Schema.String.annotate({ jsonSchemaExamples: ['LTCBTC'] }),
          orders: Schema.Array(
            Schema.Struct({
              symbol: Schema.String,
              orderId: Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
              clientOrderId: Schema.String,
            }).annotate({
              jsonSchemaExamples: [
                [
                  { symbol: 'LTCBTC', orderId: 10, clientOrderId: '44nZvqpemY7sVYgPYbvPih' },
                  { symbol: 'LTCBTC', orderId: 11, clientOrderId: 'NuMp0nVYnciDiFmVqfpBqK' },
                ],
              ],
            }),
          ),
          orderReports: Schema.Array(
            Schema.Struct({
              symbol: Schema.String,
              orderId: Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
              orderListId: Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
              clientOrderId: Schema.String,
              transactTime: Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
              price: Schema.String,
              origQty: Schema.String,
              executedQty: Schema.String,
              cummulativeQuoteQty: Schema.String,
              status: Schema.String,
              timeInForce: Schema.String,
              type: Schema.String,
              side: Schema.String,
              stopPrice: Schema.String,
              workingTime: Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
              selfTradePreventionMode: Schema.String,
            }),
          ).annotate({
            jsonSchemaExamples: [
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3OrderListOto: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.String.annotate({ jsonSchemaExamples: ['BNBUSDT'] }),
          listClientOrderId: Schema.optionalKey(Schema.String),
          newOrderRespType: Schema.optionalKey(Schema.Literals(['ACK', 'RESULT', 'FULL'])),
          selfTradePreventionMode: Schema.optionalKey(
            Schema.Literals(['EXPIRE_TAKER', 'EXPIRE_MAKER', 'EXPIRE_BOTH', 'NONE']).annotate({
              jsonSchemaExamples: ['EXPIRE_TAKER'],
            }),
          ),
          workingType: Schema.Literals(['LIMIT', 'LIMIT_MAKER']),
          workingSide: Schema.Literals(['BUY', 'SELL']),
          workingClientOrderId: Schema.optionalKey(Schema.String),
          workingPrice: Schema.Number,
          workingQuantity: Schema.Number,
          workingIcebergQty: Schema.Number,
          workingTimeInForce: Schema.optionalKey(Schema.Literals(['GTC', 'IOC', 'FOK'])),
          workingStrategyId: Schema.optionalKey(Schema.Number),
          workingStrategyType: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          pendingType: Schema.Literals([
            'LIMIT',
            'MARKET',
            'STOP_LOSS',
            'STOP_LOSS_LIMIT',
            'TAKE_PROFIT',
            'TAKE_PROFIT_LIMIT',
            'LIMIT_MAKER',
          ]),
          pendingSide: Schema.Literals(['BUY', 'SELL']),
          pendingClientOrderId: Schema.optionalKey(Schema.String),
          pendingPrice: Schema.optionalKey(Schema.Number),
          pendingStopPrice: Schema.optionalKey(Schema.Number),
          pendingTrailingDelta: Schema.optionalKey(Schema.Number),
          pendingQuantity: Schema.Number,
          pendingIcebergQty: Schema.optionalKey(Schema.Number),
          pendingTimeInForce: Schema.optionalKey(Schema.Literals(['GTC', 'IOC', 'FOK'])),
          pendingStrategyId: Schema.optionalKey(Schema.Number),
          pendingStrategyType: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          timestamp: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          signature: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orderListId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ jsonSchemaExamples: [0] }),
          contingencyType: Schema.String.annotate({ jsonSchemaExamples: ['OTO'] }),
          listStatusType: Schema.String.annotate({ jsonSchemaExamples: ['EXEC_STARTED'] }),
          listOrderStatus: Schema.String.annotate({ jsonSchemaExamples: ['EXECUTING'] }),
          listClientOrderId: Schema.String.annotate({
            jsonSchemaExamples: ['yl2ERtcar1o25zcWtqVBTC'],
          }),
          transactionTime: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ jsonSchemaExamples: [1712289389158] }),
          symbol: Schema.String.annotate({ jsonSchemaExamples: ['LTCBTC'] }),
          orders: Schema.Array(
            Schema.Struct({
              symbol: Schema.String,
              orderId: Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
              clientOrderId: Schema.String,
            }).annotate({
              jsonSchemaExamples: [
                [
                  { symbol: 'LTCBTC', orderId: 4, clientOrderId: 'Bq17mn9fP6vyCn75Jw1xya' },
                  { symbol: 'LTCBTC', orderId: 5, clientOrderId: 'arLFo0zGJVDE69cvGBaU0d' },
                ],
              ],
            }),
          ),
          orderReports: Schema.Array(
            Schema.Struct({
              symbol: Schema.String,
              orderId: Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
              orderListId: Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
              clientOrderId: Schema.String,
              transactTime: Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
              price: Schema.String,
              origQty: Schema.String,
              executedQty: Schema.String,
              cummulativeQuoteQty: Schema.String,
              status: Schema.String,
              timeInForce: Schema.String,
              type: Schema.String,
              side: Schema.String,
              workingTime: Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
              selfTradePreventionMode: Schema.String,
            }).annotate({
              jsonSchemaExamples: [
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3OrderListOtoco: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.String.annotate({ jsonSchemaExamples: ['BNBUSDT'] }),
          listClientOrderId: Schema.optionalKey(Schema.String),
          newOrderRespType: Schema.optionalKey(Schema.Literals(['ACK', 'RESULT', 'FULL'])),
          selfTradePreventionMode: Schema.optionalKey(
            Schema.Literals(['EXPIRE_TAKER', 'EXPIRE_MAKER', 'EXPIRE_BOTH', 'NONE']).annotate({
              jsonSchemaExamples: ['EXPIRE_TAKER'],
            }),
          ),
          workingType: Schema.Literals(['LIMIT', 'LIMIT_MAKER']),
          workingSide: Schema.Literals(['BUY', 'SELL']),
          workingClientOrderId: Schema.optionalKey(Schema.String),
          workingPrice: Schema.Number,
          workingQuantity: Schema.Number,
          workingIcebergQty: Schema.Number,
          workingTimeInForce: Schema.optionalKey(Schema.Literals(['GTC', 'IOC', 'FOK'])),
          workingStrategyId: Schema.optionalKey(Schema.Number),
          workingStrategyType: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          pendingSide: Schema.Literals(['BUY', 'SELL']),
          pendingQuantity: Schema.Number,
          pendingAboveType: Schema.Literals(['LIMIT_MAKER', 'STOP_LOSS', 'STOP_LOSS_LIMIT']),
          pendingAboveClientOrderId: Schema.optionalKey(Schema.String),
          pendingAbovePrice: Schema.optionalKey(Schema.Number),
          pendingAboveStopPrice: Schema.optionalKey(Schema.Number),
          pendingAboveTrailingDelta: Schema.optionalKey(Schema.Number),
          pendingAboveIcebergQty: Schema.optionalKey(Schema.Number),
          pendingAboveTimeInForce: Schema.optionalKey(Schema.Literals(['GTC', 'IOC', 'FOK'])),
          pendingAboveStrategyId: Schema.optionalKey(Schema.Number),
          pendingAboveStrategyType: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          pendingBelowType: Schema.optionalKey(
            Schema.Literals(['LIMIT_MAKER', 'STOP_LOSS', 'STOP_LOSS_LIMIT']),
          ),
          pendingBelowClientOrderId: Schema.optionalKey(Schema.String),
          pendingBelowPrice: Schema.optionalKey(Schema.Number),
          pendingBelowStopPrice: Schema.optionalKey(Schema.Number),
          pendingBelowTrailingDelta: Schema.optionalKey(Schema.Number),
          pendingBelowIcebergQty: Schema.optionalKey(Schema.Number),
          pendingBelowTimeInForce: Schema.optionalKey(Schema.Literals(['GTC', 'IOC', 'FOK'])),
          pendingBelowStrategyId: Schema.optionalKey(Schema.Number),
          pendingBelowStrategyType: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          recvWindow: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ jsonSchemaExamples: [5000] }),
          ),
          timestamp: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          signature: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orderListId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ jsonSchemaExamples: [1] }),
          contingencyType: Schema.String.annotate({ jsonSchemaExamples: ['OTOCO'] }),
          listStatusType: Schema.String.annotate({ jsonSchemaExamples: ['EXEC_STARTED'] }),
          listOrderStatus: Schema.String.annotate({ jsonSchemaExamples: ['EXECUTING'] }),
          listClientOrderId: Schema.String.annotate({
            jsonSchemaExamples: ['RumwQpBaDctlUu5jyG5rs0'],
          }),
          transactionTime: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ jsonSchemaExamples: [1712291372842] }),
          symbol: Schema.String.annotate({ jsonSchemaExamples: ['LTCBTC'] }),
          orders: Schema.Array(
            Schema.Struct({
              symbol: Schema.String,
              orderId: Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
              clientOrderId: Schema.String,
            }).annotate({
              jsonSchemaExamples: [
                [
                  { symbol: 'LTCBTC', orderId: 6, clientOrderId: 'fM9Y4m23IFJVCQmIrlUmMK' },
                  { symbol: 'LTCBTC', orderId: 7, clientOrderId: '6pcQbFIzTXGZQ1e2MkGDq4' },
                  { symbol: 'LTCBTC', orderId: 8, clientOrderId: 'r4JMv9cwAYYUwwBZfbussx' },
                ],
              ],
            }),
          ),
          orderReports: Schema.Array(
            Schema.Struct({
              symbol: Schema.String,
              orderId: Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
              orderListId: Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
              clientOrderId: Schema.String,
              transactTime: Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
              price: Schema.String,
              origQty: Schema.String,
              executedQty: Schema.String,
              cummulativeQuoteQty: Schema.String,
              status: Schema.String,
              timeInForce: Schema.String,
              type: Schema.String,
              side: Schema.String,
              workingTime: Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
              selfTradePreventionMode: Schema.String,
            }).annotate({
              jsonSchemaExamples: [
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3OrderList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orderListId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          origClientOrderId: Schema.optionalKey(Schema.String),
          recvWindow: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ jsonSchemaExamples: [5000] }),
          ),
          timestamp: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          signature: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orderListId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ jsonSchemaExamples: [27] }),
          contingencyType: Schema.String.annotate({ jsonSchemaExamples: ['OCO'] }),
          listStatusType: Schema.String.annotate({ jsonSchemaExamples: ['EXEC_STARTED'] }),
          listOrderStatus: Schema.String.annotate({ jsonSchemaExamples: ['EXECUTING'] }),
          listClientOrderId: Schema.String.annotate({
            jsonSchemaExamples: ['h2USkA5YQpaXHPIrkd96xE'],
          }),
          transactionTime: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ jsonSchemaExamples: [1565245656253] }),
          symbol: Schema.String.annotate({ jsonSchemaExamples: ['LTCBTC'] }),
          orders: Schema.Array(
            Schema.Struct({
              symbol: Schema.String,
              orderId: Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
              clientOrderId: Schema.String,
            }).annotate({
              jsonSchemaExamples: [
                [
                  { symbol: 'LTCBTC', orderId: 4, clientOrderId: 'qD1gy3kc3Gx0rihm9Y3xwS' },
                  { symbol: 'LTCBTC', orderId: 5, clientOrderId: 'ARzZ9I00CPM8i3NhmU9Ega' },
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
  deleteApiV3OrderList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.String.annotate({ jsonSchemaExamples: ['BNBUSDT'] }),
          orderListId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          listClientOrderId: Schema.optionalKey(Schema.String),
          newClientOrderId: Schema.optionalKey(Schema.String),
          recvWindow: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ jsonSchemaExamples: [5000] }),
          ),
          timestamp: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          signature: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OcoOrderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AllOrderList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fromId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          startTime: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          endTime: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [5] }),
          ),
          recvWindow: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ jsonSchemaExamples: [5000] }),
          ),
          timestamp: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          signature: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            orderListId: Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ jsonSchemaExamples: [29] }),
            contingencyType: Schema.String.annotate({ jsonSchemaExamples: ['OCO'] }),
            listStatusType: Schema.String.annotate({ jsonSchemaExamples: ['EXEC_STARTED'] }),
            listOrderStatus: Schema.String.annotate({ jsonSchemaExamples: ['EXECUTING'] }),
            listClientOrderId: Schema.String.annotate({
              jsonSchemaExamples: ['amEEAXryFzFwYF1FeRpUoZ'],
            }),
            transactionTime: Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ jsonSchemaExamples: [1565245913483] }),
            symbol: Schema.String.annotate({ jsonSchemaExamples: ['LTCBTC'] }),
            isIsolated: Schema.Boolean,
            orders: Schema.Array(
              Schema.Struct({
                symbol: Schema.String,
                orderId: Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
                clientOrderId: Schema.String,
              }).annotate({
                jsonSchemaExamples: [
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3OpenOrderList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          recvWindow: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ jsonSchemaExamples: [5000] }),
          ),
          timestamp: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          signature: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            orderListId: Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ jsonSchemaExamples: [31] }),
            contingencyType: Schema.String.annotate({ jsonSchemaExamples: ['OCO'] }),
            listStatusType: Schema.String.annotate({ jsonSchemaExamples: ['EXEC_STARTED'] }),
            listOrderStatus: Schema.String.annotate({ jsonSchemaExamples: ['EXECUTING'] }),
            listClientOrderId: Schema.String.annotate({
              jsonSchemaExamples: ['wuB13fmulKj3YjdqWEcsnp'],
            }),
            transactionTime: Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ jsonSchemaExamples: [1565246080644] }),
            symbol: Schema.String.annotate({ jsonSchemaExamples: ['LTCBTC'] }),
            orders: Schema.Array(
              Schema.Struct({
                symbol: Schema.String,
                orderId: Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
                clientOrderId: Schema.String,
              }).annotate({
                jsonSchemaExamples: [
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3SorOrder: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.String.annotate({ jsonSchemaExamples: ['BNBUSDT'] }),
          side: Schema.Literals(['SELL', 'BUY']).annotate({ jsonSchemaExamples: ['SELL'] }),
          type: Schema.Literals([
            'LIMIT',
            'MARKET',
            'STOP_LOSS',
            'STOP_LOSS_LIMIT',
            'TAKE_PROFIT',
            'TAKE_PROFIT_LIMIT',
            'LIMIT_MAKER',
          ]).annotate({ jsonSchemaExamples: ['LIMIT'] }),
          timeInForce: Schema.optionalKey(
            Schema.Literals(['GTC', 'IOC', 'FOK']).annotate({ jsonSchemaExamples: ['GTC'] }),
          ),
          quantity: Schema.Number.annotate({ jsonSchemaExamples: [1] }),
          price: Schema.optionalKey(Schema.Number),
          newClientOrderId: Schema.optionalKey(Schema.String),
          strategyId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          strategyType: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          icebergQty: Schema.optionalKey(Schema.Number),
          newOrderRespType: Schema.optionalKey(Schema.Literals(['ACK', 'RESULT', 'FULL'])),
          selfTradePreventionMode: Schema.optionalKey(
            Schema.Literals(['EXPIRE_TAKER', 'EXPIRE_MAKER', 'EXPIRE_BOTH', 'NONE']).annotate({
              jsonSchemaExamples: ['EXPIRE_TAKER'],
            }),
          ),
          recvWindow: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ jsonSchemaExamples: [5000] }),
          ),
          timestamp: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          signature: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.String.annotate({ jsonSchemaExamples: ['BTCUSDT'] }),
          orderId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ jsonSchemaExamples: [2] }),
          orderListId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ jsonSchemaExamples: [-1] }),
          clientOrderId: Schema.String.annotate({ jsonSchemaExamples: ['sBI1KM6nNtOfj5tccZSKly'] }),
          transactTime: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ jsonSchemaExamples: [1689149087774] }),
          price: Schema.String.annotate({ jsonSchemaExamples: ['31000.00000000'] }),
          origQty: Schema.String.annotate({ jsonSchemaExamples: ['0.50000000'] }),
          executedQty: Schema.String.annotate({ jsonSchemaExamples: ['0.50000000'] }),
          cummulativeQuoteQty: Schema.String.annotate({ jsonSchemaExamples: ['14000.00000000'] }),
          status: Schema.String.annotate({ jsonSchemaExamples: ['FILLED'] }),
          timeInForce: Schema.String.annotate({ jsonSchemaExamples: ['GTC'] }),
          type: Schema.String.annotate({ jsonSchemaExamples: ['LIMIT'] }),
          side: Schema.String.annotate({ jsonSchemaExamples: ['BUY'] }),
          workingTime: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ jsonSchemaExamples: [1689149087774] }),
          fills: Schema.Array(
            Schema.Struct({
              matchType: Schema.String.annotate({ jsonSchemaExamples: ['ONE_PARTY_TRADE_REPORT'] }),
              price: Schema.String.annotate({ jsonSchemaExamples: ['28000.00000000'] }),
              qty: Schema.String.annotate({ jsonSchemaExamples: ['0.50000000'] }),
              commission: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
              commissionAsset: Schema.String.annotate({ jsonSchemaExamples: ['BTC'] }),
              tradeId: Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                )
                .annotate({ jsonSchemaExamples: [-1] }),
              allocId: Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                )
                .annotate({ jsonSchemaExamples: [0] }),
            }),
          ),
          workingFloor: Schema.String.annotate({ jsonSchemaExamples: ['SOR'] }),
          selfTradePreventionMode: Schema.String.annotate({ jsonSchemaExamples: ['NONE'] }),
          usedSor: Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3SorOrderTest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.String.annotate({ jsonSchemaExamples: ['BNBUSDT'] }),
          side: Schema.Literals(['SELL', 'BUY']).annotate({ jsonSchemaExamples: ['SELL'] }),
          type: Schema.Literals([
            'LIMIT',
            'MARKET',
            'STOP_LOSS',
            'STOP_LOSS_LIMIT',
            'TAKE_PROFIT',
            'TAKE_PROFIT_LIMIT',
            'LIMIT_MAKER',
          ]).annotate({ jsonSchemaExamples: ['LIMIT'] }),
          timeInForce: Schema.optionalKey(
            Schema.Literals(['GTC', 'IOC', 'FOK']).annotate({ jsonSchemaExamples: ['GTC'] }),
          ),
          quantity: Schema.Number.annotate({ jsonSchemaExamples: [1] }),
          price: Schema.optionalKey(Schema.Number),
          newClientOrderId: Schema.optionalKey(Schema.String),
          strategyId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          strategyType: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          icebergQty: Schema.optionalKey(Schema.Number),
          newOrderRespType: Schema.optionalKey(Schema.Literals(['ACK', 'RESULT', 'FULL'])),
          selfTradePreventionMode: Schema.optionalKey(
            Schema.Literals(['EXPIRE_TAKER', 'EXPIRE_MAKER', 'EXPIRE_BOTH', 'NONE']).annotate({
              jsonSchemaExamples: ['EXPIRE_TAKER'],
            }),
          ),
          computeCommissionRates: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
          ),
          recvWindow: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ jsonSchemaExamples: [5000] }),
          ),
          timestamp: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          signature: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Account: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          recvWindow: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ jsonSchemaExamples: [5000] }),
          ),
          timestamp: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          signature: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3MyTrades: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.String.annotate({ jsonSchemaExamples: ['BNBUSDT'] }),
          orderId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          startTime: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          endTime: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          fromId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [5] }),
          ),
          recvWindow: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ jsonSchemaExamples: [5000] }),
          ),
          timestamp: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          signature: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(MyTradeSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3RateLimitOrder: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          recvWindow: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ jsonSchemaExamples: [5000] }),
          ),
          timestamp: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          signature: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            rateLimitType: Schema.String,
            interval: Schema.String,
            intervalNum: Schema.Number.check(Schema.isInt32()),
            limit: Schema.Number.check(Schema.isInt32()),
            count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          }),
        ).annotate({
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.String.annotate({ jsonSchemaExamples: ['BNBUSDT'] }),
          preventedMatchId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          orderId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          fromPreventedMatchId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [5] }),
          ),
          recvWindow: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ jsonSchemaExamples: [5000] }),
          ),
          timestamp: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          signature: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            symbol: Schema.String.annotate({ jsonSchemaExamples: ['BTCUSDT'] }),
            preventedMatchId: Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ jsonSchemaExamples: [1] }),
            takerOrderId: Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ jsonSchemaExamples: [5] }),
            makerOrderId: Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ jsonSchemaExamples: [3] }),
            tradeGroupId: Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ jsonSchemaExamples: [1] }),
            selfTradePreventionMode: Schema.String.annotate({
              jsonSchemaExamples: ['EXPIRE_MAKER'],
            }),
            price: Schema.String.annotate({ jsonSchemaExamples: ['1.100000'] }),
            makerPreventedQuantity: Schema.String.annotate({ jsonSchemaExamples: ['1.300000'] }),
            transactTime: Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ jsonSchemaExamples: [1669101687094] }),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3MyAllocations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.String.annotate({ jsonSchemaExamples: ['BNBUSDT'] }),
          startTime: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          endTime: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          fromAllocationId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [5] }),
          ),
          orderId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          recvWindow: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ jsonSchemaExamples: [5000] }),
          ),
          timestamp: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          signature: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            symbol: Schema.String.annotate({ jsonSchemaExamples: ['BTCUSDT'] }),
            allocationId: Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ jsonSchemaExamples: [0] }),
            allocationType: Schema.String.annotate({ jsonSchemaExamples: ['SOR'] }),
            orderId: Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ jsonSchemaExamples: [1] }),
            orderListId: Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ jsonSchemaExamples: [-1] }),
            price: Schema.String.annotate({ jsonSchemaExamples: ['1.00000000'] }),
            qty: Schema.String.annotate({ jsonSchemaExamples: ['5.00000000'] }),
            quoteQty: Schema.String.annotate({ jsonSchemaExamples: ['5.00000000'] }),
            commission: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
            commissionAsset: Schema.String.annotate({ jsonSchemaExamples: ['BTC'] }),
            time: Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ jsonSchemaExamples: [1687506878118] }),
            isBuyer: Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
            isMaker: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
            isAllocator: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AccountCommission: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.String.annotate({ jsonSchemaExamples: ['BNBUSDT'] }),
          timestamp: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          signature: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.String.annotate({ jsonSchemaExamples: ['BTCUSDT'] }),
          standardCommission: Schema.Struct({
            maker: Schema.String.annotate({ jsonSchemaExamples: ['0.00000010'] }),
            taker: Schema.String.annotate({ jsonSchemaExamples: ['0.00000020'] }),
            buyer: Schema.String.annotate({ jsonSchemaExamples: ['0.00000030'] }),
            seller: Schema.String.annotate({ jsonSchemaExamples: ['0.00000040'] }),
          }).annotate({ description: 'Standard commission rates on trades from the order.' }),
          taxCommission: Schema.Struct({
            maker: Schema.String.annotate({ jsonSchemaExamples: ['0.00000112'] }),
            taker: Schema.String.annotate({ jsonSchemaExamples: ['0.00000114'] }),
            buyer: Schema.String.annotate({ jsonSchemaExamples: ['0.00000118'] }),
            seller: Schema.String.annotate({ jsonSchemaExamples: ['0.00000116'] }),
          }).annotate({ description: 'Tax commission rates for trades from the order.' }),
          discount: Schema.Struct({
            enabledForAccount: Schema.optionalKey(
              Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
            ),
            enabledForSymbol: Schema.optionalKey(
              Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
            ),
            discountAsset: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['BNB'] }),
            ),
            discount: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Standard commission is reduced by this rate when paying commission in BNB.',
                jsonSchemaExamples: ['0.25000000'],
              }),
            ),
          }).annotate({ description: 'Discount commission when paying in BNB.' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3UserDataStream: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          listenKey: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'pqia91ma19a5s61cv6a81va65sdf19v8a65a1a5s61cv6a81va65sdf19v8a65a1',
              ],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3UserDataStream: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          listenKey: Schema.String.annotate({
            jsonSchemaExamples: [
              'pqia91ma19a5s61cv6a81va65sdf19v8a65a1a5s61cv6a81va65sdf19v8a65a1',
            ],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3UserDataStream: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          listenKey: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'pqia91ma19a5s61cv6a81va65sdf19v8a65a1a5s61cv6a81va65sdf19v8a65a1',
              ],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
