import { type } from 'arktype'

export const AccountSchema = type({
  makerCommission: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  takerCommission: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  buyerCommission: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  sellerCommission: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  commissionRates: type({ maker: 'string', taker: 'string', buyer: 'string', seller: 'string' }),
  canTrade: 'boolean',
  canWithdraw: 'boolean',
  canDeposit: 'boolean',
  brokered: 'boolean',
  requireSelfTradePrevention: 'boolean',
  preventSor: 'boolean',
  updateTime: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  accountType: 'string',
  balances: type(type({ asset: 'string', free: 'string', locked: 'string' })).array(),
  permissions: 'string[]',
  uid: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type AccountSchema = typeof AccountSchema.infer

export const OrderSchema = type({
  symbol: 'string',
  origClientOrderId: 'string',
  orderId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  orderListId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unless OCO, value will be -1'),
  clientOrderId: 'string',
  transactTime: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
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
})

export type OrderSchema = typeof OrderSchema.infer

export const OcoOrderSchema = type({
  orderListId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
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
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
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
      stopPrice: 'string',
      selfTradePreventionMode: 'string',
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
})

export type OcoOrderSchema = typeof OcoOrderSchema.infer

export const MarginOcoOrderSchema = type({
  orderListId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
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
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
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
      stopPrice: 'string',
    }),
  ).array(),
})

export type MarginOcoOrderSchema = typeof MarginOcoOrderSchema.infer

export const OrderDetailsSchema = type({
  symbol: 'string',
  orderId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  orderListId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unless OCO, value will be -1'),
  clientOrderId: 'string',
  price: 'string',
  origQty: 'string',
  executedQty: 'string',
  cummulativeQuoteQty: 'string',
  status: 'string',
  timeInForce: 'string',
  type: 'string',
  side: 'string',
  stopPrice: 'string',
  icebergQty: 'string',
  time: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  updateTime: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  isWorking: 'boolean',
  workingTime: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  origQuoteOrderQty: 'string',
  selfTradePreventionMode: 'string',
  'preventedMatchId?': 'number.integer',
  'preventedQuantity?': 'string',
})

export type OrderDetailsSchema = typeof OrderDetailsSchema.infer

export const OrderResponseAckSchema = type({
  symbol: 'string',
  orderId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  orderListId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  clientOrderId: 'string',
  transactTime: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type OrderResponseAckSchema = typeof OrderResponseAckSchema.infer

export const OrderResponseResultSchema = type({
  symbol: 'string',
  orderId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  orderListId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  clientOrderId: 'string',
  transactTime: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  price: 'string',
  origQty: 'string',
  executedQty: 'string',
  cummulativeQuoteQty: 'string',
  status: 'string',
  timeInForce: 'string',
  type: 'string',
  side: 'string',
  'strategyId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'strategyType?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  workingTime: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  selfTradePreventionMode: 'string',
})

export type OrderResponseResultSchema = typeof OrderResponseResultSchema.infer

export const OrderResponseFullSchema = type({
  symbol: 'string',
  orderId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  orderListId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  clientOrderId: 'string',
  transactTime: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  price: 'string',
  origQty: 'string',
  executedQty: 'string',
  cummulativeQuoteQty: 'string',
  status: 'string',
  timeInForce: 'string',
  type: 'string',
  side: 'string',
  'strategyId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'strategyType?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  workingTime: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  selfTradePreventionMode: 'string',
  fills: type(
    type({ price: 'string', qty: 'string', commission: 'string', commissionAsset: 'string' }),
  ).array(),
})

export type OrderResponseFullSchema = typeof OrderResponseFullSchema.infer

export const MarginOrderSchema = type({
  symbol: 'string',
  orderId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  origClientOrderId: 'string',
  clientOrderId: 'string',
  price: 'string',
  origQty: 'string',
  executedQty: 'string',
  cummulativeQuoteQty: 'string',
  status: 'string',
  timeInForce: 'string',
  type: 'string',
  side: 'string',
})

export type MarginOrderSchema = typeof MarginOrderSchema.infer

export const MarginOrderDetailSchema = type({
  clientOrderId: 'string',
  cummulativeQuoteQty: 'string',
  executedQty: 'string',
  icebergQty: 'string',
  isWorking: 'boolean',
  orderId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  origQty: 'string',
  price: 'string',
  side: 'string',
  status: 'string',
  stopPrice: 'string',
  symbol: 'string',
  isIsolated: 'boolean',
  time: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  timeInForce: 'string',
  type: 'string',
  updateTime: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  selfTradePreventionMode: 'string',
})

export type MarginOrderDetailSchema = typeof MarginOrderDetailSchema.infer

export const CanceledMarginOrderDetailSchema = type({
  symbol: 'string',
  isIsolated: 'boolean',
  origClientOrderId: 'string',
  orderId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  orderListId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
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
})

export type CanceledMarginOrderDetailSchema = typeof CanceledMarginOrderDetailSchema.infer

export const MarginOrderResponseAckSchema = type({
  symbol: 'string',
  orderId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  clientOrderId: 'string',
  isIsolated: 'boolean',
  transactTime: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type MarginOrderResponseAckSchema = typeof MarginOrderResponseAckSchema.infer

export const MarginOrderResponseResultSchema = type({
  symbol: 'string',
  orderId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  clientOrderId: 'string',
  transactTime: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  price: 'string',
  origQty: 'string',
  executedQty: 'string',
  cummulativeQuoteQty: 'string',
  status: 'string',
  timeInForce: 'string',
  type: 'string',
  isIsolated: 'boolean',
  side: 'string',
})

export type MarginOrderResponseResultSchema = typeof MarginOrderResponseResultSchema.infer

export const MarginOrderResponseFullSchema = type({
  symbol: 'string',
  orderId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  clientOrderId: 'string',
  transactTime: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  price: 'string',
  origQty: 'string',
  executedQty: 'string',
  cummulativeQuoteQty: 'string',
  status: 'string',
  timeInForce: 'string',
  type: 'string',
  side: 'string',
  marginBuyBorrowAmount: type('number').describe('will not return if no margin trade happens'),
  marginBuyBorrowAsset: type('string').describe('will not return if no margin trade happens'),
  isIsolated: 'boolean',
  fills: type(
    type({ price: 'string', qty: 'string', commission: 'string', commissionAsset: 'string' }),
  ).array(),
})

export type MarginOrderResponseFullSchema = typeof MarginOrderResponseFullSchema.infer

export const MarginTradeSchema = type({
  commission: 'string',
  commissionAsset: 'string',
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  isBestMatch: 'boolean',
  isBuyer: 'boolean',
  isMaker: 'boolean',
  orderId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  price: 'string',
  qty: 'string',
  symbol: 'string',
  isIsolated: 'boolean',
  time: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type MarginTradeSchema = typeof MarginTradeSchema.infer

export const MarginTransferDetailsSchema = type({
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
      'type?': 'string',
      transFrom: 'string',
      transTo: 'string',
    }),
  ).array(),
  total: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type MarginTransferDetailsSchema = typeof MarginTransferDetailsSchema.infer

export const IsolatedMarginAccountInfoSchema = type({
  assets: type(
    type({
      baseAsset: type({
        asset: 'string',
        borrowEnabled: 'boolean',
        borrowed: 'string',
        free: 'string',
        interest: 'string',
        locked: 'string',
        netAsset: 'string',
        netAssetOfBtc: 'string',
        repayEnabled: 'boolean',
        totalAsset: 'string',
      }),
      quoteAsset: type({
        asset: 'string',
        borrowEnabled: 'boolean',
        borrowed: 'string',
        free: 'string',
        interest: 'string',
        locked: 'string',
        netAsset: 'string',
        netAssetOfBtc: 'string',
        repayEnabled: 'boolean',
        totalAsset: 'string',
      }),
      symbol: 'string',
      isolatedCreated: 'boolean',
      enabled: type('boolean').describe('true-enabled, false-disabled'),
      marginLevel: 'string',
      marginLevelStatus: type('string').describe(
        '"EXCESSIVE", "NORMAL", "MARGIN_CALL", "PRE_LIQUIDATION", "FORCE_LIQUIDATION"',
      ),
      marginRatio: 'string',
      indexPrice: 'string',
      liquidatePrice: 'string',
      liquidateRate: 'string',
      tradeEnabled: 'boolean',
    }),
  ).array(),
  totalAssetOfBtc: 'string',
  totalLiabilityOfBtc: 'string',
  totalNetAssetOfBtc: 'string',
})

export type IsolatedMarginAccountInfoSchema = typeof IsolatedMarginAccountInfoSchema.infer

export const BookTickerSchema = type({
  symbol: 'string',
  bidPrice: 'string',
  bidQty: 'string',
  askPrice: 'string',
  askQty: 'string',
})

export type BookTickerSchema = typeof BookTickerSchema.infer

export const BookTickerListSchema = type(BookTickerSchema).array()

export type BookTickerListSchema = typeof BookTickerListSchema.infer

export const PriceTickerSchema = type({ symbol: 'string', price: 'string' })

export type PriceTickerSchema = typeof PriceTickerSchema.infer

export const PriceTickerListSchema = type(PriceTickerSchema).array()

export type PriceTickerListSchema = typeof PriceTickerListSchema.infer

export const RepaymentInfoSchema = type({
  loanCoin: 'string',
  remainingPrincipal: 'string',
  remainingInterest: 'string',
  collateralCoin: 'string',
  remainingCollateral: 'string',
  currentLTV: 'string',
  repayStatus: 'string',
})

export type RepaymentInfoSchema = typeof RepaymentInfoSchema.infer

export const RepaymentInfo2Schema = type({
  loanCoin: 'string',
  collateralCoin: 'string',
  repayStatus: 'string',
})

export type RepaymentInfo2Schema = typeof RepaymentInfo2Schema.infer

export const TickerSchema = type({
  symbol: 'string',
  priceChange: 'string',
  priceChangePercent: 'string',
  prevClosePrice: 'string',
  lastPrice: 'string',
  bidPrice: 'string',
  bidQty: 'string',
  askPrice: 'string',
  askQty: 'string',
  openPrice: 'string',
  highPrice: 'string',
  lowPrice: 'string',
  volume: 'string',
  quoteVolume: 'string',
  openTime: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  closeTime: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  firstId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  lastId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  count: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type TickerSchema = typeof TickerSchema.infer

export const TickerListSchema = type(TickerSchema).array()

export type TickerListSchema = typeof TickerListSchema.infer

export const DayTickerSchema = type({
  symbol: 'string',
  priceChange: type('string').describe('Absolute price change'),
  priceChangePercent: type('string').describe('Relative price change in percent'),
  weightedAvgPrice: type('string').describe('quoteVolume / volume'),
  openPrice: 'string',
  highPrice: 'string',
  lowPrice: 'string',
  lastPrice: 'string',
  volume: type('string').describe('Volume in base asset'),
  quoteVolume: type('string').describe('Volume in quote asset'),
  openTime: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  closeTime: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  firstId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Trade ID of the first trade in the interval'),
  lastId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Trade ID of the last trade in the interval'),
  count: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of trades in the interval'),
})

export type DayTickerSchema = typeof DayTickerSchema.infer

export const DayTickerListSchema = type(DayTickerSchema).array()

export type DayTickerListSchema = typeof DayTickerListSchema.infer

export const MyTradeSchema = type({
  symbol: 'string',
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Trade id'),
  orderId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  orderListId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  price: type('string').describe('Price'),
  qty: type('string').describe('Amount of base asset'),
  quoteQty: type('string').describe('Amount of quote asset'),
  commission: 'string',
  commissionAsset: 'string',
  time: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Trade timestamp'),
  isBuyer: 'boolean',
  isMaker: 'boolean',
  isBestMatch: 'boolean',
})

export type MyTradeSchema = typeof MyTradeSchema.infer

export const TransactionSchema = type({
  tranId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('transaction id'),
})

export type TransactionSchema = typeof TransactionSchema.infer

export const TradeSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('trade id'),
  price: type('string').describe('price'),
  qty: type('string').describe('amount of base asset'),
  quoteQty: type('string').describe('amount of quote asset'),
  time: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Trade executed timestamp, as same as `T` in the stream'),
  isBuyerMaker: 'boolean',
  isBestMatch: 'boolean',
})

export type TradeSchema = typeof TradeSchema.infer

export const AggTradeSchema = type({
  a: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Aggregate tradeId'),
  p: type('string').describe('Price'),
  q: type('string').describe('Quantity'),
  f: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('First tradeId'),
  l: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Last tradeId'),
  T: type('boolean').describe('Timestamp'),
  m: type('boolean').describe('Was the buyer the maker?'),
  M: type('boolean').describe('Was the trade the best price match?'),
})

export type AggTradeSchema = typeof AggTradeSchema.infer

export const BnbBurnStatusSchema = type({ spotBNBBurn: 'boolean', interestBNBBurn: 'boolean' })

export type BnbBurnStatusSchema = typeof BnbBurnStatusSchema.infer

export const SnapshotSpotSchema = type({
  code: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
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
})

export type SnapshotSpotSchema = typeof SnapshotSpotSchema.infer

export const SnapshotMarginSchema = type({
  code: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  msg: 'string',
  snapshotVos: type(
    type({
      data: type({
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
})

export type SnapshotMarginSchema = typeof SnapshotMarginSchema.infer

export const SnapshotFuturesSchema = type({
  code: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  msg: 'string',
  snapshotVos: type(
    type({
      data: type({
        assets: type(
          type({ asset: 'string', marginBalance: 'string', walletBalance: 'string' }),
        ).array(),
        position: type(
          type({
            entryPrice: 'string',
            markPrice: 'string',
            positionAmt: 'string',
            symbol: 'string',
            unRealizedProfit: 'string',
          }),
        ).array(),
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
})

export type SnapshotFuturesSchema = typeof SnapshotFuturesSchema.infer

export const SubAccountUSDTFuturesDetailsSchema = type({
  futureAccountResp: type({
    email: 'string',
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
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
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
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  }),
})

export type SubAccountUSDTFuturesDetailsSchema = typeof SubAccountUSDTFuturesDetailsSchema.infer

export const SubAccountCOINFuturesDetailsSchema = type({
  email: 'string',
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
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  updateTime: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type SubAccountCOINFuturesDetailsSchema = typeof SubAccountCOINFuturesDetailsSchema.infer

export const SubAccountUSDTFuturesSummarySchema = type({
  futureAccountSummaryResp: type({
    totalInitialMargin: 'string',
    totalMaintenanceMargin: 'string',
    totalMarginBalance: 'string',
    totalOpenOrderInitialMargin: 'string',
    totalPositionInitialMargin: 'string',
    totalUnrealizedProfit: 'string',
    totalWalletBalance: 'string',
    asset: type('string').describe('The sum of BUSD and USDT'),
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
        asset: type('string').describe('The sum of BUSD and USDT'),
      }),
    ).array(),
  }),
})

export type SubAccountUSDTFuturesSummarySchema = typeof SubAccountUSDTFuturesSummarySchema.infer

export const SubAccountCOINFuturesSummarySchema = type({
  deliveryAccountSummaryResp: type({
    totalMarginBalanceOfBTC: 'string',
    totalUnrealizedProfitOfBTC: 'string',
    totalWalletBalanceOfBTC: 'string',
    asset: 'string',
    subAccountList: type(
      type({
        email: 'string',
        totalMarginBalance: 'string',
        totalUnrealizedProfit: 'string',
        totalWalletBalance: 'string',
        asset: 'string',
      }),
    ).array(),
  }),
})

export type SubAccountCOINFuturesSummarySchema = typeof SubAccountCOINFuturesSummarySchema.infer

export const SubAccountUSDTFuturesPositionRiskSchema = type({
  futurePositionRiskVos: type(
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
})

export type SubAccountUSDTFuturesPositionRiskSchema =
  typeof SubAccountUSDTFuturesPositionRiskSchema.infer

export const SubAccountCOINFuturesPositionRiskSchema = type({
  deliveryPositionRiskVos: type(
    type({
      entryPrice: 'string',
      markPrice: 'string',
      leverage: 'string',
      isolated: 'string',
      isolatedWallet: 'string',
      isolatedMargin: 'string',
      isAutoAddMargin: 'string',
      positionSide: 'string',
      positionAmount: 'string',
      symbol: 'string',
      unrealizedProfit: 'string',
    }),
  ).array(),
})

export type SubAccountCOINFuturesPositionRiskSchema =
  typeof SubAccountCOINFuturesPositionRiskSchema.infer

export const ErrorSchema = type({
  code: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Error code'),
  msg: type('string').describe('Error message'),
})

export type ErrorSchema = typeof ErrorSchema.infer
