import { Schema, SchemaTransformation } from 'effect'

export const AccountSchema = Schema.Struct({
  makerCommission: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ jsonSchemaExamples: [15] }),
  takerCommission: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ jsonSchemaExamples: [15] }),
  buyerCommission: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ jsonSchemaExamples: [0] }),
  sellerCommission: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ jsonSchemaExamples: [0] }),
  commissionRates: Schema.Struct({
    maker: Schema.String.annotate({ jsonSchemaExamples: ['0.00150000'] }),
    taker: Schema.String.annotate({ jsonSchemaExamples: ['0.00150000'] }),
    buyer: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
    seller: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
  }),
  canTrade: Schema.Boolean,
  canWithdraw: Schema.Boolean,
  canDeposit: Schema.Boolean,
  brokered: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
  requireSelfTradePrevention: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
  preventSor: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
  updateTime: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ jsonSchemaExamples: [123456789] }),
  accountType: Schema.String.annotate({ jsonSchemaExamples: ['SPOT'] }),
  balances: Schema.Array(
    Schema.Struct({
      asset: Schema.String.annotate({ jsonSchemaExamples: ['BTC'] }),
      free: Schema.String.annotate({ jsonSchemaExamples: ['4723846.89208129'] }),
      locked: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
    }),
  ),
  permissions: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['SPOT'] })),
  uid: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ jsonSchemaExamples: [354937868] }),
})

export type AccountSchema = Schema.Schema.Type<typeof AccountSchema>

export const OrderSchema = Schema.Struct({
  symbol: Schema.String.annotate({ jsonSchemaExamples: ['BNBBTC'] }),
  origClientOrderId: Schema.String.annotate({ jsonSchemaExamples: ['msXkySR3u5uYwpvRMFsi3u'] }),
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ jsonSchemaExamples: [28] }),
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Unless OCO, value will be -1', jsonSchemaExamples: [-1] }),
  clientOrderId: Schema.String.annotate({ jsonSchemaExamples: ['6gCrw2kRUAF9CvJDGP16IP'] }),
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ jsonSchemaExamples: [1507725176595] }),
  price: Schema.String.annotate({ jsonSchemaExamples: ['1.00000000'] }),
  origQty: Schema.String.annotate({ jsonSchemaExamples: ['10.00000000'] }),
  executedQty: Schema.String.annotate({ jsonSchemaExamples: ['10.00000000'] }),
  cummulativeQuoteQty: Schema.String.annotate({ jsonSchemaExamples: ['10.00000000'] }),
  status: Schema.String.annotate({ jsonSchemaExamples: ['FILLED'] }),
  timeInForce: Schema.String.annotate({ jsonSchemaExamples: ['GTC'] }),
  type: Schema.String.annotate({ jsonSchemaExamples: ['LIMIT'] }),
  side: Schema.String.annotate({ jsonSchemaExamples: ['SELL'] }),
  selfTradePreventionMode: Schema.String.annotate({ jsonSchemaExamples: ['NONE'] }),
})

export type OrderSchema = Schema.Schema.Type<typeof OrderSchema>

export const OcoOrderSchema = Schema.Struct({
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ jsonSchemaExamples: [1929] }),
  contingencyType: Schema.String.annotate({ jsonSchemaExamples: ['OCO'] }),
  listStatusType: Schema.String.annotate({ jsonSchemaExamples: ['ALL_DONE'] }),
  listOrderStatus: Schema.String.annotate({ jsonSchemaExamples: ['ALL_DONE'] }),
  listClientOrderId: Schema.String.annotate({ jsonSchemaExamples: ['C3wyj4WVEktd7u9aVBRXcN'] }),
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ jsonSchemaExamples: [1574040868128] }),
  symbol: Schema.String.annotate({ jsonSchemaExamples: ['BNBBTC'] }),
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      clientOrderId: Schema.String,
    }),
  ).annotate({
    jsonSchemaExamples: [
      [
        { symbol: 'BNBBTC', orderId: 2, clientOrderId: 'pO9ufTiFGg3nw2fOdgeOXa' },
        { symbol: 'BNBBTC', orderId: 3, clientOrderId: 'TXOvglzXuaubXAaENpaRCB' },
      ],
    ],
  }),
  orderReports: Schema.Array(
    Schema.Struct({
      symbol: Schema.String,
      origClientOrderId: Schema.String,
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      clientOrderId: Schema.String,
      price: Schema.String,
      origQty: Schema.String,
      executedQty: Schema.String,
      cummulativeQuoteQty: Schema.String,
      status: Schema.String,
      timeInForce: Schema.String,
      type: Schema.String,
      side: Schema.String,
      stopPrice: Schema.String,
      selfTradePreventionMode: Schema.String,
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    }),
  ).annotate({
    jsonSchemaExamples: [
      [
        {
          symbol: 'BNBBTC',
          origClientOrderId: 'pO9ufTiFGg3nw2fOdgeOXa',
          orderId: 2,
          orderListId: 0,
          clientOrderId: 'unfWT8ig8i0uj6lPuYLez6',
          price: '1.00000000',
          origQty: '10.00000000',
          executedQty: '0.00000000',
          cummulativeQuoteQty: '0.00000000',
          status: 'CANCELED',
          timeInForce: 'GTC',
          type: 'STOP_LOSS_LIMIT',
          side: 'SELL',
          stopPrice: '1.00000000',
          transactTime: 1688005070874,
        },
        {
          symbol: 'BNBBTC',
          origClientOrderId: 'TXOvglzXuaubXAaENpaRCB',
          orderId: 3,
          orderListId: 0,
          clientOrderId: 'unfWT8ig8i0uj6lPuYLez6',
          price: '3.00000000',
          origQty: '10.00000000',
          executedQty: '0.00000000',
          cummulativeQuoteQty: '0.00000000',
          status: 'CANCELED',
          timeInForce: 'GTC',
          type: 'LIMIT_MAKER',
          side: 'SELL',
          selfTradePreventionMode: 'NONE',
          transactTime: 1688005070874,
        },
      ],
    ],
  }),
})

export type OcoOrderSchema = Schema.Schema.Type<typeof OcoOrderSchema>

export const MarginOcoOrderSchema = Schema.Struct({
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ jsonSchemaExamples: [0] }),
  contingencyType: Schema.String.annotate({ jsonSchemaExamples: ['OCO'] }),
  listStatusType: Schema.String.annotate({ jsonSchemaExamples: ['ALL_DONE'] }),
  listOrderStatus: Schema.String.annotate({ jsonSchemaExamples: ['ALL_DONE'] }),
  listClientOrderId: Schema.String.annotate({ jsonSchemaExamples: ['C3wyj4WVEktd7u9aVBRXcN'] }),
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ jsonSchemaExamples: [1574040868128] }),
  symbol: Schema.String.annotate({ jsonSchemaExamples: ['BNBUSDT'] }),
  isIsolated: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      clientOrderId: Schema.String,
    }).annotate({
      jsonSchemaExamples: [
        [
          { symbol: 'BNBUSDT', orderId: 2, clientOrderId: 'pO9ufTiFGg3nw2fOdgeOXa' },
          { symbol: 'BNBUSDT', orderId: 3, clientOrderId: 'TXOvglzXuaubXAaENpaRCB' },
        ],
      ],
    }),
  ),
  orderReports: Schema.Array(
    Schema.Struct({
      symbol: Schema.String,
      origClientOrderId: Schema.String,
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      clientOrderId: Schema.String,
      price: Schema.String,
      origQty: Schema.String,
      executedQty: Schema.String,
      cummulativeQuoteQty: Schema.String,
      status: Schema.String,
      timeInForce: Schema.String,
      type: Schema.String,
      side: Schema.String,
      stopPrice: Schema.String,
    }).annotate({
      jsonSchemaExamples: [
        [
          {
            symbol: 'BNBUSDT',
            origClientOrderId: 'pO9ufTiFGg3nw2fOdgeOXa',
            orderId: 2,
            orderListId: 0,
            clientOrderId: 'unfWT8ig8i0uj6lPuYLez6',
            price: '1.00000000',
            origQty: '10.00000000',
            executedQty: '0.00000000',
            cummulativeQuoteQty: '0.00000000',
            status: 'CANCELED',
            timeInForce: 'GTC',
            type: 'STOP_LOSS_LIMIT',
            side: 'SELL',
            stopPrice: '1.00000000',
          },
          {
            symbol: 'BNBUSDT',
            origClientOrderId: 'TXOvglzXuaubXAaENpaRCB',
            orderId: 3,
            orderListId: 0,
            clientOrderId: 'unfWT8ig8i0uj6lPuYLez6',
            price: '3.00000000',
            origQty: '10.00000000',
            executedQty: '0.00000000',
            cummulativeQuoteQty: '0.00000000',
            status: 'CANCELED',
            timeInForce: 'GTC',
            type: 'LIMIT_MAKER',
            side: 'SELL',
          },
        ],
      ],
    }),
  ),
})

export type MarginOcoOrderSchema = Schema.Schema.Type<typeof MarginOcoOrderSchema>

export const OrderDetailsSchema = Schema.Struct({
  symbol: Schema.String.annotate({ jsonSchemaExamples: ['LTCBTC'] }),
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Unless OCO, value will be -1', jsonSchemaExamples: [-1] }),
  clientOrderId: Schema.String.annotate({ jsonSchemaExamples: ['myOrder1'] }),
  price: Schema.String.annotate({ jsonSchemaExamples: ['0.1'] }),
  origQty: Schema.String.annotate({ jsonSchemaExamples: ['1.0'] }),
  executedQty: Schema.String.annotate({ jsonSchemaExamples: ['0.0'] }),
  cummulativeQuoteQty: Schema.String.annotate({ jsonSchemaExamples: ['0.0'] }),
  status: Schema.String.annotate({ jsonSchemaExamples: ['NEW'] }),
  timeInForce: Schema.String.annotate({ jsonSchemaExamples: ['GTC'] }),
  type: Schema.String.annotate({ jsonSchemaExamples: ['LIMIT'] }),
  side: Schema.String.annotate({ jsonSchemaExamples: ['BUY'] }),
  stopPrice: Schema.String.annotate({ jsonSchemaExamples: ['0.0'] }),
  icebergQty: Schema.String.annotate({ jsonSchemaExamples: ['0.0'] }),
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ jsonSchemaExamples: [1499827319559] }),
  updateTime: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ jsonSchemaExamples: [1499827319559] }),
  isWorking: Schema.Boolean,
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ jsonSchemaExamples: [1499827319559] }),
  origQuoteOrderQty: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
  selfTradePreventionMode: Schema.String.annotate({ jsonSchemaExamples: ['NONE'] }),
  preventedMatchId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
  ),
  preventedQuantity: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['1.200000'] }),
  ),
})

export type OrderDetailsSchema = Schema.Schema.Type<typeof OrderDetailsSchema>

export const OrderResponseAckSchema = Schema.Struct({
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ jsonSchemaExamples: [28] }),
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ jsonSchemaExamples: [-1] }),
  clientOrderId: Schema.String.annotate({ jsonSchemaExamples: ['6gCrw2kRUAF9CvJDGP16IP'] }),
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ jsonSchemaExamples: [1507725176595] }),
})

export type OrderResponseAckSchema = Schema.Schema.Type<typeof OrderResponseAckSchema>

export const OrderResponseResultSchema = Schema.Struct({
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ jsonSchemaExamples: [28] }),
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ jsonSchemaExamples: [-1] }),
  clientOrderId: Schema.String.annotate({ jsonSchemaExamples: ['6gCrw2kRUAF9CvJDGP16IP'] }),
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ jsonSchemaExamples: [1507725176595] }),
  price: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
  origQty: Schema.String.annotate({ jsonSchemaExamples: ['10.00000000'] }),
  executedQty: Schema.String.annotate({ jsonSchemaExamples: ['10.00000000'] }),
  cummulativeQuoteQty: Schema.String.annotate({ jsonSchemaExamples: ['10.00000000'] }),
  status: Schema.String.annotate({ jsonSchemaExamples: ['FILLED'] }),
  timeInForce: Schema.String.annotate({ jsonSchemaExamples: ['GTC'] }),
  type: Schema.String.annotate({ jsonSchemaExamples: ['MARKET'] }),
  side: Schema.String.annotate({ jsonSchemaExamples: ['SELL'] }),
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ jsonSchemaExamples: [1] }),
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ jsonSchemaExamples: [1000000] }),
  ),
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ jsonSchemaExamples: [1507725176595] }),
  selfTradePreventionMode: Schema.String.annotate({ jsonSchemaExamples: ['NONE'] }),
})

export type OrderResponseResultSchema = Schema.Schema.Type<typeof OrderResponseResultSchema>

export const OrderResponseFullSchema = Schema.Struct({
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ jsonSchemaExamples: [28] }),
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ jsonSchemaExamples: [-1] }),
  clientOrderId: Schema.String.annotate({ jsonSchemaExamples: ['6gCrw2kRUAF9CvJDGP16IP'] }),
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ jsonSchemaExamples: [1507725176595] }),
  price: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
  origQty: Schema.String.annotate({ jsonSchemaExamples: ['10.00000000'] }),
  executedQty: Schema.String.annotate({ jsonSchemaExamples: ['10.00000000'] }),
  cummulativeQuoteQty: Schema.String.annotate({ jsonSchemaExamples: ['10.00000000'] }),
  status: Schema.String.annotate({ jsonSchemaExamples: ['FILLED'] }),
  timeInForce: Schema.String.annotate({ jsonSchemaExamples: ['GTC'] }),
  type: Schema.String.annotate({ jsonSchemaExamples: ['MARKET'] }),
  side: Schema.String.annotate({ jsonSchemaExamples: ['SELL'] }),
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ jsonSchemaExamples: [1] }),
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ jsonSchemaExamples: [1000000] }),
  ),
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ jsonSchemaExamples: [1507725176595] }),
  selfTradePreventionMode: Schema.String.annotate({ jsonSchemaExamples: ['NONE'] }),
  fills: Schema.Array(
    Schema.Struct({
      price: Schema.String.annotate({ jsonSchemaExamples: ['4000.00000000'] }),
      qty: Schema.String.annotate({ jsonSchemaExamples: ['1.00000000'] }),
      commission: Schema.String.annotate({ jsonSchemaExamples: ['4.00000000'] }),
      commissionAsset: Schema.String.annotate({ jsonSchemaExamples: ['USDT'] }),
    }),
  ),
})

export type OrderResponseFullSchema = Schema.Schema.Type<typeof OrderResponseFullSchema>

export const MarginOrderSchema = Schema.Struct({
  symbol: Schema.String.annotate({ jsonSchemaExamples: ['LTCBTC'] }),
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ jsonSchemaExamples: [28] }),
  origClientOrderId: Schema.String.annotate({ jsonSchemaExamples: ['msXkySR3u5uYwpvRMFsi3u'] }),
  clientOrderId: Schema.String.annotate({ jsonSchemaExamples: ['6gCrw2kRUAF9CvJDGP16IP'] }),
  price: Schema.String.annotate({ jsonSchemaExamples: ['1.00000000'] }),
  origQty: Schema.String.annotate({ jsonSchemaExamples: ['10.00000000'] }),
  executedQty: Schema.String.annotate({ jsonSchemaExamples: ['8.00000000'] }),
  cummulativeQuoteQty: Schema.String.annotate({ jsonSchemaExamples: ['8.00000000'] }),
  status: Schema.String.annotate({ jsonSchemaExamples: ['CANCELED'] }),
  timeInForce: Schema.String.annotate({ jsonSchemaExamples: ['GTC'] }),
  type: Schema.String.annotate({ jsonSchemaExamples: ['LIMIT'] }),
  side: Schema.String.annotate({ jsonSchemaExamples: ['SELL'] }),
})

export type MarginOrderSchema = Schema.Schema.Type<typeof MarginOrderSchema>

export const MarginOrderDetailSchema = Schema.Struct({
  clientOrderId: Schema.String.annotate({ jsonSchemaExamples: ['ZwfQzuDIGpceVhKW5DvCmO'] }),
  cummulativeQuoteQty: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
  executedQty: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
  icebergQty: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
  isWorking: Schema.Boolean,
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ jsonSchemaExamples: [213205622] }),
  origQty: Schema.String.annotate({ jsonSchemaExamples: ['0.30000000'] }),
  price: Schema.String.annotate({ jsonSchemaExamples: ['0.00493630'] }),
  side: Schema.String.annotate({ jsonSchemaExamples: ['SELL'] }),
  status: Schema.String.annotate({ jsonSchemaExamples: ['NEW'] }),
  stopPrice: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
  symbol: Schema.String.annotate({ jsonSchemaExamples: ['BNBBTC'] }),
  isIsolated: Schema.Boolean,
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ jsonSchemaExamples: [1562133008725] }),
  timeInForce: Schema.String.annotate({ jsonSchemaExamples: ['GTC'] }),
  type: Schema.String.annotate({ jsonSchemaExamples: ['LIMIT'] }),
  updateTime: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ jsonSchemaExamples: [1562133008725] }),
  selfTradePreventionMode: Schema.String.annotate({ jsonSchemaExamples: ['NONE'] }),
})

export type MarginOrderDetailSchema = Schema.Schema.Type<typeof MarginOrderDetailSchema>

export const CanceledMarginOrderDetailSchema = Schema.Struct({
  symbol: Schema.String.annotate({ jsonSchemaExamples: ['BNBUSDT'] }),
  isIsolated: Schema.Boolean,
  origClientOrderId: Schema.String.annotate({ jsonSchemaExamples: ['E6APeyTJvkMvLMYMqu1KQ4'] }),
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ jsonSchemaExamples: [11] }),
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ jsonSchemaExamples: [-1] }),
  clientOrderId: Schema.String.annotate({ jsonSchemaExamples: ['pXLV6Hz6mprAcVYpVMTGgx'] }),
  price: Schema.String.annotate({ jsonSchemaExamples: ['0.089853'] }),
  origQty: Schema.String.annotate({ jsonSchemaExamples: ['0.178622'] }),
  executedQty: Schema.String.annotate({ jsonSchemaExamples: ['0.000000'] }),
  cummulativeQuoteQty: Schema.String.annotate({ jsonSchemaExamples: ['0.000000'] }),
  status: Schema.String.annotate({ jsonSchemaExamples: ['CANCELED'] }),
  timeInForce: Schema.String.annotate({ jsonSchemaExamples: ['GTC'] }),
  type: Schema.String.annotate({ jsonSchemaExamples: ['LIMIT'] }),
  side: Schema.String.annotate({ jsonSchemaExamples: ['BUY'] }),
})

export type CanceledMarginOrderDetailSchema = Schema.Schema.Type<
  typeof CanceledMarginOrderDetailSchema
>

export const MarginOrderResponseAckSchema = Schema.Struct({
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ jsonSchemaExamples: [28] }),
  clientOrderId: Schema.String.annotate({ jsonSchemaExamples: ['6gCrw2kRUAF9CvJDGP16IP'] }),
  isIsolated: Schema.Boolean,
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ jsonSchemaExamples: [1507725176595] }),
})

export type MarginOrderResponseAckSchema = Schema.Schema.Type<typeof MarginOrderResponseAckSchema>

export const MarginOrderResponseResultSchema = Schema.Struct({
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ jsonSchemaExamples: [28] }),
  clientOrderId: Schema.String.annotate({ jsonSchemaExamples: ['6gCrw2kRUAF9CvJDGP16IP'] }),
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ jsonSchemaExamples: [1507725176595] }),
  price: Schema.String.annotate({ jsonSchemaExamples: ['1.00000000'] }),
  origQty: Schema.String.annotate({ jsonSchemaExamples: ['10.00000000'] }),
  executedQty: Schema.String.annotate({ jsonSchemaExamples: ['10.00000000'] }),
  cummulativeQuoteQty: Schema.String.annotate({ jsonSchemaExamples: ['10.00000000'] }),
  status: Schema.String.annotate({ jsonSchemaExamples: ['FILLED'] }),
  timeInForce: Schema.String.annotate({ jsonSchemaExamples: ['GTC'] }),
  type: Schema.String.annotate({ jsonSchemaExamples: ['MARKET'] }),
  isIsolated: Schema.Boolean,
  side: Schema.String.annotate({ jsonSchemaExamples: ['SELL'] }),
})

export type MarginOrderResponseResultSchema = Schema.Schema.Type<
  typeof MarginOrderResponseResultSchema
>

export const MarginOrderResponseFullSchema = Schema.Struct({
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ jsonSchemaExamples: [28] }),
  clientOrderId: Schema.String.annotate({ jsonSchemaExamples: ['6gCrw2kRUAF9CvJDGP16IP'] }),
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ jsonSchemaExamples: [1507725176595] }),
  price: Schema.String.annotate({ jsonSchemaExamples: ['1.00000000'] }),
  origQty: Schema.String.annotate({ jsonSchemaExamples: ['10.00000000'] }),
  executedQty: Schema.String.annotate({ jsonSchemaExamples: ['10.00000000'] }),
  cummulativeQuoteQty: Schema.String.annotate({ jsonSchemaExamples: ['10.00000000'] }),
  status: Schema.String.annotate({ jsonSchemaExamples: ['FILLED'] }),
  timeInForce: Schema.String.annotate({ jsonSchemaExamples: ['GTC'] }),
  type: Schema.String.annotate({ jsonSchemaExamples: ['MARKET'] }),
  side: Schema.String.annotate({ jsonSchemaExamples: ['SELL'] }),
  marginBuyBorrowAmount: Schema.Number.annotate({
    description: 'will not return if no margin trade happens',
    jsonSchemaExamples: [5],
  }),
  marginBuyBorrowAsset: Schema.String.annotate({
    description: 'will not return if no margin trade happens',
    jsonSchemaExamples: ['BTC'],
  }),
  isIsolated: Schema.Boolean,
  fills: Schema.Array(
    Schema.Struct({
      price: Schema.String.annotate({ jsonSchemaExamples: ['4000.00000000'] }),
      qty: Schema.String.annotate({ jsonSchemaExamples: ['1.00000000'] }),
      commission: Schema.String.annotate({ jsonSchemaExamples: ['4.00000000'] }),
      commissionAsset: Schema.String.annotate({ jsonSchemaExamples: ['USDT'] }),
    }),
  ),
})

export type MarginOrderResponseFullSchema = Schema.Schema.Type<typeof MarginOrderResponseFullSchema>

export const MarginTradeSchema = Schema.Struct({
  commission: Schema.String.annotate({ jsonSchemaExamples: ['0.00006000'] }),
  commissionAsset: Schema.String.annotate({ jsonSchemaExamples: ['BTC'] }),
  id: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ jsonSchemaExamples: [28] }),
  isBestMatch: Schema.Boolean,
  isBuyer: Schema.Boolean,
  isMaker: Schema.Boolean,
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ jsonSchemaExamples: [28] }),
  price: Schema.String.annotate({ jsonSchemaExamples: ['0.02000000'] }),
  qty: Schema.String.annotate({ jsonSchemaExamples: ['1.02000000'] }),
  symbol: Schema.String.annotate({ jsonSchemaExamples: ['BNBBTC'] }),
  isIsolated: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ jsonSchemaExamples: [1507725176595] }),
})

export type MarginTradeSchema = Schema.Schema.Type<typeof MarginTradeSchema>

export const MarginTransferDetailsSchema = Schema.Struct({
  rows: Schema.Array(
    Schema.Struct({
      amount: Schema.String.annotate({ jsonSchemaExamples: ['0.10000000'] }),
      asset: Schema.String.annotate({ jsonSchemaExamples: ['BNB'] }),
      status: Schema.String.annotate({ jsonSchemaExamples: ['CONFIRMED'] }),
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ jsonSchemaExamples: [1566898617000] }),
      txId: Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ jsonSchemaExamples: [5240372201] }),
      type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ROLL_IN'] })),
      transFrom: Schema.String.annotate({ jsonSchemaExamples: ['SPOT'] }),
      transTo: Schema.String.annotate({ jsonSchemaExamples: ['ISOLATED_MARGIN'] }),
    }),
  ),
  total: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [1] }),
})

export type MarginTransferDetailsSchema = Schema.Schema.Type<typeof MarginTransferDetailsSchema>

export const IsolatedMarginAccountInfoSchema = Schema.Struct({
  assets: Schema.Array(
    Schema.Struct({
      baseAsset: Schema.Struct({
        asset: Schema.String.annotate({ jsonSchemaExamples: ['BTC'] }),
        borrowEnabled: Schema.Boolean,
        borrowed: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
        free: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
        interest: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
        locked: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
        netAsset: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
        netAssetOfBtc: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
        repayEnabled: Schema.Boolean,
        totalAsset: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
      }),
      quoteAsset: Schema.Struct({
        asset: Schema.String.annotate({ jsonSchemaExamples: ['USDT'] }),
        borrowEnabled: Schema.Boolean,
        borrowed: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
        free: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
        interest: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
        locked: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
        netAsset: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
        netAssetOfBtc: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
        repayEnabled: Schema.Boolean,
        totalAsset: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
      }),
      symbol: Schema.String.annotate({ jsonSchemaExamples: ['BTCUSDT'] }),
      isolatedCreated: Schema.Boolean,
      enabled: Schema.Boolean.annotate({ description: 'true-enabled, false-disabled' }),
      marginLevel: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
      marginLevelStatus: Schema.String.annotate({
        description: '"EXCESSIVE", "NORMAL", "MARGIN_CALL", "PRE_LIQUIDATION", "FORCE_LIQUIDATION"',
        jsonSchemaExamples: ['EXCESSIVE'],
      }),
      marginRatio: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
      indexPrice: Schema.String.annotate({ jsonSchemaExamples: ['10000.00000000'] }),
      liquidatePrice: Schema.String.annotate({ jsonSchemaExamples: ['1000.00000000'] }),
      liquidateRate: Schema.String.annotate({ jsonSchemaExamples: ['1.00000000'] }),
      tradeEnabled: Schema.Boolean,
    }),
  ),
  totalAssetOfBtc: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
  totalLiabilityOfBtc: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
  totalNetAssetOfBtc: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
})

export type IsolatedMarginAccountInfoSchema = Schema.Schema.Type<
  typeof IsolatedMarginAccountInfoSchema
>

export const BookTickerSchema = Schema.Struct({
  symbol: Schema.String.annotate({ jsonSchemaExamples: ['BNBBTC'] }),
  bidPrice: Schema.String.annotate({ jsonSchemaExamples: ['16.36240000'] }),
  bidQty: Schema.String.annotate({ jsonSchemaExamples: ['256.78000000'] }),
  askPrice: Schema.String.annotate({ jsonSchemaExamples: ['16.36450000'] }),
  askQty: Schema.String.annotate({ jsonSchemaExamples: ['12.56000000'] }),
})

export type BookTickerSchema = Schema.Schema.Type<typeof BookTickerSchema>

export const BookTickerListSchema = Schema.Array(BookTickerSchema)

export type BookTickerListSchema = Schema.Schema.Type<typeof BookTickerListSchema>

export const PriceTickerSchema = Schema.Struct({
  symbol: Schema.String.annotate({ jsonSchemaExamples: ['BNBBTC'] }),
  price: Schema.String.annotate({ jsonSchemaExamples: ['0.17160000'] }),
})

export type PriceTickerSchema = Schema.Schema.Type<typeof PriceTickerSchema>

export const PriceTickerListSchema = Schema.Array(PriceTickerSchema)

export type PriceTickerListSchema = Schema.Schema.Type<typeof PriceTickerListSchema>

export const RepaymentInfoSchema = Schema.Struct({
  loanCoin: Schema.String.annotate({ jsonSchemaExamples: ['BUSD'] }),
  remainingPrincipal: Schema.String.annotate({ jsonSchemaExamples: ['100.5'] }),
  remainingInterest: Schema.String.annotate({ jsonSchemaExamples: ['0'] }),
  collateralCoin: Schema.String.annotate({ jsonSchemaExamples: ['BNB'] }),
  remainingCollateral: Schema.String.annotate({ jsonSchemaExamples: ['5.253'] }),
  currentLTV: Schema.String.annotate({ jsonSchemaExamples: ['0.25'] }),
  repayStatus: Schema.String.annotate({ jsonSchemaExamples: ['Repaying'] }),
})

export type RepaymentInfoSchema = Schema.Schema.Type<typeof RepaymentInfoSchema>

export const RepaymentInfo2Schema = Schema.Struct({
  loanCoin: Schema.String.annotate({ jsonSchemaExamples: ['BUSD'] }),
  collateralCoin: Schema.String.annotate({ jsonSchemaExamples: ['BNB'] }),
  repayStatus: Schema.String.annotate({ jsonSchemaExamples: ['Repaying'] }),
})

export type RepaymentInfo2Schema = Schema.Schema.Type<typeof RepaymentInfo2Schema>

export const TickerSchema = Schema.Struct({
  symbol: Schema.String.annotate({ jsonSchemaExamples: ['BNBBTC'] }),
  priceChange: Schema.String.annotate({ jsonSchemaExamples: ['0.17160000'] }),
  priceChangePercent: Schema.String.annotate({ jsonSchemaExamples: ['1.060'] }),
  prevClosePrice: Schema.String.annotate({ jsonSchemaExamples: ['16.35920000'] }),
  lastPrice: Schema.String.annotate({ jsonSchemaExamples: ['27.84000000'] }),
  bidPrice: Schema.String.annotate({ jsonSchemaExamples: ['16.34488284'] }),
  bidQty: Schema.String.annotate({ jsonSchemaExamples: ['16.34488284'] }),
  askPrice: Schema.String.annotate({ jsonSchemaExamples: ['16.35920000'] }),
  askQty: Schema.String.annotate({ jsonSchemaExamples: ['25.06000000'] }),
  openPrice: Schema.String.annotate({ jsonSchemaExamples: ['16.18760000'] }),
  highPrice: Schema.String.annotate({ jsonSchemaExamples: ['16.55000000'] }),
  lowPrice: Schema.String.annotate({ jsonSchemaExamples: ['16.16940000'] }),
  volume: Schema.String.annotate({ jsonSchemaExamples: ['1678279.95000000'] }),
  quoteVolume: Schema.String.annotate({ jsonSchemaExamples: ['27431289.14792300'] }),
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ jsonSchemaExamples: [1592808788637] }),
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ jsonSchemaExamples: [1592895188637] }),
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ jsonSchemaExamples: [62683296] }),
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ jsonSchemaExamples: [62739253] }),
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ jsonSchemaExamples: [55958] }),
})

export type TickerSchema = Schema.Schema.Type<typeof TickerSchema>

export const TickerListSchema = Schema.Array(TickerSchema)

export type TickerListSchema = Schema.Schema.Type<typeof TickerListSchema>

export const DayTickerSchema = Schema.Struct({
  symbol: Schema.String.annotate({ jsonSchemaExamples: ['BTCUSDT'] }),
  priceChange: Schema.String.annotate({
    description: 'Absolute price change',
    jsonSchemaExamples: ['-83.13000000'],
  }),
  priceChangePercent: Schema.String.annotate({
    description: 'Relative price change in percent',
    jsonSchemaExamples: ['-0.317'],
  }),
  weightedAvgPrice: Schema.String.annotate({
    description: 'quoteVolume / volume',
    jsonSchemaExamples: ['26234.58803036'],
  }),
  openPrice: Schema.String.annotate({ jsonSchemaExamples: ['26304.80000000'] }),
  highPrice: Schema.String.annotate({ jsonSchemaExamples: ['26397.46000000'] }),
  lowPrice: Schema.String.annotate({ jsonSchemaExamples: ['26088.34000000'] }),
  lastPrice: Schema.String.annotate({ jsonSchemaExamples: ['26221.67000000'] }),
  volume: Schema.String.annotate({
    description: 'Volume in base asset',
    jsonSchemaExamples: ['18495.35066000'],
  }),
  quoteVolume: Schema.String.annotate({
    description: 'Volume in quote asset',
    jsonSchemaExamples: ['485217905.04210480'],
  }),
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ jsonSchemaExamples: [1695686400000] }),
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ jsonSchemaExamples: [1695772799999] }),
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'Trade ID of the first trade in the interval',
      jsonSchemaExamples: [3220151555],
    }),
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'Trade ID of the last trade in the interval',
      jsonSchemaExamples: [3220849281],
    }),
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Number of trades in the interval', jsonSchemaExamples: [697727] }),
})

export type DayTickerSchema = Schema.Schema.Type<typeof DayTickerSchema>

export const DayTickerListSchema = Schema.Array(DayTickerSchema)

export type DayTickerListSchema = Schema.Schema.Type<typeof DayTickerListSchema>

export const MyTradeSchema = Schema.Struct({
  symbol: Schema.String.annotate({ jsonSchemaExamples: ['BNBBTC'] }),
  id: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Trade id', jsonSchemaExamples: [28457] }),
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ jsonSchemaExamples: [100234] }),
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ jsonSchemaExamples: [-1] }),
  price: Schema.String.annotate({ description: 'Price', jsonSchemaExamples: ['4.00000100'] }),
  qty: Schema.String.annotate({
    description: 'Amount of base asset',
    jsonSchemaExamples: ['12.00000000'],
  }),
  quoteQty: Schema.String.annotate({
    description: 'Amount of quote asset',
    jsonSchemaExamples: ['48.000012'],
  }),
  commission: Schema.String.annotate({ jsonSchemaExamples: ['10.10000000'] }),
  commissionAsset: Schema.String.annotate({ jsonSchemaExamples: ['BNB'] }),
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Trade timestamp', jsonSchemaExamples: [1499865549590] }),
  isBuyer: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
  isMaker: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
  isBestMatch: Schema.Boolean,
})

export type MyTradeSchema = Schema.Schema.Type<typeof MyTradeSchema>

export const TransactionSchema = Schema.Struct({
  tranId: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'transaction id', jsonSchemaExamples: [345196462] }),
})

export type TransactionSchema = Schema.Schema.Type<typeof TransactionSchema>

export const TradeSchema = Schema.Struct({
  id: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'trade id', jsonSchemaExamples: [345196462] }),
  price: Schema.String.annotate({ description: 'price', jsonSchemaExamples: ['9638.99000000'] }),
  qty: Schema.String.annotate({
    description: 'amount of base asset',
    jsonSchemaExamples: ['0.02077200'],
  }),
  quoteQty: Schema.String.annotate({
    description: 'amount of quote asset',
    jsonSchemaExamples: ['0.02077200'],
  }),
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'Trade executed timestamp, as same as `T` in the stream',
      jsonSchemaExamples: [1592887772684],
    }),
  isBuyerMaker: Schema.Boolean,
  isBestMatch: Schema.Boolean,
})

export type TradeSchema = Schema.Schema.Type<typeof TradeSchema>

export const AggTradeSchema = Schema.Struct({
  a: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Aggregate tradeId', jsonSchemaExamples: [26129] }),
  p: Schema.String.annotate({ description: 'Price', jsonSchemaExamples: ['0.01633102'] }),
  q: Schema.String.annotate({ description: 'Quantity', jsonSchemaExamples: ['4.70443515'] }),
  f: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'First tradeId', jsonSchemaExamples: [27781] }),
  l: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Last tradeId', jsonSchemaExamples: [27781] }),
  T: Schema.Boolean.annotate({ description: 'Timestamp', jsonSchemaExamples: [1498793709153] }),
  m: Schema.Boolean.annotate({ description: 'Was the buyer the maker?' }),
  M: Schema.Boolean.annotate({ description: 'Was the trade the best price match?' }),
})

export type AggTradeSchema = Schema.Schema.Type<typeof AggTradeSchema>

export const BnbBurnStatusSchema = Schema.Struct({
  spotBNBBurn: Schema.Boolean,
  interestBNBBurn: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
})

export type BnbBurnStatusSchema = Schema.Schema.Type<typeof BnbBurnStatusSchema>

export const SnapshotSpotSchema = Schema.Struct({
  code: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ jsonSchemaExamples: [200] }),
  msg: Schema.String.annotate({ jsonSchemaExamples: [''] }),
  snapshotVos: Schema.Array(
    Schema.Struct({
      data: Schema.Struct({
        balances: Schema.Array(
          Schema.Struct({
            asset: Schema.String.annotate({ jsonSchemaExamples: ['BTC'] }),
            free: Schema.String.annotate({ jsonSchemaExamples: ['0.2'] }),
            locked: Schema.String.annotate({ jsonSchemaExamples: ['0.001'] }),
          }),
        ),
        totalAssetOfBtc: Schema.String.annotate({ jsonSchemaExamples: ['0.09905021'] }),
      }),
      type: Schema.String.annotate({ jsonSchemaExamples: ['spot'] }),
      updateTime: Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ jsonSchemaExamples: [1576281599000] }),
    }),
  ),
})

export type SnapshotSpotSchema = Schema.Schema.Type<typeof SnapshotSpotSchema>

export const SnapshotMarginSchema = Schema.Struct({
  code: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ jsonSchemaExamples: [200] }),
  msg: Schema.String.annotate({ jsonSchemaExamples: [''] }),
  snapshotVos: Schema.Array(
    Schema.Struct({
      data: Schema.Struct({
        marginLevel: Schema.String.annotate({ jsonSchemaExamples: ['2748.02909813'] }),
        totalAssetOfBtc: Schema.String.annotate({ jsonSchemaExamples: ['0.00274803'] }),
        totalLiabilityOfBtc: Schema.String.annotate({ jsonSchemaExamples: ['0.00000100'] }),
        totalNetAssetOfBtc: Schema.String.annotate({ jsonSchemaExamples: ['0.00274750'] }),
        userAssets: Schema.Array(
          Schema.Struct({
            asset: Schema.String.annotate({ jsonSchemaExamples: ['XRP'] }),
            borrowed: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
            free: Schema.String.annotate({ jsonSchemaExamples: ['1.00000000'] }),
            interest: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
            locked: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
            netAsset: Schema.String.annotate({ jsonSchemaExamples: ['1.00000000'] }),
          }),
        ),
      }),
      type: Schema.String.annotate({ jsonSchemaExamples: ['margin'] }),
      updateTime: Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ jsonSchemaExamples: [1576281599000] }),
    }),
  ),
})

export type SnapshotMarginSchema = Schema.Schema.Type<typeof SnapshotMarginSchema>

export const SnapshotFuturesSchema = Schema.Struct({
  code: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ jsonSchemaExamples: [200] }),
  msg: Schema.String.annotate({ jsonSchemaExamples: [''] }),
  snapshotVos: Schema.Array(
    Schema.Struct({
      data: Schema.Struct({
        assets: Schema.Array(
          Schema.Struct({
            asset: Schema.String.annotate({ jsonSchemaExamples: ['USDT'] }),
            marginBalance: Schema.String.annotate({ jsonSchemaExamples: ['118.99782335'] }),
            walletBalance: Schema.String.annotate({ jsonSchemaExamples: ['120.23811389'] }),
          }),
        ),
        position: Schema.Array(
          Schema.Struct({
            entryPrice: Schema.String.annotate({ jsonSchemaExamples: ['7130.41000000'] }),
            markPrice: Schema.String.annotate({ jsonSchemaExamples: ['7257.66239673'] }),
            positionAmt: Schema.String.annotate({ jsonSchemaExamples: ['0.01000000'] }),
            symbol: Schema.String.annotate({ jsonSchemaExamples: ['BTCUSDT'] }),
            unRealizedProfit: Schema.String.annotate({ jsonSchemaExamples: ['1.24029054'] }),
          }),
        ),
      }),
      type: Schema.String.annotate({ jsonSchemaExamples: ['futures'] }),
      updateTime: Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ jsonSchemaExamples: [1576281599000] }),
    }),
  ),
})

export type SnapshotFuturesSchema = Schema.Schema.Type<typeof SnapshotFuturesSchema>

export const SubAccountUSDTFuturesDetailsSchema = Schema.Struct({
  futureAccountResp: Schema.Struct({
    email: Schema.String.annotate({ jsonSchemaExamples: ['abc@test.com'] }),
    assets: Schema.Array(
      Schema.Struct({
        asset: Schema.String.annotate({ jsonSchemaExamples: ['USDT'] }),
        initialMargin: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
        maintenanceMargin: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
        marginBalance: Schema.String.annotate({ jsonSchemaExamples: ['0.88308000'] }),
        maxWithdrawAmount: Schema.String.annotate({ jsonSchemaExamples: ['0.88308000'] }),
        openOrderInitialMargin: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
        positionInitialMargin: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
        unrealizedProfit: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
        walletBalance: Schema.String.annotate({ jsonSchemaExamples: ['0.88308000'] }),
      }),
    ),
    canDeposit: Schema.Boolean,
    canTrade: Schema.Boolean,
    canWithdraw: Schema.Boolean,
    feeTier: Schema.Union([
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ jsonSchemaExamples: [2] }),
    maxWithdrawAmount: Schema.String.annotate({ jsonSchemaExamples: ['0.88308000'] }),
    totalInitialMargin: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
    totalMaintenanceMargin: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
    totalMarginBalance: Schema.String.annotate({ jsonSchemaExamples: ['0.88308000'] }),
    totalOpenOrderInitialMargin: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
    totalPositionInitialMargin: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
    totalUnrealizedProfit: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
    totalWalletBalance: Schema.String.annotate({ jsonSchemaExamples: ['0.88308000'] }),
    updateTime: Schema.Union([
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ jsonSchemaExamples: [1576756674610] }),
  }),
})

export type SubAccountUSDTFuturesDetailsSchema = Schema.Schema.Type<
  typeof SubAccountUSDTFuturesDetailsSchema
>

export const SubAccountCOINFuturesDetailsSchema = Schema.Struct({
  email: Schema.String.annotate({ jsonSchemaExamples: ['abc@test.com'] }),
  assets: Schema.Array(
    Schema.Struct({
      asset: Schema.String.annotate({ jsonSchemaExamples: ['BTC'] }),
      initialMargin: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
      maintenanceMargin: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
      marginBalance: Schema.String.annotate({ jsonSchemaExamples: ['0.88308000'] }),
      maxWithdrawAmount: Schema.String.annotate({ jsonSchemaExamples: ['0.88308000'] }),
      openOrderInitialMargin: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
      positionInitialMargin: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
      unrealizedProfit: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
      walletBalance: Schema.String.annotate({ jsonSchemaExamples: ['0.88308000'] }),
    }),
  ),
  canDeposit: Schema.Boolean,
  canTrade: Schema.Boolean,
  canWithdraw: Schema.Boolean,
  feeTier: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ jsonSchemaExamples: [2] }),
  updateTime: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ jsonSchemaExamples: [1598959682001] }),
})

export type SubAccountCOINFuturesDetailsSchema = Schema.Schema.Type<
  typeof SubAccountCOINFuturesDetailsSchema
>

export const SubAccountUSDTFuturesSummarySchema = Schema.Struct({
  futureAccountSummaryResp: Schema.Struct({
    totalInitialMargin: Schema.String.annotate({ jsonSchemaExamples: ['9.83137400'] }),
    totalMaintenanceMargin: Schema.String.annotate({ jsonSchemaExamples: ['0.41568700'] }),
    totalMarginBalance: Schema.String.annotate({ jsonSchemaExamples: ['23.03235621'] }),
    totalOpenOrderInitialMargin: Schema.String.annotate({ jsonSchemaExamples: ['9.00000000'] }),
    totalPositionInitialMargin: Schema.String.annotate({ jsonSchemaExamples: ['0.83137400'] }),
    totalUnrealizedProfit: Schema.String.annotate({ jsonSchemaExamples: ['0.03219710'] }),
    totalWalletBalance: Schema.String.annotate({ jsonSchemaExamples: ['22.15879444'] }),
    asset: Schema.String.annotate({
      description: 'The sum of BUSD and USDT',
      jsonSchemaExamples: ['USD'],
    }),
    subAccountList: Schema.Array(
      Schema.Struct({
        email: Schema.String.annotate({ jsonSchemaExamples: ['123@test.com'] }),
        totalInitialMargin: Schema.String.annotate({ jsonSchemaExamples: ['9.00000000'] }),
        totalMaintenanceMargin: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
        totalMarginBalance: Schema.String.annotate({ jsonSchemaExamples: ['22.12659734'] }),
        totalOpenOrderInitialMargin: Schema.String.annotate({ jsonSchemaExamples: ['9.00000000'] }),
        totalPositionInitialMargin: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
        totalUnrealizedProfit: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
        totalWalletBalance: Schema.String.annotate({ jsonSchemaExamples: ['22.12659734'] }),
        asset: Schema.String.annotate({
          description: 'The sum of BUSD and USDT',
          jsonSchemaExamples: ['USD'],
        }),
      }),
    ),
  }),
})

export type SubAccountUSDTFuturesSummarySchema = Schema.Schema.Type<
  typeof SubAccountUSDTFuturesSummarySchema
>

export const SubAccountCOINFuturesSummarySchema = Schema.Struct({
  deliveryAccountSummaryResp: Schema.Struct({
    totalMarginBalanceOfBTC: Schema.String.annotate({ jsonSchemaExamples: [25.03221121] }),
    totalUnrealizedProfitOfBTC: Schema.String.annotate({ jsonSchemaExamples: [0.1223341] }),
    totalWalletBalanceOfBTC: Schema.String.annotate({ jsonSchemaExamples: [22.15879444] }),
    asset: Schema.String.annotate({ jsonSchemaExamples: ['BTC'] }),
    subAccountList: Schema.Array(
      Schema.Struct({
        email: Schema.String.annotate({ jsonSchemaExamples: ['123@test.com'] }),
        totalMarginBalance: Schema.String.annotate({ jsonSchemaExamples: [22.12659734] }),
        totalUnrealizedProfit: Schema.String.annotate({ jsonSchemaExamples: [0] }),
        totalWalletBalance: Schema.String.annotate({ jsonSchemaExamples: [22.12659734] }),
        asset: Schema.String.annotate({ jsonSchemaExamples: ['BTC'] }),
      }),
    ),
  }),
})

export type SubAccountCOINFuturesSummarySchema = Schema.Schema.Type<
  typeof SubAccountCOINFuturesSummarySchema
>

export const SubAccountUSDTFuturesPositionRiskSchema = Schema.Struct({
  futurePositionRiskVos: Schema.Array(
    Schema.Struct({
      entryPrice: Schema.String.annotate({ jsonSchemaExamples: ['9975.12000'] }),
      leverage: Schema.String.annotate({
        description: 'current initial leverage',
        jsonSchemaExamples: ['50'],
      }),
      maxNotional: Schema.String.annotate({
        description: 'notional value limit of current initial leverage',
        jsonSchemaExamples: ['1000000'],
      }),
      liquidationPrice: Schema.String.annotate({ jsonSchemaExamples: ['7963.54'] }),
      markPrice: Schema.String.annotate({ jsonSchemaExamples: ['9973.50770517'] }),
      positionAmount: Schema.String.annotate({ jsonSchemaExamples: ['0.010'] }),
      symbol: Schema.String.annotate({ jsonSchemaExamples: ['BTCUSDT'] }),
      unrealizedProfit: Schema.String.annotate({ jsonSchemaExamples: ['-0.01612295'] }),
    }),
  ),
})

export type SubAccountUSDTFuturesPositionRiskSchema = Schema.Schema.Type<
  typeof SubAccountUSDTFuturesPositionRiskSchema
>

export const SubAccountCOINFuturesPositionRiskSchema = Schema.Struct({
  deliveryPositionRiskVos: Schema.Array(
    Schema.Struct({
      entryPrice: Schema.String.annotate({ jsonSchemaExamples: ['9975.12000'] }),
      markPrice: Schema.String.annotate({ jsonSchemaExamples: ['9973.50770517'] }),
      leverage: Schema.String.annotate({ jsonSchemaExamples: ['20'] }),
      isolated: Schema.String.annotate({ jsonSchemaExamples: [false] }),
      isolatedWallet: Schema.String.annotate({ jsonSchemaExamples: ['9973.50770517'] }),
      isolatedMargin: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
      isAutoAddMargin: Schema.String.annotate({ jsonSchemaExamples: ['false'] }),
      positionSide: Schema.String.annotate({ jsonSchemaExamples: ['BOTH'] }),
      positionAmount: Schema.String.annotate({ jsonSchemaExamples: ['1.230'] }),
      symbol: Schema.String.annotate({ jsonSchemaExamples: ['BTCUSD_201225'] }),
      unrealizedProfit: Schema.String.annotate({ jsonSchemaExamples: ['-0.01612295'] }),
    }),
  ),
})

export type SubAccountCOINFuturesPositionRiskSchema = Schema.Schema.Type<
  typeof SubAccountCOINFuturesPositionRiskSchema
>

export const ErrorSchema = Schema.Struct({
  code: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Error code' }),
  msg: Schema.String.annotate({
    description: 'Error message',
    jsonSchemaExamples: ['error message'],
  }),
})

export type ErrorSchema = Schema.Schema.Type<typeof ErrorSchema>
