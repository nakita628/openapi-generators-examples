import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  BnbBurnStatusSchema,
  CanceledMarginOrderDetailSchema,
  IsolatedMarginAccountInfoSchema,
  MarginOcoOrderSchema,
  MarginOrderDetailSchema,
  MarginOrderResponseAckSchema,
  MarginOrderResponseFullSchema,
  MarginOrderResponseResultSchema,
  MarginOrderSchema,
  MarginTradeSchema,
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
} from '../components'

export const getSapiV1MarginBorrowRepay = os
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
    v.object({
      asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
      isolatedSymbol: v.optional(v.string()),
      txId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      startTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      endTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      current: v.optional(
        v.pipe(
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
          v.metadata({ examples: [1] }),
        ),
      ),
      size: v.optional(
        v.pipe(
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
          v.metadata({ examples: [100] }),
        ),
      ),
      type: v.string(),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.pipe(
      v.object({
        rows: v.array(
          v.object({
            isolatedSymbol: v.optional(
              v.pipe(
                v.string(),
                v.description('Isolated symbol, will not be returned for crossed margin'),
              ),
            ),
            amount: v.optional(v.pipe(v.string(), v.description('Total amount borrowed/repaid'))),
            asset: v.string(),
            interest: v.optional(v.pipe(v.string(), v.description('Interest repaid'))),
            principal: v.pipe(v.string(), v.description('Principal repaid')),
            status: v.pipe(
              v.string(),
              v.description(
                'one of PENDING (pending execution), CONFIRMED (successfully execution), FAILED (execution failed, nothing happened to your account)',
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
            txId: v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          }),
        ),
        total: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
      v.metadata({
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSapiV1MarginBorrowRepay = os
  .route({
    method: 'POST',
    path: '/sapi/v1/margin/borrow-repay',
    tags: ['Margin'],
    summary: 'Margin account borrow/repay(MARGIN)',
    description: 'Margin account borrow/repay(MARGIN)\n\nWeight(UID): 3000',
    successDescription: 'Margin account borrow/repay',
  })
  .input(
    v.object({
      asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
      isIsolated: v.string(),
      symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
      amount: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: ['1.01'] }),
      ),
      type: v.string(),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      tranId: v.pipe(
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
        v.metadata({ examples: [100000001] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1MarginTransfer = os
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
    v.object({
      asset: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
      type: v.optional(v.picklist(['ROLL_IN', 'ROLL_OUT'])),
      startTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      endTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      current: v.optional(
        v.pipe(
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
          v.metadata({ examples: [1] }),
        ),
      ),
      size: v.optional(
        v.pipe(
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
          v.metadata({ examples: [100] }),
        ),
      ),
      isolatedSymbol: v.optional(v.string()),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.pipe(
      v.object({
        rows: v.array(
          v.object({
            amount: v.string(),
            asset: v.string(),
            status: v.string(),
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
            txId: v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            type: v.string(),
          }),
        ),
        total: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [3] }),
        ),
      }),
      v.metadata({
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1MarginAllAssets = os
  .route({
    method: 'GET',
    path: '/sapi/v1/margin/allAssets',
    tags: ['Margin'],
    summary: 'Get All Margin Assets (MARKET_DATA)',
    description: 'Weight(IP): 1',
    successDescription: 'Assets details',
  })
  .input(v.object({ asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })) }))
  .output(
    v.array(
      v.object({
        assetFullName: v.pipe(v.string(), v.metadata({ examples: ['Binance coin'] })),
        assetName: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
        isBorrowable: v.boolean(),
        isMortgageable: v.boolean(),
        userMinBorrow: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
        userMinRepay: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1MarginAllPairs = os
  .route({
    method: 'GET',
    path: '/sapi/v1/margin/allPairs',
    tags: ['Margin'],
    summary: 'Get All Cross Margin Pairs (MARKET_DATA)',
    description: 'Weight(IP): 1',
    successDescription: 'Margin pairs',
  })
  .input(v.object({ symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })) }))
  .output(
    v.array(
      v.object({
        base: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
        id: v.pipe(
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
          v.metadata({ examples: [351637150141315840] }),
        ),
        isBuyAllowed: v.boolean(),
        isMarginTrade: v.boolean(),
        isSellAllowed: v.boolean(),
        quote: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
        symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBBTC'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1MarginPriceIndex = os
  .route({
    method: 'GET',
    path: '/sapi/v1/margin/priceIndex',
    tags: ['Margin'],
    summary: 'Query Margin PriceIndex (MARKET_DATA)',
    description: 'Weight(IP): 10',
    successDescription: 'Price index',
  })
  .input(v.object({ symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })) }))
  .output(
    v.object({
      calcTime: v.pipe(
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
        v.metadata({ examples: [1562046418000] }),
      ),
      price: v.pipe(v.string(), v.metadata({ examples: ['0.00333930'] })),
      symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBBTC'] })),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1MarginOrder = os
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
    v.object({
      symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
      isIsolated: v.optional(v.picklist(['TRUE', 'FALSE'])),
      orderId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      origClientOrderId: v.optional(v.string()),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(MarginOrderDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSapiV1MarginOrder = os
  .route({
    method: 'POST',
    path: '/sapi/v1/margin/order',
    tags: ['Margin'],
    summary: 'Margin Account New Order (TRADE)',
    description: 'Post a new order for margin account.\n\nWeight(UID): 6',
    successDescription: 'Margin order info',
  })
  .input(
    v.object({
      symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
      isIsolated: v.optional(v.picklist(['TRUE', 'FALSE'])),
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
      quantity: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
      quoteOrderQty: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      price: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [219] }),
        ),
      ),
      stopPrice: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [221.01] }),
        ),
      ),
      newClientOrderId: v.optional(v.string()),
      icebergQty: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      newOrderRespType: v.optional(v.picklist(['ACK', 'RESULT', 'FULL'])),
      sideEffectType: v.optional(v.picklist(['NO_SIDE_EFFECT', 'MARGIN_BUY', 'AUTO_REPAY'])),
      timeInForce: v.optional(
        v.pipe(v.picklist(['GTC', 'IOC', 'FOK']), v.metadata({ examples: ['GTC'] })),
      ),
      autoRepayAtCancel: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [true] }),
      ),
      selfTradePreventionMode: v.optional(
        v.pipe(
          v.picklist(['EXPIRE_TAKER', 'EXPIRE_MAKER', 'EXPIRE_BOTH', 'NONE']),
          v.metadata({ examples: ['EXPIRE_TAKER'] }),
        ),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.union([
      MarginOrderResponseAckSchema,
      MarginOrderResponseResultSchema,
      MarginOrderResponseFullSchema,
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSapiV1MarginOrder = os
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
    v.object({
      symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
      isIsolated: v.optional(v.picklist(['TRUE', 'FALSE'])),
      orderId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      origClientOrderId: v.optional(v.string()),
      newClientOrderId: v.optional(v.string()),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(MarginOrderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1MarginInterestHistory = os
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
    v.object({
      asset: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
      isolatedSymbol: v.optional(v.string()),
      startTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      endTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      current: v.optional(
        v.pipe(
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
          v.metadata({ examples: [1] }),
        ),
      ),
      size: v.optional(
        v.pipe(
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
          v.metadata({ examples: [100] }),
        ),
      ),
      archived: v.optional(v.string()),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      rows: v.array(
        v.object({
          isolatedSymbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
          asset: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
          interest: v.pipe(v.string(), v.metadata({ examples: ['0.01866667'] })),
          interestAccuredTime: v.pipe(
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
            v.metadata({ examples: [1566813600] }),
          ),
          interestRate: v.pipe(v.string(), v.metadata({ examples: ['0.01600000'] })),
          principal: v.pipe(v.string(), v.metadata({ examples: ['36.22000000'] })),
          type: v.pipe(v.string(), v.metadata({ examples: ['ON_BORROW'] })),
        }),
      ),
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ examples: [1] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1MarginForceLiquidationRec = os
  .route({
    method: 'GET',
    path: '/sapi/v1/margin/forceLiquidationRec',
    tags: ['Margin'],
    summary: 'Get Force Liquidation Record (USER_DATA)',
    description: '- Response in descending order\n\nWeight(IP): 1',
    successDescription: 'Force Liquidation History, response in descending order',
  })
  .input(
    v.object({
      startTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      endTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      isolatedSymbol: v.optional(v.string()),
      current: v.optional(
        v.pipe(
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
          v.metadata({ examples: [1] }),
        ),
      ),
      size: v.optional(
        v.pipe(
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
          v.metadata({ examples: [100] }),
        ),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.pipe(
      v.object({
        rows: v.array(
          v.object({
            avgPrice: v.string(),
            executedQty: v.string(),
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
            price: v.string(),
            qty: v.string(),
            side: v.string(),
            symbol: v.string(),
            timeInForce: v.string(),
            isIsolated: v.boolean(),
            updatedTime: v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          }),
        ),
        total: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [1] }),
        ),
      }),
      v.metadata({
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1MarginAccount = os
  .route({
    method: 'GET',
    path: '/sapi/v1/margin/account',
    tags: ['Margin'],
    summary: 'Query Cross Margin Account Details (USER_DATA)',
    description: 'Weight(IP): 10',
    successDescription: 'Margin account details',
  })
  .input(
    v.object({
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      created: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      borrowEnabled: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      marginLevel: v.pipe(v.string(), v.metadata({ examples: ['11.64405625'] })),
      collateralMarginLevel: v.pipe(v.string(), v.metadata({ examples: ['3.2'] })),
      totalAssetOfBtc: v.pipe(v.string(), v.metadata({ examples: ['6.82728457'] })),
      totalLiabilityOfBtc: v.pipe(v.string(), v.metadata({ examples: ['0.58633215'] })),
      totalNetAssetOfBtc: v.pipe(v.string(), v.metadata({ examples: ['6.24095242'] })),
      TotalCollateralValueInUSDT: v.pipe(v.string(), v.metadata({ examples: ['5.82728457'] })),
      tradeEnabled: v.boolean(),
      transferInEnabled: v.boolean(),
      transferOutEnabled: v.boolean(),
      accountType: v.pipe(v.string(), v.metadata({ examples: ['MARGIN_1'] })),
      userAssets: v.array(
        v.object({
          asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
          borrowed: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
          free: v.pipe(v.string(), v.metadata({ examples: ['0.00499500'] })),
          interest: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
          locked: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
          netAsset: v.pipe(v.string(), v.metadata({ examples: ['0.00499500'] })),
        }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1MarginOpenOrders = os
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
    v.object({
      symbol: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] }))),
      isIsolated: v.optional(v.picklist(['TRUE', 'FALSE'])),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(v.array(MarginOrderDetailSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSapiV1MarginOpenOrders = os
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
    v.object({
      symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
      isIsolated: v.optional(v.picklist(['TRUE', 'FALSE'])),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(v.array(v.union([CanceledMarginOrderDetailSchema, MarginOcoOrderSchema])))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1MarginAllOrders = os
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
    v.object({
      symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
      isIsolated: v.optional(v.picklist(['TRUE', 'FALSE'])),
      orderId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      startTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      endTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      limit: v.optional(
        v.pipe(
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
          v.metadata({ examples: [5] }),
        ),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(v.array(MarginOrderDetailSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSapiV1MarginOrderOco = os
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
    v.object({
      symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
      isIsolated: v.optional(v.picklist(['TRUE', 'FALSE'])),
      listClientOrderId: v.optional(v.string()),
      side: v.pipe(v.picklist(['SELL', 'BUY']), v.metadata({ examples: ['SELL'] })),
      quantity: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
      limitClientOrderId: v.optional(v.string()),
      price: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [218] }),
      ),
      limitIcebergQty: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      stopClientOrderId: v.optional(v.string()),
      stopPrice: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [220] }),
      ),
      stopLimitPrice: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      stopIcebergQty: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      stopLimitTimeInForce: v.optional(v.picklist(['GTC', 'FOK', 'IOC'])),
      newOrderRespType: v.optional(v.picklist(['ACK', 'RESULT', 'FULL'])),
      sideEffectType: v.optional(v.picklist(['NO_SIDE_EFFECT', 'MARGIN_BUY', 'AUTO_REPAY'])),
      selfTradePreventionMode: v.optional(
        v.pipe(
          v.picklist(['EXPIRE_TAKER', 'EXPIRE_MAKER', 'EXPIRE_BOTH', 'NONE']),
          v.metadata({ examples: ['EXPIRE_TAKER'] }),
        ),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
      contingencyType: v.pipe(v.string(), v.metadata({ examples: ['OCO'] })),
      listStatusType: v.pipe(v.string(), v.metadata({ examples: ['EXEC_STARTED'] })),
      listOrderStatus: v.pipe(v.string(), v.metadata({ examples: ['EXECUTING'] })),
      listClientOrderId: v.pipe(v.string(), v.metadata({ examples: ['JYVpp3F0f5CAG15DhtrqLp'] })),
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
        v.metadata({ examples: [1563417480525] }),
      ),
      symbol: v.pipe(v.string(), v.metadata({ examples: ['LTCBTC'] })),
      marginBuyBorrowAmount: v.pipe(
        v.string(),
        v.description('will not return if no margin trade happens'),
        v.metadata({ examples: ['5'] }),
      ),
      marginBuyBorrowAsset: v.pipe(
        v.string(),
        v.description('will not return if no margin trade happens'),
        v.metadata({ examples: ['BTC'] }),
      ),
      isIsolated: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
      orders: v.pipe(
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
            clientOrderId: v.string(),
          }),
        ),
        v.metadata({
          examples: [
            [
              { symbol: 'LTCBTC', orderId: 2, clientOrderId: 'Kk7sqHb9J6mJWTMDVW7Vos' },
              { symbol: 'LTCBTC', orderId: 3, clientOrderId: 'xTXKaGYd4bluPVp78IVRvl' },
            ],
          ],
        }),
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
          }),
        ),
        v.metadata({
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
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1MarginOrderList = os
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
    v.object({
      isIsolated: v.optional(v.picklist(['TRUE', 'FALSE'])),
      symbol: v.optional(v.string()),
      orderListId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      origClientOrderId: v.optional(v.string()),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
      isIsolated: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSapiV1MarginOrderList = os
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
    v.object({
      symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
      isIsolated: v.optional(v.picklist(['TRUE', 'FALSE'])),
      orderListId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(MarginOcoOrderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1MarginAllOrderList = os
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
    v.object({
      isIsolated: v.optional(v.picklist(['TRUE', 'FALSE'])),
      symbol: v.optional(v.string()),
      fromId: v.optional(v.string()),
      startTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      endTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      limit: v.optional(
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
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
        listClientOrderId: v.pipe(v.string(), v.metadata({ examples: ['amEEAXryFzFwYF1FeRpUoZ'] })),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1MarginOpenOrderList = os
  .route({
    method: 'GET',
    path: '/sapi/v1/margin/openOrderList',
    tags: ['Margin'],
    summary: "Query Margin Account's Open OCO (USER_DATA)",
    description: 'Weight(IP): 10',
    successDescription: 'List of Open Margin OCO orders',
  })
  .input(
    v.object({
      isIsolated: v.optional(v.picklist(['TRUE', 'FALSE'])),
      symbol: v.optional(v.string()),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
        listClientOrderId: v.pipe(v.string(), v.metadata({ examples: ['wuB13fmulKj3YjdqWEcsnp'] })),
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
        isIsolated: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1MarginMyTrades = os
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
    v.object({
      symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
      isIsolated: v.optional(v.picklist(['TRUE', 'FALSE'])),
      startTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      endTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      fromId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      limit: v.optional(
        v.pipe(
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
          v.metadata({ examples: [5] }),
        ),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(v.array(MarginTradeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1MarginMaxBorrowable = os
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
    v.object({
      asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
      isolatedSymbol: v.optional(v.string()),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      amount: v.pipe(
        v.string(),
        v.description(
          "account's currently max borrowable amount with sufficient system availability",
        ),
        v.metadata({ examples: ['1.69248805'] }),
      ),
      borrowLimit: v.pipe(
        v.string(),
        v.description('max borrowable amount limited by the account level'),
        v.metadata({ examples: ['60'] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1MarginMaxTransferable = os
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
    v.object({
      asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
      isolatedSymbol: v.optional(v.string()),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.pipe(
      v.object({
        amount: v.pipe(
          v.string(),
          v.description(
            "Account's currently max borrowable amount with sufficient system availability",
          ),
        ),
        borrowLimit: v.pipe(
          v.string(),
          v.description('Max borrowable amount limited by the account level'),
        ),
      }),
      v.metadata({ examples: [{ amount: '1.69248805', borrowLimit: '60' }] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1MarginTradeCoeff = os
  .route({
    method: 'GET',
    path: '/sapi/v1/margin/tradeCoeff',
    tags: ['Margin'],
    summary: 'Get Summary of Margin account (USER_DATA)',
    description: 'Get personal margin level information\n\nWeight(IP): 10',
    successDescription: 'Summary of Margin Account',
  })
  .input(
    v.object({
      email: v.pipe(v.string(), v.metadata({ examples: ['me@email.com'] })),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.pipe(
      v.looseObject({
        normalBar: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Account's currently max borrowable amount with sufficient system availability",
            ),
            v.metadata({ examples: ['1.5'] }),
          ),
        ),
        marginCallBar: v.optional(
          v.pipe(
            v.string(),
            v.description('Max borrowable amount limited by the account level'),
            v.metadata({ examples: ['1.3'] }),
          ),
        ),
        forceLiquidationBar: v.optional(
          v.pipe(
            v.string(),
            v.description('Liquidation Margin Ratio'),
            v.metadata({ examples: ['1.1'] }),
          ),
        ),
      }),
      v.check((input) => ['amount', 'borrowLimit'].every((key) => key in input)),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1MarginIsolatedAccount = os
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
    v.object({
      symbols: v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['BTCUSDT,BNBUSDT,ADAUSDT'] })),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(IsolatedMarginAccountInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSapiV1MarginIsolatedAccount = os
  .route({
    method: 'POST',
    path: '/sapi/v1/margin/isolated/account',
    tags: ['Margin'],
    summary: 'Enable Isolated Margin Account (TRADE)',
    description: 'Enable isolated margin account for a specific symbol.\n\nWeight(UID): 300',
    successDescription: 'Isolated Margin Account status',
  })
  .input(
    v.object({
      symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      success: v.boolean(),
      symbol: v.pipe(v.string(), v.metadata({ examples: ['BTCUSDT'] })),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSapiV1MarginIsolatedAccount = os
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
    v.object({
      symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      success: v.boolean(),
      symbol: v.pipe(v.string(), v.metadata({ examples: ['BTCUSDT'] })),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1MarginIsolatedAccountLimit = os
  .route({
    method: 'GET',
    path: '/sapi/v1/margin/isolated/accountLimit',
    tags: ['Margin'],
    summary: 'Query Enabled Isolated Margin Account Limit (USER_DATA)',
    description: 'Query enabled isolated margin account limit.\n\nWeight(IP): 1',
    successDescription: 'Number of enabled Isolated Margin Account and its limit',
  })
  .input(
    v.object({
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      enabledAccount: v.pipe(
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
      maxAccount: v.pipe(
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
        v.metadata({ examples: [20] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1MarginIsolatedAllPairs = os
  .route({
    method: 'GET',
    path: '/sapi/v1/margin/isolated/allPairs',
    tags: ['Margin'],
    summary: 'Get All Isolated Margin Symbol(USER_DATA)',
    description: 'Weight(IP): 10',
    successDescription: 'All Isolated Margin Symbols',
  })
  .input(
    v.object({
      symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
        base: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
        quote: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
        isMarginTrade: v.boolean(),
        isBuyAllowed: v.boolean(),
        isSellAllowed: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1BnbBurn = os
  .route({
    method: 'GET',
    path: '/sapi/v1/bnbBurn',
    tags: ['Margin'],
    summary: 'Get BNB Burn Status(USER_DATA)',
    description: 'Weight(IP): 1',
    successDescription: 'Status on BNB to pay for trading fees',
  })
  .input(
    v.object({
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(BnbBurnStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSapiV1BnbBurn = os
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
    v.object({
      spotBNBBurn: v.optional(
        v.pipe(v.picklist(['true', 'false']), v.metadata({ examples: ['true'] })),
      ),
      interestBNBBurn: v.optional(
        v.pipe(v.picklist(['true', 'false']), v.metadata({ examples: ['false'] })),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(BnbBurnStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1MarginInterestRateHistory = os
  .route({
    method: 'GET',
    path: '/sapi/v1/margin/interestRateHistory',
    tags: ['Margin'],
    summary: 'Margin Interest Rate History (USER_DATA)',
    description: 'The max interval between startTime and endTime is 30 days.\n\nWeight(IP): 1',
    successDescription: 'Margin Interest Rate History',
  })
  .input(
    v.object({
      asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
      vipLevel: v.optional(
        v.pipe(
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
          v.metadata({ examples: [1] }),
        ),
      ),
      startTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      endTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
        asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
        dailyInterestRate: v.pipe(v.string(), v.metadata({ examples: ['0.00025000'] })),
        timestamp: v.pipe(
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
          v.metadata({ examples: [1611544731000] }),
        ),
        vipLevel: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1MarginCrossMarginData = os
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
    v.object({
      vipLevel: v.optional(
        v.pipe(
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
          v.metadata({ examples: [1] }),
        ),
      ),
      coin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
        vipLevel: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [0] }),
        ),
        coin: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
        transferIn: v.boolean(),
        borrowable: v.boolean(),
        dailyInterest: v.pipe(v.string(), v.metadata({ examples: ['0.00026125'] })),
        yearlyInterest: v.pipe(v.string(), v.metadata({ examples: ['0.0953'] })),
        borrowLimit: v.pipe(v.string(), v.metadata({ examples: ['180'] })),
        marginablePairs: v.pipe(
          v.array(v.string()),
          v.metadata({ examples: [['BNBBTC', 'TRXBTC', 'ETHBTC', 'BTCUSDT']] }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1MarginIsolatedMarginData = os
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
    v.object({
      vipLevel: v.optional(
        v.pipe(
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
          v.metadata({ examples: [1] }),
        ),
      ),
      symbol: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] }))),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.array(
      v.partial(
        v.object({
          vipLevel: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [0] }),
          ),
          symbol: v.pipe(v.string(), v.metadata({ examples: ['BTCUSDT'] })),
          leverage: v.pipe(v.string(), v.metadata({ examples: ['10'] })),
          data: v.pipe(
            v.array(
              v.partial(
                v.object({ coin: v.string(), dailyInterest: v.string(), borrowLimit: v.string() }),
              ),
            ),
            v.metadata({
              examples: [
                [
                  { coin: 'BTC', dailyInterest: '0.00026125', borrowLimit: '270' },
                  { coin: 'USDT', dailyInterest: '0.000475', borrowLimit: '2100000' },
                ],
              ],
            }),
          ),
        }),
      ),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1MarginIsolatedMarginTier = os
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
    v.object({
      symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
      tier: v.optional(v.pipe(v.string(), v.metadata({ examples: [1] }))),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.array(
      v.partial(
        v.object({
          symbol: v.pipe(v.string(), v.metadata({ examples: ['BTCUSDT'] })),
          tier: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [1] }),
          ),
          effectiveMultiple: v.pipe(v.string(), v.metadata({ examples: ['10'] })),
          initialRiskRatio: v.pipe(v.string(), v.metadata({ examples: ['1.111'] })),
          liquidationRiskRatio: v.pipe(v.string(), v.metadata({ examples: ['1.05'] })),
          baseAssetMaxBorrowable: v.pipe(v.string(), v.metadata({ examples: ['9'] })),
          quoteAssetMaxBorrowable: v.pipe(v.string(), v.metadata({ examples: ['70000'] })),
        }),
      ),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1MarginRateLimitOrder = os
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
    v.object({
      isIsolated: v.optional(v.string()),
      symbol: v.optional(v.string()),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
        rateLimitType: v.pipe(v.string(), v.metadata({ examples: ['ORDERS'] })),
        interval: v.pipe(v.string(), v.metadata({ examples: ['SECOND'] })),
        intervalNum: v.pipe(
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
        limit: v.pipe(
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
          v.metadata({ examples: [10000] }),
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
          v.metadata({ examples: [0] }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1MarginCrossMarginCollateralRatio = os
  .route({
    method: 'GET',
    path: '/sapi/v1/margin/crossMarginCollateralRatio',
    tags: ['Margin'],
    summary: 'Cross margin collateral ratio (MARKET_DATA)',
    description: '\nWeight(IP): 100',
    successDescription: 'Margin collateral ratio',
  })
  .output(
    v.array(
      v.object({
        collaterals: v.array(
          v.object({
            minUsdValue: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
            maxUsdValue: v.pipe(v.string(), v.metadata({ examples: ['13000000'] })),
            discountRate: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
          }),
        ),
        assetNames: v.array(v.pipe(v.string(), v.metadata({ examples: ['BNX'] }))),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1MarginExchangeSmallLiability = os
  .route({
    method: 'GET',
    path: '/sapi/v1/margin/exchange-small-liability',
    tags: ['Margin'],
    summary: 'Get Small Liability Exchange Coin List (USER_DATA)',
    description: 'Query the coins which can be small liability exchange\n\nWeight(UID): 100',
    successDescription: 'coin list',
  })
  .input(
    v.object({
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
        asset: v.pipe(v.string(), v.metadata({ examples: ['ETH'] })),
        interest: v.pipe(v.string(), v.metadata({ examples: ['0.00083334'] })),
        principal: v.pipe(v.string(), v.metadata({ examples: ['0.001'] })),
        liabilityAsset: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
        liabilityQty: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.metadata({ examples: [0.3552] }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1MarginExchangeSmallLiabilityHistory = os
  .route({
    method: 'GET',
    path: '/sapi/v1/margin/exchange-small-liability-history',
    tags: ['Margin'],
    summary: 'Get Small Liability Exchange History (USER_DATA)',
    description: 'Get Small liability Exchange History\n\nWeight(UID): 100',
    successDescription: 'coin list',
  })
  .input(
    v.object({
      current: v.optional(
        v.pipe(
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
          v.metadata({ examples: [1] }),
        ),
      ),
      size: v.optional(
        v.pipe(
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
          v.metadata({ examples: [100] }),
        ),
      ),
      startTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      endTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      rows: v.array(
        v.object({
          asset: v.pipe(v.string(), v.metadata({ examples: ['ETH'] })),
          amount: v.pipe(v.string(), v.metadata({ examples: ['0.00083434'] })),
          targetAsset: v.pipe(v.string(), v.metadata({ examples: ['BUSD'] })),
          targetAmount: v.pipe(v.string(), v.metadata({ examples: ['1.37576819'] })),
          bizType: v.pipe(v.string(), v.metadata({ examples: ['EXCHANGE_SMALL_LIABILITY'] })),
          timestamp: v.pipe(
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
            v.metadata({ examples: [1672801339253] }),
          ),
        }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1MarginNextHourlyInterestRate = os
  .route({
    method: 'GET',
    path: '/sapi/v1/margin/next-hourly-interest-rate',
    tags: ['Margin'],
    summary: 'Get a future hourly interest rate (USER_DATA)',
    description: 'Get user the next hourly estimate interest\n\nWeight(UID): 100',
    successDescription: 'hourly interest',
  })
  .input(
    v.object({
      assets: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BTC,ETH'] }))),
      isIsolated: v.optional(
        v.pipe(v.picklist(['TRUE', 'FALSE']), v.metadata({ examples: ['TRUE'] })),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
        asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
        nextHourlyInterestRate: v.pipe(v.string(), v.metadata({ examples: ['0.00000571'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1MarginCapitalFlow = os
  .route({
    method: 'GET',
    path: '/sapi/v1/margin/capital-flow',
    tags: ['Margin'],
    summary: 'Get cross or isolated margin capital flow(USER_DATA)',
    description: 'Get cross or isolated margin capital flow\n\nWeight(IP): 100',
    successDescription: 'Margin capital flow',
  })
  .input(
    v.object({
      asset: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
      symbol: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BTCUSDT'] }))),
      type: v.optional(
        v.picklist([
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
        ]),
      ),
      startTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      endTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      fromId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
        id: v.pipe(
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
          v.metadata({ examples: [123456] }),
        ),
        tranId: v.pipe(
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
          v.metadata({ examples: [123123] }),
        ),
        timestamp: v.pipe(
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
          v.metadata({ examples: [1691116657000] }),
        ),
        asset: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
        symbol: v.pipe(v.string(), v.metadata({ examples: ['BTCUSDT'] })),
        type: v.pipe(v.string(), v.metadata({ examples: ['BORROW'] })),
        amount: v.pipe(v.string(), v.metadata({ examples: ['101'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1MarginDelistSchedule = os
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
    v.object({
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.array(
      v.partial(
        v.object({
          delistTime: v.pipe(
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
            v.metadata({ examples: [1686161202000] }),
          ),
          crossMarginAssets: v.array(v.pipe(v.string(), v.metadata({ examples: ['BTC'] }))),
          isolatedMarginSymbols: v.array(v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] }))),
        }),
      ),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1MarginAvailableInventory = os
  .route({
    method: 'GET',
    path: '/sapi/v1/margin/available-inventory',
    tags: ['Margin'],
    summary: 'Query Margin Available Inventory (USER_DATA)',
    description: 'Margin available Inventory query\n\nWeight(UID): 50',
    successDescription: 'Margin available Inventory',
  })
  .input(
    v.object({
      type: v.picklist(['MARGIN', 'ISOLATED']),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      assets: v.object({
        MATIC: v.pipe(v.string(), v.metadata({ examples: ['100000000'] })),
        STPT: v.pipe(v.string(), v.metadata({ examples: ['100000000'] })),
        TVK: v.pipe(v.string(), v.metadata({ examples: ['100000000'] })),
        SHIB: v.pipe(v.string(), v.metadata({ examples: ['97409653'] })),
      }),
      updateTime: v.pipe(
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
        v.metadata({ examples: [1699272487] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSapiV1MarginManualLiquidation = os
  .route({
    method: 'POST',
    path: '/sapi/v1/margin/manual-liquidation',
    tags: ['Margin'],
    summary: 'Margin manual liquidation(MARGIN)',
    description: 'Margin manual liquidation\n\nWeight(UID): 3000',
    successDescription: 'Margin manual liquidation',
  })
  .input(
    v.object({
      type: v.picklist(['MARGIN', 'ISOLATED']),
      symbol: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BTCUSDT'] }))),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
        asset: v.pipe(v.string(), v.metadata({ examples: ['ETH'] })),
        interest: v.pipe(v.string(), v.metadata({ examples: ['0.00083334'] })),
        principal: v.pipe(v.string(), v.metadata({ examples: ['0.001'] })),
        liabilityAsset: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
        liabilityQty: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.metadata({ examples: [0.3552] }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSapiV1MarginOrderOto = os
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
    v.object({
      symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
      isIsolated: v.optional(v.picklist(['TRUE', 'FALSE'])),
      listClientOrderId: v.optional(v.string()),
      newOrderRespType: v.optional(v.picklist(['ACK', 'RESULT', 'FULL'])),
      sideEffectType: v.optional(v.picklist(['NO_SIDE_EFFECT', 'MARGIN_BUY'])),
      selfTradePreventionMode: v.optional(
        v.pipe(
          v.picklist(['EXPIRE_TAKER', 'EXPIRE_MAKER', 'EXPIRE_BOTH', 'NONE']),
          v.metadata({ examples: ['EXPIRE_TAKER'] }),
        ),
      ),
      autoRepayAtCancel: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      workingType: v.picklist(['LIMIT', 'LIMIT_MAKER']),
      workingSide: v.picklist(['BUY', 'SELL']),
      workingClientOrderId: v.optional(v.string()),
      workingPrice: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      workingQuantity: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      workingIcebergQty: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      workingTimeInForce: v.optional(v.picklist(['GTC', 'IOC', 'FOK'])),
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
      pendingPrice: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      pendingStopPrice: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      pendingTrailingDelta: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      pendingQuantity: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      pendingIcebergQty: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      pendingTimeInForce: v.optional(v.picklist(['GTC', 'IOC', 'FOK'])),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
        v.metadata({ examples: [13551] }),
      ),
      contingencyType: v.pipe(v.string(), v.metadata({ examples: ['OTO'] })),
      listStatusType: v.pipe(v.string(), v.metadata({ examples: ['EXEC_STARTED'] })),
      listOrderStatus: v.pipe(v.string(), v.metadata({ examples: ['EXECUTING'] })),
      listClientOrderId: v.pipe(v.string(), v.metadata({ examples: ['JDuOrsu0Ge8GTyvx8J7VTD'] })),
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
        v.metadata({ examples: [1725521998054] }),
      ),
      symbol: v.pipe(v.string(), v.metadata({ examples: ['BTCUSDT'] })),
      isIsolated: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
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
                { symbol: 'BTCUSDT', orderId: 29896699, clientOrderId: 'y8RB6tQEMuHUXybqbtzTxk' },
                { symbol: 'BTCUSDT', orderId: 29896700, clientOrderId: 'dKQEdh5HhXb7Lpp85jz1dQ' },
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
            selfTradePreventionMode: v.string(),
          }),
          v.metadata({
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
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSapiV1MarginOrderOtoco = os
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
    v.object({
      symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
      isIsolated: v.optional(v.picklist(['TRUE', 'FALSE'])),
      sideEffectType: v.optional(v.picklist(['NO_SIDE_EFFECT', 'MARGIN_BUY'])),
      autoRepayAtCancel: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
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
      workingPrice: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      workingQuantity: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      workingIcebergQty: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      workingTimeInForce: v.optional(v.picklist(['GTC', 'IOC', 'FOK'])),
      pendingSide: v.picklist(['BUY', 'SELL']),
      pendingQuantity: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      pendingAboveType: v.picklist(['LIMIT_MAKER', 'STOP_LOSS', 'STOP_LOSS_LIMIT']),
      pendingAboveClientOrderId: v.optional(v.string()),
      pendingAbovePrice: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      pendingAboveStopPrice: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      pendingAboveTrailingDelta: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      pendingAboveIcebergQty: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      pendingAboveTimeInForce: v.optional(v.picklist(['GTC', 'IOC', 'FOK'])),
      pendingBelowType: v.optional(v.picklist(['LIMIT_MAKER', 'STOP_LOSS', 'STOP_LOSS_LIMIT'])),
      pendingBelowClientOrderId: v.optional(v.string()),
      pendingBelowPrice: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      pendingBelowStopPrice: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      pendingBelowTrailingDelta: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      pendingBelowIcebergQty: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      pendingBelowTimeInForce: v.optional(v.picklist(['GTC', 'IOC', 'FOK'])),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
        v.metadata({ examples: [13551] }),
      ),
      contingencyType: v.pipe(v.string(), v.metadata({ examples: ['OTOCO'] })),
      listStatusType: v.pipe(v.string(), v.metadata({ examples: ['EXEC_STARTED'] })),
      listOrderStatus: v.pipe(v.string(), v.metadata({ examples: ['EXECUTING'] })),
      listClientOrderId: v.pipe(v.string(), v.metadata({ examples: ['u2AUo48LLef5qVenRtwJZy'] })),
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
        v.metadata({ examples: [1725521881300] }),
      ),
      symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
      isIsolated: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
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
                { symbol: 'BNBUSDT', orderId: 28282534, clientOrderId: 'IfYDxvrZI4kiyqYpRH13iI' },
                { symbol: 'BNBUSDT', orderId: 28282535, clientOrderId: '0HCSsPRxVfW8BkTUy9z4np' },
                { symbol: 'BNBUSDT', orderId: 28282536, clientOrderId: 'dypsgdxWnLY75kwT930cbD' },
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
            selfTradePreventionMode: v.string(),
          }),
          v.metadata({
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
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSapiV1MarginMaxLeverage = os
  .route({
    method: 'POST',
    path: '/sapi/v1/margin/max-leverage',
    tags: ['Margin'],
    summary: 'Adjust cross margin max leverage (USER_DATA)',
    description: 'Adjust cross margin max leverage\n\nWeight(UID): 3000',
    successDescription: 'Adjust result',
  })
  .input(
    v.object({
      maxLeverage: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [3] }),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1MarginLeverageBracket = os
  .route({
    method: 'GET',
    path: '/sapi/v1/margin/leverageBracket',
    tags: ['Margin'],
    summary: 'Query Liability Coin Leverage Bracket in Cross Margin Pro Mode (MARKET_DATA)',
    description: 'Liability Coin Leverage Bracket in Cross Margin Pro Mode\n\nWeight(IP): 1',
    successDescription: 'Leverage info',
  })
  .output(
    v.array(
      v.object({
        assetNames: v.array(v.pipe(v.string(), v.metadata({ examples: ['BTC'] }))),
        rank: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
        brackets: v.array(
          v.partial(
            v.object({
              leverage: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [10] })),
              maxDebt: v.pipe(v.number(), v.metadata({ examples: [1000000] })),
              maintenanceMarginRate: v.pipe(v.number(), v.metadata({ examples: [0.02] })),
              initialMarginRate: v.pipe(v.number(), v.metadata({ examples: [0.1112] })),
              fastNum: v.pipe(v.number(), v.metadata({ examples: [60000] })),
            }),
          ),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1SystemStatus = os
  .route({
    method: 'GET',
    path: '/sapi/v1/system/status',
    tags: ['Wallet'],
    summary: 'System Status (System)',
    description: 'Fetch system status.\n\nWeight(IP): 1',
  })
  .output(
    v.object({
      status: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('0: normal, 1：system maintenance'),
        v.metadata({ examples: [0] }),
      ),
      msg: v.pipe(
        v.string(),
        v.description('"normal", "system_maintenance"'),
        v.metadata({ examples: ['normal'] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1CapitalConfigGetall = os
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
    v.object({
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
        coin: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
        depositAllEnable: v.boolean(),
        free: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
        freeze: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
        ipoable: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
        ipoing: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
        isLegalMoney: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        locked: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
        name: v.pipe(v.string(), v.metadata({ examples: ['Bitcoin'] })),
        networkList: v.array(
          v.object({
            addressRegex: v.pipe(v.string(), v.metadata({ examples: ['^(bnb1)[0-9a-z]{38}$'] })),
            coin: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
            depositDesc: v.pipe(
              v.string(),
              v.description('shown only when "depositEnable" is false.'),
              v.metadata({ examples: ['Wallet Maintenance, Deposit Suspended'] }),
            ),
            depositEnable: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
            isDefault: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
            memoRegex: v.pipe(v.string(), v.metadata({ examples: ['^[0-9A-Za-z\\-_]{1,120}$'] })),
            minConfirm: v.pipe(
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
              v.description('min number for balance confirmation.'),
              v.metadata({ examples: [1] }),
            ),
            name: v.pipe(v.string(), v.metadata({ examples: ['BEP2'] })),
            network: v.pipe(v.string(), v.metadata({ examples: ['ETH'] })),
            specialTips: v.pipe(
              v.string(),
              v.metadata({
                examples: [
                  'Both a MEMO and an Address are required to successfully deposit your BEP2-BTCB tokens to Binance.',
                ],
              }),
            ),
            unLockConfirm: v.pipe(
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
              v.description('confirmation number for balance unlock.'),
              v.metadata({ examples: [0] }),
            ),
            withdrawDesc: v.pipe(
              v.string(),
              v.description('shown only when "withdrawEnable" is false'),
              v.metadata({ examples: ['Wallet Maintenance, Withdrawal Suspended'] }),
            ),
            withdrawEnable: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
            withdrawFee: v.pipe(v.string(), v.metadata({ examples: ['0.00000220'] })),
            withdrawIntegerMultiple: v.pipe(v.string(), v.metadata({ examples: ['0.00000001'] })),
            withdrawMax: v.pipe(v.string(), v.metadata({ examples: ['9999999999.99999999'] })),
            withdrawMin: v.pipe(v.string(), v.metadata({ examples: ['0.00000440'] })),
            sameAddress: v.boolean(),
          }),
        ),
        storage: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
        trading: v.boolean(),
        withdrawAllEnable: v.boolean(),
        withdrawing: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1AccountSnapshot = os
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
    v.object({
      type: v.picklist(['SPOT', 'MARGIN', 'FUTURES']),
      startTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      endTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 7, maximum: 30 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(7),
              v.maxValue(30),
            ),
            '7',
          ),
          v.metadata({ default: 7 }),
        ),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(v.union([SnapshotSpotSchema, SnapshotMarginSchema, SnapshotFuturesSchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSapiV1AccountDisableFastWithdrawSwitch = os
  .route({
    method: 'POST',
    path: '/sapi/v1/account/disableFastWithdrawSwitch',
    tags: ['Wallet'],
    summary: 'Disable Fast Withdraw Switch (USER_DATA)',
    description:
      '- This request will disable fastwithdraw switch under your account.\n- You need to enable "trade" option for the api key which requests this endpoint.\n\nWeight(IP): 1',
  })
  .input(
    v.object({
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSapiV1AccountEnableFastWithdrawSwitch = os
  .route({
    method: 'POST',
    path: '/sapi/v1/account/enableFastWithdrawSwitch',
    tags: ['Wallet'],
    summary: 'Enable Fast Withdraw Switch (USER_DATA)',
    description:
      '- This request will enable fastwithdraw switch under your account. You need to enable "trade" option for the api key which requests this endpoint.\n- When Fast Withdraw Switch is on, transferring funds to a Binance account will be done instantly. There is no on-chain transaction, no transaction ID and no withdrawal fee.\n\nWeight(IP): 1',
  })
  .input(
    v.object({
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSapiV1CapitalWithdrawApply = os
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
    v.object({
      coin: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
      withdrawOrderId: v.optional(v.string()),
      network: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BTC'] }))),
      address: v.string(),
      addressTag: v.optional(v.string()),
      amount: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: ['1.01'] }),
      ),
      transactionFeeFlag: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      name: v.optional(v.string()),
      walletType: v.optional(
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
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      id: v.pipe(v.string(), v.metadata({ examples: ['7213fea8e94b4a5593d507237e5a555b'] })),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1CapitalDepositHisrec = os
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
    v.object({
      coin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
      status: v.optional(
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
      startTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      endTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      offset: v.optional(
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
      limit: v.optional(
        v.pipe(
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
          v.metadata({ examples: [5] }),
        ),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
        amount: v.pipe(v.string(), v.metadata({ examples: ['0.00999800'] })),
        coin: v.pipe(v.string(), v.metadata({ examples: ['PAXG'] })),
        network: v.pipe(v.string(), v.metadata({ examples: ['ETH'] })),
        status: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [1] }),
        ),
        address: v.pipe(
          v.string(),
          v.metadata({ examples: ['0x788cabe9236ce061e5a892e1a59395a81fc8d62c'] }),
        ),
        addressTag: v.pipe(v.string(), v.metadata({ examples: [''] })),
        txId: v.pipe(
          v.string(),
          v.metadata({
            examples: ['0xaad4654a3234aa6118af9b4b335f5ae81c360b2394721c019b5d1e75328b09f3'],
          }),
        ),
        insertTime: v.pipe(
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
          v.metadata({ examples: [1599621997000] }),
        ),
        transferType: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [0] }),
        ),
        unlockConfirm: v.pipe(
          v.string(),
          v.description('confirm times for unlocking'),
          v.metadata({ examples: ['12/12'] }),
        ),
        confirmTimes: v.pipe(v.string(), v.metadata({ examples: ['12/12'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1CapitalWithdrawHistory = os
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
    v.object({
      coin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
      withdrawOrderId: v.optional(v.string()),
      status: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 6 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
          v.maxValue(6),
        ),
      ),
      startTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      endTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      offset: v.optional(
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
      limit: v.optional(
        v.pipe(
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
          v.metadata({ examples: [5] }),
        ),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
        address: v.pipe(
          v.string(),
          v.metadata({ examples: ['0x94df8b352de7f46f64b01d3666bf6e936e44ce60'] }),
        ),
        amount: v.pipe(v.string(), v.metadata({ examples: ['8.91000000'] })),
        applyTime: v.pipe(v.string(), v.metadata({ examples: ['2019-10-12 11:12:02'] })),
        coin: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
        id: v.pipe(v.string(), v.metadata({ examples: ['b6ae22b3aa844210a7041aee7589627c'] })),
        withdrawOrderId: v.pipe(
          v.string(),
          v.description("will not be returned if there's no withdrawOrderId for this withdraw."),
          v.metadata({ examples: ['WITHDRAWtest123'] }),
        ),
        network: v.pipe(v.string(), v.metadata({ examples: ['ETH'] })),
        transferType: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('1 for internal transfer, 0 for external transfer'),
          v.metadata({ examples: [0] }),
        ),
        status: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [6] }),
        ),
        transactionFee: v.pipe(v.string(), v.metadata({ examples: ['0.004'] })),
        confirmNo: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [3] }),
          ),
        ),
        info: v.optional(
          v.pipe(
            v.string(),
            v.description('Reason for withdrawal failure'),
            v.metadata({
              examples: ['The address is not valid. Please confirm with the recipient'],
            }),
          ),
        ),
        txId: v.pipe(
          v.string(),
          v.metadata({
            examples: ['0xb5ef8c13b968a406cc62a93a8bd80f9e9a906ef1b3fcf20a2e48573c17659268'],
          }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1CapitalDepositAddress = os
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
    v.object({
      coin: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
      network: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BTC'] }))),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      address: v.pipe(v.string(), v.metadata({ examples: ['1HPn8Rx2y6nNSfagQBKy27GB99Vbzg89wv'] })),
      coin: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
      tag: v.pipe(v.string(), v.metadata({ examples: [''] })),
      url: v.pipe(
        v.string(),
        v.metadata({ examples: ['https://btc.com/1HPn8Rx2y6nNSfagQBKy27GB99Vbzg89wv'] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1AccountStatus = os
  .route({
    method: 'GET',
    path: '/sapi/v1/account/status',
    tags: ['Wallet'],
    summary: 'Account Status (USER_DATA)',
    description: 'Fetch account status detail.\n\nWeight(IP): 1',
  })
  .input(
    v.object({
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(v.object({ data: v.pipe(v.string(), v.metadata({ examples: ['Normal'] })) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1AccountApiTradingStatus = os
  .route({
    method: 'GET',
    path: '/sapi/v1/account/apiTradingStatus',
    tags: ['Wallet'],
    summary: 'Account API Trading Status (USER_DATA)',
    description: 'Fetch account API trading status with details.\n\nWeight(IP): 1',
    successDescription: 'Account API trading status',
  })
  .input(
    v.object({
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      data: v.object({
        isLocked: v.pipe(
          v.boolean(),
          v.description('API trading function is locked or not'),
          v.metadata({ examples: [false] }),
        ),
        plannedRecoverTime: v.pipe(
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
          v.description('If API trading function is locked, this is the planned recover time'),
          v.metadata({ examples: [0] }),
        ),
        triggerCondition: v.object({
          GCR: v.pipe(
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
            v.description('Number of GTC orders'),
            v.metadata({ examples: [150] }),
          ),
          IFER: v.pipe(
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
            v.description('Number of FOK/IOC orders'),
            v.metadata({ examples: [150] }),
          ),
          UFR: v.pipe(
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
            v.description('Number of orders'),
            v.metadata({ examples: [300] }),
          ),
        }),
        indicators: v.pipe(
          v.object({
            BTCUSDT: v.array(
              v.object({
                i: v.pipe(
                  v.string(),
                  v.description('Unfilled Ratio (UFR)'),
                  v.metadata({ examples: ['UFR'] }),
                ),
                c: v.pipe(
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
                  v.description('Count of all orders'),
                  v.metadata({ examples: [20] }),
                ),
                v: v.pipe(
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.description('Current UFR value'),
                  v.metadata({ examples: [0.05] }),
                ),
                t: v.pipe(
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.description('Trigger UFR value'),
                  v.metadata({ examples: [0.99] }),
                ),
              }),
            ),
          }),
          v.description('The indicators updated every 30 seconds'),
        ),
        updateTime: v.pipe(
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
          v.metadata({ examples: [1547630471725] }),
        ),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1AssetDribblet = os
  .route({
    method: 'GET',
    path: '/sapi/v1/asset/dribblet',
    tags: ['Wallet'],
    summary: 'DustLog(USER_DATA)',
    description: 'Weight(IP): 1',
    successDescription: 'Dust log records',
  })
  .input(
    v.object({
      accountType: v.optional(v.picklist(['SPOT', 'MARGIN'])),
      startTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      endTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      total: v.pipe(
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
        v.description('Total counts of exchange'),
        v.metadata({ examples: [8] }),
      ),
      userAssetDribblets: v.array(
        v.object({
          operateTime: v.pipe(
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
            v.metadata({ examples: [1615985535000] }),
          ),
          totalTransferedAmount: v.pipe(
            v.string(),
            v.description('Total transfered BNB amount for this exchange.'),
            v.metadata({ examples: ['0.00132256'] }),
          ),
          totalServiceChargeAmount: v.pipe(
            v.string(),
            v.description('Total service charge amount for this exchange.'),
            v.metadata({ examples: ['0.00002699'] }),
          ),
          transId: v.pipe(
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
            v.metadata({ examples: [45178372831] }),
          ),
          userAssetDribbletDetails: v.array(
            v.object({
              transId: v.pipe(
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
                v.metadata({ examples: [4359321] }),
              ),
              serviceChargeAmount: v.pipe(v.string(), v.metadata({ examples: ['0.000009'] })),
              amount: v.pipe(v.string(), v.metadata({ examples: ['0.0009'] })),
              operateTime: v.pipe(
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
                v.metadata({ examples: [1615985535000] }),
              ),
              transferedAmount: v.pipe(v.string(), v.metadata({ examples: ['0.000441'] })),
              fromAsset: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
            }),
          ),
        }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSapiV1AssetDustBtc = os
  .route({
    method: 'POST',
    path: '/sapi/v1/asset/dust-btc',
    tags: ['Wallet'],
    summary: 'Get Assets That Can Be Converted Into BNB (USER_DATA)',
    description: 'Weight(IP): 1',
    successDescription: 'Account assets available to be converted to BNB',
  })
  .input(
    v.object({
      accountType: v.optional(v.picklist(['SPOT', 'MARGIN'])),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      details: v.array(
        v.object({
          asset: v.pipe(v.string(), v.metadata({ examples: ['ADA'] })),
          assetFullName: v.pipe(v.string(), v.metadata({ examples: ['ADA'] })),
          amountFree: v.pipe(
            v.string(),
            v.description('Convertible amount'),
            v.metadata({ examples: ['6.21'] }),
          ),
          toBTC: v.pipe(
            v.string(),
            v.description('BTC amount'),
            v.metadata({ examples: ['0.00016848'] }),
          ),
          toBNB: v.pipe(
            v.string(),
            v.description('BNB amount(Not deducted commission fee'),
            v.metadata({ examples: ['0.01777302'] }),
          ),
          toBNBOffExchange: v.pipe(
            v.string(),
            v.description('BNB amount(Deducted commission fee'),
            v.metadata({ examples: ['0.01741756'] }),
          ),
          exchange: v.pipe(
            v.string(),
            v.description('Commission fee'),
            v.metadata({ examples: ['0.00035546'] }),
          ),
        }),
      ),
      totalTransferBtc: v.pipe(v.string(), v.metadata({ examples: ['0.00016848'] })),
      totalTransferBNB: v.pipe(v.string(), v.metadata({ examples: ['0.01777302'] })),
      dribbletPercentage: v.pipe(
        v.string(),
        v.description('Commission fee'),
        v.metadata({ examples: ['0.02'] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSapiV1AssetDust = os
  .route({
    method: 'POST',
    path: '/sapi/v1/asset/dust',
    tags: ['Wallet'],
    summary: 'Dust Transfer (USER_DATA)',
    description: 'Convert dust assets to BNB.\n\nWeight(UID): 10',
    successDescription: 'Dust log records',
  })
  .input(
    v.object({
      asset: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      accountType: v.optional(v.picklist(['SPOT', 'MARGIN'])),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      totalServiceCharge: v.pipe(v.string(), v.metadata({ examples: ['0.02102542'] })),
      totalTransfered: v.pipe(v.string(), v.metadata({ examples: ['1.05127099'] })),
      transferResult: v.array(
        v.object({
          amount: v.pipe(v.string(), v.metadata({ examples: ['0.03000000'] })),
          fromAsset: v.pipe(v.string(), v.metadata({ examples: ['ETH'] })),
          operateTime: v.pipe(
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
            v.metadata({ examples: [1563368549307] }),
          ),
          serviceChargeAmount: v.pipe(v.string(), v.metadata({ examples: ['0.00500000'] })),
          tranId: v.pipe(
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
            v.metadata({ examples: [2970932918] }),
          ),
          transferedAmount: v.pipe(v.string(), v.metadata({ examples: ['0.25000000'] })),
        }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1AssetAssetDividend = os
  .route({
    method: 'GET',
    path: '/sapi/v1/asset/assetDividend',
    tags: ['Wallet'],
    summary: 'Asset Dividend Record (USER_DATA)',
    description: 'Query asset Dividend Record\n\nWeight(IP): 10',
    successDescription: 'Records of asset devidend',
  })
  .input(
    v.object({
      asset: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
      startTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      endTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.maxValue(500),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      rows: v.array(
        v.object({
          id: v.pipe(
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
            v.metadata({ examples: [242006910] }),
          ),
          amount: v.pipe(v.string(), v.metadata({ examples: ['10.00000000'] })),
          asset: v.pipe(v.string(), v.metadata({ examples: ['BHFT'] })),
          divTime: v.pipe(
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
            v.metadata({ examples: [1563189166000] }),
          ),
          enInfo: v.pipe(v.string(), v.metadata({ examples: ['BHFT distribution'] })),
          tranId: v.pipe(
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
            v.metadata({ examples: [2968885920] }),
          ),
        }),
      ),
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ examples: [1] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1AssetAssetDetail = os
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
    v.object({
      asset: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      CTR: v.object({
        minWithdrawAmount: v.pipe(v.string(), v.metadata({ examples: ['70.00000000'] })),
        depositStatus: v.pipe(
          v.boolean(),
          v.description("deposit status (false if ALL of networks' are false)"),
          v.metadata({ examples: [false] }),
        ),
        withdrawFee: v.pipe(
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
          v.metadata({ examples: [35] }),
        ),
        withdrawStatus: v.pipe(
          v.boolean(),
          v.description("withdrawStatus status (false if ALL of networks' are false)"),
        ),
        depositTip: v.pipe(v.string(), v.metadata({ examples: ['Delisted, Deposit Suspended'] })),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1AssetTradeFee = os
  .route({
    method: 'GET',
    path: '/sapi/v1/asset/tradeFee',
    tags: ['Wallet'],
    summary: 'Trade Fee (USER_DATA)',
    description: 'Fetch trade fee\n\nWeight(IP): 1',
    successDescription: 'Trade fee info per symbol',
  })
  .input(
    v.object({
      symbol: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] }))),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
        symbol: v.pipe(v.string(), v.metadata({ examples: ['ADABNB'] })),
        makerCommission: v.pipe(v.string(), v.metadata({ examples: ['0.001'] })),
        takerCommission: v.pipe(v.string(), v.metadata({ examples: ['0.001'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1AssetTransfer = os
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
    v.object({
      type: v.pipe(
        v.picklist([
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
        ]),
        v.metadata({ examples: ['MAIN_C2C'] }),
      ),
      startTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      endTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      current: v.optional(
        v.pipe(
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
          v.metadata({ examples: [1] }),
        ),
      ),
      size: v.optional(
        v.pipe(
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
          v.metadata({ examples: [100] }),
        ),
      ),
      fromSymbol: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] }))),
      toSymbol: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] }))),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ examples: [1] }),
      ),
      rows: v.array(
        v.object({
          asset: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
          amount: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
          type: v.pipe(v.string(), v.metadata({ examples: ['MAIN_UMFUTUR'] })),
          status: v.pipe(v.string(), v.metadata({ examples: ['CONFIRMED'] })),
          tranId: v.pipe(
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
            v.metadata({ examples: [11415955596] }),
          ),
          timestamp: v.pipe(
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
            v.metadata({ examples: [1544433328000] }),
          ),
        }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSapiV1AssetTransfer = os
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
    v.object({
      type: v.pipe(
        v.picklist([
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
        ]),
        v.metadata({ examples: ['MAIN_C2C'] }),
      ),
      asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
      amount: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: ['1.01'] }),
      ),
      fromSymbol: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] }))),
      toSymbol: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] }))),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      tranId: v.pipe(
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
        v.metadata({ examples: [13526853623] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSapiV1AssetGetFundingAsset = os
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
    v.object({
      asset: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
      needBtcValuation: v.optional(v.picklist(['true', 'false'])),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
        asset: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
        free: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
        locked: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
        freeze: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
        withdrawing: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
        btcValuation: v.pipe(v.string(), v.metadata({ examples: ['0.00000091'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSapiV3AssetGetUserAsset = os
  .route({
    method: 'POST',
    path: '/sapi/v3/asset/getUserAsset',
    tags: ['Wallet'],
    summary: 'User Asset (USER_DATA)',
    description: 'Get user assets, just for positive data.\n\nWeight(IP): 5',
    successDescription: 'User assets',
  })
  .input(
    v.object({
      asset: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
      needBtcValuation: v.optional(v.picklist(['true', 'false'])),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
        asset: v.pipe(v.string(), v.metadata({ examples: ['AVAX'] })),
        free: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
        locked: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
        freeze: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
        withdrawing: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
        ipoable: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
        btcValuation: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSapiV1AssetConvertTransfer = os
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
    v.object({
      clientTranId: v.string(),
      asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
      amount: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: ['1.01'] }),
      ),
      targetAsset: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      tranId: v.pipe(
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
        v.metadata({ examples: [118263407119] }),
      ),
      status: v.pipe(v.string(), v.metadata({ examples: ['S'] })),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1AssetConvertTransferQueryByPage = os
  .route({
    method: 'GET',
    path: '/sapi/v1/asset/convert-transfer/queryByPage',
    tags: ['Wallet'],
    summary: 'Query Convert Transfer (USER_DATA)',
    description: 'Weight(UID): 5',
    successDescription: 'Query Convert Transfer',
  })
  .input(
    v.object({
      tranId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [118263615991] }),
        ),
      ),
      asset: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BTC'] }))),
      startTime: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      endTime: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      accountType: v.optional(v.picklist(['MAIN', 'CARD'])),
      current: v.optional(
        v.pipe(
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
          v.metadata({ examples: [1] }),
        ),
      ),
      size: v.optional(
        v.pipe(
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
          v.metadata({ examples: [100] }),
        ),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ examples: [1] }),
      ),
      rows: v.array(
        v.object({
          tranId: v.pipe(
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
            v.metadata({ examples: [118263407119] }),
          ),
          type: v.pipe(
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
            v.metadata({ examples: [244] }),
          ),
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
            v.metadata({ examples: [1664442078000] }),
          ),
          deductedAsset: v.pipe(v.string(), v.metadata({ examples: ['BUSD'] })),
          deductedAmount: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
          targetAsset: v.pipe(v.string(), v.metadata({ examples: ['USDC'] })),
          targetAmount: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
          status: v.pipe(v.string(), v.metadata({ examples: ['S'] })),
          accountType: v.pipe(v.string(), v.metadata({ examples: ['MAIN'] })),
        }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1AssetLedgerTransferCloudMiningQueryByPage = os
  .route({
    method: 'GET',
    path: '/sapi/v1/asset/ledger-transfer/cloud-mining/queryByPage',
    tags: ['Wallet'],
    summary: 'Get Cloud-Mining payment and refund history (USER_DATA)',
    description: 'The query of Cloud-Mining payment and refund history\n\nWeight(UID): 600',
    successDescription: 'Cloud Mining Payment and Refund History',
  })
  .input(
    v.object({
      tranId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [118263615991] }),
        ),
      ),
      clientTranId: v.optional(v.string()),
      asset: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BTC'] }))),
      startTime: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      endTime: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      current: v.optional(
        v.pipe(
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
          v.metadata({ examples: [1] }),
        ),
      ),
      size: v.optional(
        v.pipe(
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
          v.metadata({ examples: [100] }),
        ),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ examples: [1] }),
      ),
      rows: v.array(
        v.object({
          createTime: v.pipe(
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
            v.metadata({ examples: [1667880112000] }),
          ),
          tranId: v.pipe(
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
            v.metadata({ examples: [121230610120] }),
          ),
          type: v.pipe(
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
            v.metadata({ examples: [248] }),
          ),
          asset: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
          amount: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
          status: v.pipe(v.string(), v.metadata({ examples: ['S'] })),
        }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1AccountApiRestrictions = os
  .route({
    method: 'GET',
    path: '/sapi/v1/account/apiRestrictions',
    tags: ['Wallet'],
    summary: 'Get API Key Permission (USER_DATA)',
    description: 'Weight(IP): 1',
    successDescription: 'API Key permissions',
  })
  .input(
    v.object({
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      ipRestrict: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
      createTime: v.pipe(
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
        v.metadata({ examples: [1623840271000] }),
      ),
      enableInternalTransfer: v.pipe(
        v.boolean(),
        v.description(
          'This option authorizes this key to transfer funds between your master account and your sub account instantly',
        ),
      ),
      enableFutures: v.pipe(
        v.boolean(),
        v.description(
          'API Key created before your futures account opened does not support futures API service',
        ),
        v.metadata({ examples: [false] }),
      ),
      enablePortfolioMarginTrading: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'API Key created before your activate portfolio margin does not support portfolio margin API service',
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
      enableVanillaOptions: v.pipe(
        v.boolean(),
        v.description('Authorizes this key to Vanilla options trading'),
        v.metadata({ examples: [false] }),
      ),
      permitsUniversalTransfer: v.pipe(
        v.boolean(),
        v.description(
          "Authorizes this key to be used for a dedicated universal transfer API to transfer multiple supported currencies. Each business's own transfer API rights are not affected by this authorization",
        ),
      ),
      enableReading: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      enableSpotAndMarginTrading: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
      enableWithdrawals: v.pipe(
        v.boolean(),
        v.description(
          'This option allows you to withdraw via API. You must apply the IP Access Restriction filter in order to enable withdrawals',
        ),
        v.metadata({ examples: [false] }),
      ),
      enableMargin: v.pipe(
        v.boolean(),
        v.description(
          'This option can be adjusted after the Cross Margin account transfer is completed',
        ),
        v.metadata({ examples: [false] }),
      ),
      tradingAuthorityExpirationTime: v.pipe(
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
        v.description('Expiration time for spot and margin trading permission'),
        v.metadata({ examples: [1628985600000] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1CapitalContractConvertibleCoins = os
  .route({
    method: 'GET',
    path: '/sapi/v1/capital/contract/convertible-coins',
    tags: ['Wallet'],
    summary: 'Query auto-converting stable coins (USER_DATA)',
    description: "Get a user's auto-conversion settings in deposit/withdrawal\n\nWeight(UID): 600'",
    successDescription: "User's auto-conversion settings i",
  })
  .output(
    v.object({
      convertEnabled: v.boolean(),
      coins: v.array(v.pipe(v.string(), v.metadata({ examples: ['USDC'] }))),
      exchangeRates: v.object({
        USDC: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
        TUSD: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
        USDP: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSapiV1CapitalContractConvertibleCoins = os
  .route({
    method: 'POST',
    path: '/sapi/v1/capital/contract/convertible-coins',
    tags: ['Wallet'],
    summary: 'Switch on/off BUSD and stable coins conversion (USER_DATA) (USER_DATA)',
    description:
      "User can use it to turn on or turn off the BUSD auto-conversion from/to a specific stable coin.\n\nWeight(UID): 600'",
  })
  .input(
    v.object({
      coin: v.string(),
      enable: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSapiV1SubAccountVirtualSubAccount = os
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
    v.object({
      subAccountString: v.string(),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      email: v.pipe(v.string(), v.metadata({ examples: ['addsdd_virtual@aasaixwqnoemail.com'] })),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1SubAccountList = os
  .route({
    method: 'GET',
    path: '/sapi/v1/sub-account/list',
    tags: ['Sub-Account'],
    summary: 'Query Sub-account List (For Master Account)',
    description: 'Weight(IP): 1',
    successDescription: 'List of sub-accounts',
  })
  .input(
    v.object({
      email: v.optional(v.string()),
      isFreeze: v.optional(v.picklist(['true', 'false'])),
      page: v.optional(
        v.pipe(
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
          v.metadata({ examples: [1] }),
        ),
      ),
      limit: v.optional(
        v.pipe(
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
          v.metadata({ examples: [1] }),
        ),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      subAccounts: v.array(
        v.object({
          email: v.pipe(v.string(), v.metadata({ examples: ['testsub@gmail.com'] })),
          isFreeze: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
          createTime: v.pipe(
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
            v.metadata({ examples: [1544433328000] }),
          ),
          isManagedSubAccount: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
          isAssetManagementSubAccount: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1SubAccountSubTransferHistory = os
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
    v.object({
      fromEmail: v.optional(v.string()),
      toEmail: v.optional(v.string()),
      startTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      endTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      page: v.optional(
        v.pipe(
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
          v.metadata({ examples: [1] }),
        ),
      ),
      limit: v.optional(
        v.pipe(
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
          v.metadata({ examples: [1] }),
        ),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
        from: v.pipe(v.string(), v.metadata({ examples: ['aaa@test.com'] })),
        to: v.pipe(v.string(), v.metadata({ examples: ['bbb@test.com'] })),
        asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
        qty: v.pipe(v.string(), v.metadata({ examples: [10] })),
        status: v.pipe(v.string(), v.metadata({ examples: ['SUCCESS'] })),
        tranId: v.pipe(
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
          v.metadata({ examples: [6489943656] }),
        ),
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
          v.metadata({ examples: [1544433328000] }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1SubAccountFuturesInternalTransfer = os
  .route({
    method: 'GET',
    path: '/sapi/v1/sub-account/futures/internalTransfer',
    tags: ['Sub-Account'],
    summary: 'Sub-account Futures Asset Transfer History (For Master Account)',
    description: 'Weight(IP): 1',
    successDescription: 'Sub-account Futures Asset Transfer History',
  })
  .input(
    v.object({
      email: v.string(),
      futuresType: v.pipe(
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
        v.metadata({ examples: [2] }),
      ),
      startTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      endTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      page: v.optional(
        v.pipe(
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
          v.metadata({ examples: [1] }),
        ),
      ),
      limit: v.optional(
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
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      success: v.boolean(),
      futuresType: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ examples: [2] }),
      ),
      transfers: v.array(
        v.object({
          from: v.pipe(v.string(), v.metadata({ examples: ['aaa@test.com'] })),
          to: v.pipe(v.string(), v.metadata({ examples: ['bbb@test.com'] })),
          asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
          qty: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
          tranId: v.pipe(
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
            v.metadata({ examples: [11897001102] }),
          ),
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
            v.metadata({ examples: [1544433328000] }),
          ),
        }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSapiV1SubAccountFuturesInternalTransfer = os
  .route({
    method: 'POST',
    path: '/sapi/v1/sub-account/futures/internalTransfer',
    tags: ['Sub-Account'],
    summary: 'Sub-account Futures Asset Transfer (For Master Account)',
    description: '- Master account can transfer max 2000 times a minute\n\nWeight(IP): 1',
    successDescription: 'Futures Asset Transfer Info',
  })
  .input(
    v.object({
      fromEmail: v.string(),
      toEmail: v.string(),
      futuresType: v.pipe(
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
        v.metadata({ examples: [2] }),
      ),
      asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
      amount: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: ['1.01'] }),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      success: v.boolean(),
      txnId: v.pipe(v.string(), v.metadata({ examples: ['2934662589'] })),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV3SubAccountAssets = os
  .route({
    method: 'GET',
    path: '/sapi/v3/sub-account/assets',
    tags: ['Sub-Account'],
    summary: 'Sub-account Assets (For Master Account)',
    description: 'Fetch sub-account assets\n\nWeight(IP): 1',
    successDescription: 'List of assets balances',
  })
  .input(
    v.object({
      email: v.string(),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      balances: v.array(
        v.object({
          asset: v.pipe(v.string(), v.metadata({ examples: ['ADA'] })),
          free: v.pipe(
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
            v.metadata({ examples: [10000] }),
          ),
          locked: v.pipe(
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
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1SubAccountSpotSummary = os
  .route({
    method: 'GET',
    path: '/sapi/v1/sub-account/spotSummary',
    tags: ['Sub-Account'],
    summary: 'Sub-account Spot Assets Summary (For Master Account)',
    description: 'Get BTC valued asset summary of subaccounts.\n\nWeight(IP): 1',
    successDescription: 'Summary of Sub-account Spot Assets',
  })
  .input(
    v.object({
      email: v.optional(v.string()),
      page: v.optional(
        v.pipe(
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
          v.metadata({ examples: [1] }),
        ),
      ),
      size: v.optional(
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
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      totalCount: v.pipe(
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
      masterAccountTotalAsset: v.pipe(v.string(), v.metadata({ examples: ['0.23231201'] })),
      spotSubUserAssetBtcVoList: v.array(
        v.object({
          email: v.pipe(v.string(), v.metadata({ examples: ['sub123@test.com'] })),
          totalAsset: v.pipe(v.string(), v.metadata({ examples: ['9999.00000000'] })),
        }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1CapitalDepositSubAddress = os
  .route({
    method: 'GET',
    path: '/sapi/v1/capital/deposit/subAddress',
    tags: ['Sub-Account'],
    summary: 'Sub-account Spot Assets Summary (For Master Account)',
    description: 'Fetch sub-account deposit address\n\nWeight(IP): 1',
    successDescription: 'Deposit address info',
  })
  .input(
    v.object({
      email: v.string(),
      coin: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
      network: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BTC'] }))),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      address: v.pipe(v.string(), v.metadata({ examples: ['TDunhSa7jkTNuKrusUTU1MUHtqXoBPKETV'] })),
      coin: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
      tag: v.pipe(v.string(), v.metadata({ examples: [''] })),
      url: v.pipe(
        v.string(),
        v.metadata({
          examples: ['https://tronscan.org/#/address/TDunhSa7jkTNuKrusUTU1MUHtqXoBPKETV'],
        }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1CapitalDepositSubHisrec = os
  .route({
    method: 'GET',
    path: '/sapi/v1/capital/deposit/subHisrec',
    tags: ['Sub-Account'],
    summary: 'Sub-account Deposit History (For Master Account)',
    description: 'Fetch sub-account deposit history\n\nWeight(IP): 1',
    successDescription: 'Sub-account deposit history',
  })
  .input(
    v.object({
      email: v.string(),
      coin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
      status: v.optional(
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
      startTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      endTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      offset: v.optional(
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
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
        amount: v.pipe(v.string(), v.metadata({ examples: ['0.00999800'] })),
        coin: v.pipe(v.string(), v.metadata({ examples: ['PAXG'] })),
        network: v.pipe(v.string(), v.metadata({ examples: ['ETH'] })),
        status: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [1] }),
        ),
        address: v.pipe(
          v.string(),
          v.metadata({ examples: ['0x788cabe9236ce061e5a892e1a59395a81fc8d62c'] }),
        ),
        addressTag: v.pipe(v.string(), v.metadata({ examples: [''] })),
        txId: v.pipe(
          v.string(),
          v.metadata({
            examples: ['0xaad4654a3234aa6118af9b4b335f5ae81c360b2394721c019b5d1e75328b09f3'],
          }),
        ),
        insertTime: v.pipe(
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
          v.metadata({ examples: [1599621997000] }),
        ),
        transferType: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [0] }),
        ),
        confirmTimes: v.pipe(v.string(), v.metadata({ examples: ['12/12'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSapiV1CapitalDepositCreditApply = os
  .route({
    method: 'POST',
    path: '/sapi/v1/capital/deposit/credit-apply',
    tags: ['Wallet'],
    summary: 'One click arrival deposit apply (USER_DATA)',
    description: 'Apply deposit credit for expired address (One click arrival)\n\nWeight(IP): 1',
    successDescription: 'deposit result',
  })
  .input(
    v.object({
      depositId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      txId: v.optional(v.string()),
      subAccountId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      subUserId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      code: v.pipe(v.string(), v.metadata({ examples: ['000000'] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['success'] })),
      data: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1AssetWalletBalance = os
  .route({
    method: 'GET',
    path: '/sapi/v1/asset/wallet/balance',
    tags: ['Wallet'],
    summary: 'Query User Wallet Balance (USER_DATA)',
    description: 'Query User Wallet Balance\n\nWeight(IP): 60',
    successDescription: 'wallet balance',
  })
  .input(
    v.object({
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
        activate: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
        balance: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
        walletName: v.pipe(v.string(), v.metadata({ examples: ['Spot'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1AssetCustodyTransferHistory = os
  .route({
    method: 'GET',
    path: '/sapi/v1/asset/custody/transfer-history',
    tags: ['Wallet'],
    summary: 'Query User Delegation History(For Master Account) (USER_DATA)',
    description: 'Query User Delegation History\n\nWeight(IP): 60',
    successDescription: 'Delegation History',
  })
  .input(
    v.object({
      email: v.pipe(v.string(), v.metadata({ examples: ['alice@test.com'] })),
      startTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [1695205406000] }),
      ),
      endTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [1695205396000] }),
      ),
      type: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Delegate'] }))),
      asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
      current: v.optional(
        v.pipe(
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
          v.metadata({ examples: [1] }),
        ),
      ),
      size: v.optional(
        v.pipe(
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
          v.metadata({ examples: [100] }),
        ),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [3316] })),
      rows: v.array(
        v.object({
          clientTranId: v.pipe(v.string(), v.metadata({ examples: ['293915932290879488'] })),
          transferType: v.pipe(v.string(), v.metadata({ examples: ['Undelegate'] })),
          asset: v.pipe(v.string(), v.metadata({ examples: ['ETH'] })),
          amount: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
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
            v.metadata({ examples: [1695205406000] }),
          ),
        }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1CapitalDepositAddressList = os
  .route({
    method: 'GET',
    path: '/sapi/v1/capital/deposit/address/list',
    tags: ['Wallet'],
    summary: 'Fetch deposit address list with network (USER_DATA)',
    description: 'Fetch deposit address list with network.\n\nWeight(IP): 10',
    successDescription: 'Coin address',
  })
  .input(
    v.object({
      coin: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
      network: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BTC'] }))),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
        coin: v.pipe(v.string(), v.metadata({ examples: ['ETH'] })),
        address: v.pipe(
          v.string(),
          v.metadata({ examples: ['0xD316E95Fd9E8E237Cb11f8200Babbc5D8D177BA4'] }),
        ),
        isDefault: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1SpotDelistSchedule = os
  .route({
    method: 'GET',
    path: '/sapi/v1/spot/delist-schedule',
    tags: ['Wallet'],
    summary: 'Get symbols delist schedule for spot (MARKET_DATA)',
    description: 'Get symbols delist schedule for spot\n\nWeight(IP): 100',
    successDescription: 'Symbols delist schedule',
  })
  .input(
    v.object({
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
        delistTime: v.pipe(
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
          v.metadata({ examples: [1686161202000] }),
        ),
        symbol: v.pipe(v.array(v.string()), v.metadata({ examples: [['ADAUSDT', 'BNBUSDT']] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1CapitalWithdrawAddressList = os
  .route({
    method: 'GET',
    path: '/sapi/v1/capital/withdraw/address/list',
    tags: ['Wallet'],
    summary: 'Fetch withdraw address list (USER_DATA)',
    description: 'Fetch withdraw address list\n\nWeight(IP): 10',
    successDescription: 'Withdraw address list',
  })
  .output(
    v.array(
      v.object({
        address: v.pipe(
          v.string(),
          v.metadata({ examples: ['0xD316E95Fd9E8E237Cb11f8200Babbc5D8D177BA4'] }),
        ),
        addressTag: v.pipe(v.string(), v.metadata({ examples: ['101764890'] })),
        coin: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
        name: v.pipe(v.string(), v.metadata({ examples: [''] })),
        network: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
        origin: v.pipe(v.string(), v.metadata({ examples: [''] })),
        originType: v.pipe(v.string(), v.metadata({ examples: [''] })),
        whiteStatus: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1AccountInfo = os
  .route({
    method: 'GET',
    path: '/sapi/v1/account/info',
    tags: ['Wallet'],
    summary: 'Account info (USER_DATA)',
    description: 'Fetch account info detail.\n\nWeight(IP): 1',
    successDescription: 'Account info detail',
  })
  .input(
    v.object({
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      vipLevel: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ examples: [0] }),
      ),
      isMarginEnabled: v.pipe(
        v.boolean(),
        v.description('true or false for margin.'),
        v.metadata({ examples: [true] }),
      ),
      isFutureEnabled: v.pipe(
        v.boolean(),
        v.description('true or false for futures.'),
        v.metadata({ examples: [true] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1SubAccountStatus = os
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
    v.object({
      email: v.optional(v.string()),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
        email: v.pipe(v.string(), v.metadata({ examples: ['123@test.com'] })),
        isSubUserEnabled: v.boolean(),
        isUserActive: v.boolean(),
        insertTime: v.pipe(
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
          v.description('sub account create time'),
          v.metadata({ examples: [1570791523523] }),
        ),
        isMarginEnabled: v.boolean(),
        isFutureEnabled: v.boolean(),
        mobile: v.pipe(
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
          v.description('user mobile number'),
          v.metadata({ examples: [1570791523523] }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSapiV1SubAccountMarginEnable = os
  .route({
    method: 'POST',
    path: '/sapi/v1/sub-account/margin/enable',
    tags: ['Sub-Account'],
    summary: 'Enable Margin for Sub-account (For Master Account)',
    description: 'Weight(IP): 1',
    successDescription: 'Margin status',
  })
  .input(
    v.object({
      email: v.string(),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      email: v.pipe(v.string(), v.metadata({ examples: ['123@test.com'] })),
      isMarginEnabled: v.boolean(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1SubAccountMarginAccount = os
  .route({
    method: 'GET',
    path: '/sapi/v1/sub-account/margin/account',
    tags: ['Sub-Account'],
    summary: "Detail on Sub-account's Margin Account (For Master Account)",
    description: 'Weight(IP): 10',
    successDescription: 'Margin sub-account details',
  })
  .input(
    v.object({
      email: v.string(),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      email: v.pipe(v.string(), v.metadata({ examples: ['123@test.com'] })),
      marginLevel: v.pipe(v.string(), v.metadata({ examples: ['11.64405625'] })),
      totalAssetOfBtc: v.pipe(v.string(), v.metadata({ examples: ['6.82728457'] })),
      totalLiabilityOfBtc: v.pipe(v.string(), v.metadata({ examples: ['0.58633215'] })),
      totalNetAssetOfBtc: v.pipe(v.string(), v.metadata({ examples: ['6.24095242'] })),
      marginTradeCoeffVo: v.object({
        forceLiquidationBar: v.pipe(
          v.string(),
          v.description('Liquidation margin ratio'),
          v.metadata({ examples: ['1.10000000'] }),
        ),
        marginCallBar: v.pipe(
          v.string(),
          v.description('Margin call margin ratio'),
          v.metadata({ examples: ['1.50000000'] }),
        ),
        normalBar: v.pipe(
          v.string(),
          v.description('Initial margin ratio'),
          v.metadata({ examples: ['2.00000000'] }),
        ),
      }),
      marginUserAssetVoList: v.array(
        v.object({
          asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
          borrowed: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
          free: v.pipe(v.string(), v.metadata({ examples: ['0.00499500'] })),
          interest: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
          locked: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
          netAsset: v.pipe(v.string(), v.metadata({ examples: ['0.00499500'] })),
        }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1SubAccountMarginAccountSummary = os
  .route({
    method: 'GET',
    path: '/sapi/v1/sub-account/margin/accountSummary',
    tags: ['Sub-Account'],
    summary: "Summary of Sub-account's Margin Account (For Master Account)",
    description: 'Weight(IP): 10',
    successDescription: 'Margin sub-account details',
  })
  .input(
    v.object({
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      totalAssetOfBtc: v.pipe(v.string(), v.metadata({ examples: ['4.33333333'] })),
      totalLiabilityOfBtc: v.pipe(v.string(), v.metadata({ examples: ['2.11111112'] })),
      totalNetAssetOfBtc: v.pipe(v.string(), v.metadata({ examples: ['2.22222221'] })),
      subAccountList: v.array(
        v.object({
          email: v.pipe(v.string(), v.metadata({ examples: ['123@test.com'] })),
          totalAssetOfBtc: v.pipe(v.string(), v.metadata({ examples: ['2.11111111'] })),
          totalLiabilityOfBtc: v.pipe(v.string(), v.metadata({ examples: ['1.11111111'] })),
          totalNetAssetOfBtc: v.pipe(v.string(), v.metadata({ examples: ['1.00000000'] })),
        }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSapiV1SubAccountFuturesEnable = os
  .route({
    method: 'POST',
    path: '/sapi/v1/sub-account/futures/enable',
    tags: ['Sub-Account'],
    summary: 'Enable Futures for Sub-account (For Master Account)',
    description: 'Weight(IP): 1',
    successDescription: 'Futures status',
  })
  .input(
    v.object({
      email: v.string(),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      email: v.pipe(v.string(), v.metadata({ examples: ['123@test.com'] })),
      isFuturesEnabled: v.boolean(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1SubAccountFuturesAccount = os
  .route({
    method: 'GET',
    path: '/sapi/v1/sub-account/futures/account',
    tags: ['Sub-Account'],
    summary: "Detail on Sub-account's Futures Account (For Master Account)",
    description: 'Weight(IP): 10',
    successDescription: 'Futures account details',
  })
  .input(
    v.object({
      email: v.pipe(v.string(), v.metadata({ examples: ['alice@test.com'] })),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      email: v.pipe(v.string(), v.metadata({ examples: ['abc@test.com'] })),
      asset: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
      assets: v.array(
        v.object({
          asset: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
          initialMargin: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
          maintenanceMargin: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
          marginBalance: v.pipe(v.string(), v.metadata({ examples: ['0.88308000'] })),
          maxWithdrawAmount: v.pipe(v.string(), v.metadata({ examples: ['0.88308000'] })),
          openOrderInitialMargin: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
          positionInitialMargin: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
          unrealizedProfit: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
          walletBalance: v.pipe(v.string(), v.metadata({ examples: ['0.88308000'] })),
        }),
      ),
      canDeposit: v.boolean(),
      canTrade: v.boolean(),
      canWithdraw: v.boolean(),
      feeTier: v.pipe(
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
      maxWithdrawAmount: v.pipe(v.string(), v.metadata({ examples: ['0.88308000'] })),
      totalInitialMargin: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
      totalMaintenanceMargin: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
      totalMarginBalance: v.pipe(v.string(), v.metadata({ examples: ['0.88308000'] })),
      totalOpenOrderInitialMargin: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
      totalPositionInitialMargin: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
      totalUnrealizedProfit: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
      totalWalletBalance: v.pipe(v.string(), v.metadata({ examples: ['0.88308000'] })),
      updateTime: v.pipe(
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
        v.metadata({ examples: [1576756674610] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1SubAccountFuturesAccountSummary = os
  .route({
    method: 'GET',
    path: '/sapi/v1/sub-account/futures/accountSummary',
    tags: ['Sub-Account'],
    summary: "Summary of Sub-account's Futures Account (For Master Account)",
    description: 'Weight(IP): 1',
    successDescription: 'Futures account summary',
  })
  .input(
    v.object({
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      totalInitialMargin: v.pipe(v.string(), v.metadata({ examples: ['9.83137400'] })),
      totalMaintenanceMargin: v.pipe(v.string(), v.metadata({ examples: ['0.41568700'] })),
      totalMarginBalance: v.pipe(v.string(), v.metadata({ examples: ['23.03235621'] })),
      totalOpenOrderInitialMargin: v.pipe(v.string(), v.metadata({ examples: ['9.00000000'] })),
      totalPositionInitialMargin: v.pipe(v.string(), v.metadata({ examples: ['0.83137400'] })),
      totalUnrealizedProfit: v.pipe(v.string(), v.metadata({ examples: ['0.03219710'] })),
      totalWalletBalance: v.pipe(v.string(), v.metadata({ examples: ['22.15879444'] })),
      asset: v.pipe(v.string(), v.metadata({ examples: ['USD'] })),
      subAccountList: v.array(
        v.object({
          email: v.pipe(v.string(), v.metadata({ examples: ['123@test.com'] })),
          totalInitialMargin: v.pipe(v.string(), v.metadata({ examples: ['9.00000000'] })),
          totalMaintenanceMargin: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
          totalMarginBalance: v.pipe(v.string(), v.metadata({ examples: ['22.12659734'] })),
          totalOpenOrderInitialMargin: v.pipe(v.string(), v.metadata({ examples: ['9.00000000'] })),
          totalPositionInitialMargin: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
          totalUnrealizedProfit: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
          totalWalletBalance: v.pipe(v.string(), v.metadata({ examples: ['22.12659734'] })),
          asset: v.pipe(v.string(), v.metadata({ examples: ['USD'] })),
        }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1SubAccountFuturesPositionRisk = os
  .route({
    method: 'GET',
    path: '/sapi/v1/sub-account/futures/positionRisk',
    tags: ['Sub-Account'],
    summary: 'Futures Position-Risk of Sub-account (For Master Account)',
    description: 'Weight(IP): 10',
    successDescription: 'Futures account summary',
  })
  .input(
    v.object({
      email: v.string(),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
        entryPrice: v.pipe(v.string(), v.metadata({ examples: ['9975.12000'] })),
        leverage: v.pipe(
          v.string(),
          v.description('current initial leverage'),
          v.metadata({ examples: ['50'] }),
        ),
        maxNotional: v.pipe(
          v.string(),
          v.description('notional value limit of current initial leverage'),
          v.metadata({ examples: ['1000000'] }),
        ),
        liquidationPrice: v.pipe(v.string(), v.metadata({ examples: ['7963.54'] })),
        markPrice: v.pipe(v.string(), v.metadata({ examples: ['9973.50770517'] })),
        positionAmount: v.pipe(v.string(), v.metadata({ examples: ['0.010'] })),
        symbol: v.pipe(v.string(), v.metadata({ examples: ['BTCUSDT'] })),
        unrealizedProfit: v.pipe(v.string(), v.metadata({ examples: ['-0.01612295'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSapiV1SubAccountFuturesTransfer = os
  .route({
    method: 'POST',
    path: '/sapi/v1/sub-account/futures/transfer',
    tags: ['Sub-Account'],
    summary: 'Transfer for Sub-account (For Master Account)',
    description: 'Weight(IP): 1',
    successDescription: 'Transfer id',
  })
  .input(
    v.object({
      email: v.string(),
      asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
      amount: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: ['1.01'] }),
      ),
      type: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 4 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(4),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(v.object({ txnId: v.pipe(v.string(), v.metadata({ examples: ['2966662589'] })) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSapiV1SubAccountMarginTransfer = os
  .route({
    method: 'POST',
    path: '/sapi/v1/sub-account/margin/transfer',
    tags: ['Sub-Account'],
    summary: 'Margin Transfer for Sub-account (For Master Account)',
    description: 'Weight(IP): 1',
    successDescription: 'Transfer id',
  })
  .input(
    v.object({
      email: v.string(),
      asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
      amount: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: ['1.01'] }),
      ),
      type: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 2 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(2),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(v.object({ txnId: v.pipe(v.string(), v.metadata({ examples: ['2966662589'] })) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSapiV1SubAccountTransferSubToSub = os
  .route({
    method: 'POST',
    path: '/sapi/v1/sub-account/transfer/subToSub',
    tags: ['Sub-Account'],
    summary: 'Transfer to Sub-account of Same Master (For Sub-account)',
    description: 'Weight(IP): 1',
    successDescription: 'Transfer id',
  })
  .input(
    v.object({
      toEmail: v.string(),
      asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
      amount: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: ['1.01'] }),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(v.object({ txnId: v.pipe(v.string(), v.metadata({ examples: ['2966662589'] })) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSapiV1SubAccountTransferSubToMaster = os
  .route({
    method: 'POST',
    path: '/sapi/v1/sub-account/transfer/subToMaster',
    tags: ['Sub-Account'],
    summary: 'Transfer to Master (For Sub-account)',
    description: 'Weight(IP): 1',
    successDescription: 'Transfer id',
  })
  .input(
    v.object({
      asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
      amount: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: ['1.01'] }),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(v.object({ txnId: v.pipe(v.string(), v.metadata({ examples: ['2966662589'] })) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1SubAccountTransferSubUserHistory = os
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
    v.object({
      asset: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
      type: v.optional(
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
      startTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      endTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      limit: v.optional(
        v.pipe(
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
          v.metadata({ examples: [5] }),
        ),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
        counterParty: v.pipe(v.string(), v.metadata({ examples: ['master'] })),
        email: v.pipe(v.string(), v.metadata({ examples: ['master@test.com'] })),
        type: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('1 for transfer in, 2 for transfer out'),
          v.metadata({ examples: [1] }),
        ),
        asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
        qty: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
        fromAccountType: v.pipe(v.string(), v.metadata({ examples: ['SPOT'] })),
        toAccountType: v.pipe(v.string(), v.metadata({ examples: ['SPOT'] })),
        status: v.pipe(v.string(), v.metadata({ examples: ['SUCCESS'] })),
        tranId: v.pipe(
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
          v.metadata({ examples: [11798835829] }),
        ),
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
          v.metadata({ examples: [1544433325000] }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1SubAccountUniversalTransfer = os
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
    v.object({
      fromEmail: v.optional(v.string()),
      toEmail: v.optional(v.string()),
      clientTranId: v.optional(v.string()),
      startTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      endTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      page: v.optional(
        v.pipe(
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
          v.metadata({ examples: [1] }),
        ),
      ),
      limit: v.optional(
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
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
        tranId: v.pipe(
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
          v.metadata({ examples: [11945860693] }),
        ),
        fromEmail: v.pipe(v.string(), v.metadata({ examples: ['master@test.com'] })),
        toEmail: v.pipe(v.string(), v.metadata({ examples: ['subaccount1@test.com'] })),
        asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
        amount: v.pipe(v.string(), v.metadata({ examples: ['0.1'] })),
        fromAccountType: v.pipe(v.string(), v.metadata({ examples: ['SPOT'] })),
        toAccountType: v.pipe(v.string(), v.metadata({ examples: ['COIN_FUTURE'] })),
        status: v.pipe(v.string(), v.metadata({ examples: ['SUCCESS'] })),
        createTimeStamp: v.pipe(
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
          v.metadata({ examples: [1544433325000] }),
        ),
        clientTranId: v.pipe(v.string(), v.metadata({ examples: ['11945860694'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSapiV1SubAccountUniversalTransfer = os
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
    v.object({
      fromEmail: v.optional(v.string()),
      toEmail: v.optional(v.string()),
      fromAccountType: v.picklist([
        'SPOT',
        'USDT_FUTURE',
        'COIN_FUTURE',
        'MARGIN',
        'ISOLATED_MARGIN',
      ]),
      toAccountType: v.picklist([
        'SPOT',
        'USDT_FUTURE',
        'COIN_FUTURE',
        'MARGIN',
        'ISOLATED_MARGIN',
      ]),
      clientTranId: v.optional(v.string()),
      symbol: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] }))),
      asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
      amount: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: ['1.01'] }),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      tranId: v.pipe(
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
        v.metadata({ examples: [11945860693] }),
      ),
      clientTranId: v.pipe(v.string(), v.metadata({ examples: ['11945860694'] })),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV2SubAccountFuturesAccount = os
  .route({
    method: 'GET',
    path: '/sapi/v2/sub-account/futures/account',
    tags: ['Sub-Account'],
    summary: "Detail on Sub-account's Futures Account V2 (For Master Account)",
    description: 'Weight(IP): 1',
    successDescription: 'USDT or COIN Margined Futures Details',
  })
  .input(
    v.object({
      email: v.string(),
      futuresType: v.pipe(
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
        v.metadata({ examples: [1] }),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(v.union([SubAccountUSDTFuturesDetailsSchema, SubAccountCOINFuturesDetailsSchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV2SubAccountFuturesAccountSummary = os
  .route({
    method: 'GET',
    path: '/sapi/v2/sub-account/futures/accountSummary',
    tags: ['Sub-Account'],
    summary: "Summary of Sub-account's Futures Account V2 (For Master Account)",
    description: 'Weight(IP): 10',
    successDescription: 'USDT or COIN Margined Futures Summary',
  })
  .input(
    v.object({
      futuresType: v.pipe(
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
        v.metadata({ examples: [1] }),
      ),
      page: v.optional(
        v.pipe(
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
          v.metadata({ examples: [1] }),
        ),
      ),
      limit: v.optional(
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
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(v.union([SubAccountUSDTFuturesSummarySchema, SubAccountCOINFuturesSummarySchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV2SubAccountFuturesPositionRisk = os
  .route({
    method: 'GET',
    path: '/sapi/v2/sub-account/futures/positionRisk',
    tags: ['Sub-Account'],
    summary: 'Futures Position-Risk of Sub-account V2 (For Master Account)',
    description: 'Weight(IP): 1',
    successDescription: 'USDT or COIN Margined Futures Position Risk',
  })
  .input(
    v.object({
      email: v.string(),
      futuresType: v.pipe(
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
        v.metadata({ examples: [1] }),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.union([SubAccountUSDTFuturesPositionRiskSchema, SubAccountCOINFuturesPositionRiskSchema]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSapiV1SubAccountBlvtEnable = os
  .route({
    method: 'POST',
    path: '/sapi/v1/sub-account/blvt/enable',
    tags: ['Sub-Account'],
    summary: 'Enable Leverage Token for Sub-account (For Master Account)',
    description: 'Weight(IP): 1',
    successDescription: 'BLVT status',
  })
  .input(
    v.object({
      email: v.string(),
      enableBlvt: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      email: v.pipe(v.string(), v.metadata({ examples: ['123@test.com'] })),
      enableBlvt: v.boolean(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSapiV1ManagedSubaccountDeposit = os
  .route({
    method: 'POST',
    path: '/sapi/v1/managed-subaccount/deposit',
    tags: ['Sub-Account'],
    summary: 'Deposit assets into the managed sub-account(For Investor Master Account)',
    description: 'Weight(IP): 1',
    successDescription: 'Transfer id',
  })
  .input(
    v.object({
      toEmail: v.string(),
      asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
      amount: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: ['1.01'] }),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      tranId: v.pipe(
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
        v.metadata({ examples: [66157362489] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1ManagedSubaccountAsset = os
  .route({
    method: 'GET',
    path: '/sapi/v1/managed-subaccount/asset',
    tags: ['Sub-Account'],
    summary: 'Managed sub-account asset details(For Investor Master Account)',
    description: 'Weight(IP): 1',
    successDescription: 'List of asset details',
  })
  .input(
    v.object({
      email: v.string(),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
        coin: v.pipe(v.string(), v.metadata({ examples: ['INJ'] })),
        name: v.pipe(v.string(), v.metadata({ examples: ['Injective Protocol'] })),
        totalBalance: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
        availableBalance: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
        inOrder: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
        btcValue: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSapiV1ManagedSubaccountWithdraw = os
  .route({
    method: 'POST',
    path: '/sapi/v1/managed-subaccount/withdraw',
    tags: ['Sub-Account'],
    summary: 'Withdrawl assets from the managed sub-account(For Investor Master Account)',
    description: 'Weight(IP): 1',
    successDescription: 'Transfer id',
  })
  .input(
    v.object({
      fromEmail: v.string(),
      asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
      amount: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: ['1.01'] }),
      ),
      transferDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      tranId: v.pipe(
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
        v.metadata({ examples: [66157362489] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1ManagedSubaccountAccountSnapshot = os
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
    v.object({
      email: v.string(),
      type: v.pipe(v.string(), v.metadata({ examples: ['SPOT'] })),
      startTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      endTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      limit: v.optional(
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
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      code: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ examples: [200] }),
      ),
      msg: v.pipe(v.string(), v.metadata({ examples: [''] })),
      snapshotVos: v.array(
        v.object({
          data: v.object({
            balances: v.array(
              v.object({
                asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
                free: v.pipe(v.string(), v.metadata({ examples: ['0.09905021'] })),
                locked: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
              }),
            ),
            totalAssetOfBtc: v.pipe(v.string(), v.metadata({ examples: ['0.09942700'] })),
          }),
          type: v.pipe(v.string(), v.metadata({ examples: ['spot'] })),
          updateTime: v.pipe(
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
            v.metadata({ examples: [1576281599000] }),
          ),
        }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1ManagedSubaccountQueryTransLogForInvestor = os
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
    v.object({
      email: v.string(),
      startTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      endTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      page: v.optional(
        v.pipe(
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
          v.metadata({ examples: [1] }),
        ),
      ),
      limit: v.optional(
        v.pipe(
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
          v.metadata({ examples: [5] }),
        ),
      ),
      transfers: v.optional(v.pipe(v.string(), v.metadata({ examples: ['FROM'] }))),
      transferFunctionAccountType: v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['SPOT'] })),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      count: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ examples: [2] }),
      ),
      managerSubTransferHistoryVos: v.array(
        v.object({
          fromEmail: v.pipe(
            v.string(),
            v.metadata({ examples: ['test_0_virtual@kq3kno9imanagedsub.com'] }),
          ),
          fromAccountType: v.pipe(v.string(), v.metadata({ examples: ['SPOT'] })),
          toEmail: v.pipe(v.string(), v.metadata({ examples: ['wdywl0lddakh@test.com'] })),
          toAccountType: v.pipe(v.string(), v.metadata({ examples: ['SPOT'] })),
          asset: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
          amount: v.pipe(v.string(), v.metadata({ examples: ['0.01'] })),
          scheduledData: v.pipe(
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
            v.metadata({ examples: [1626144956000] }),
          ),
          createTime: v.pipe(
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
            v.metadata({ examples: [1626144956000] }),
          ),
          status: v.pipe(v.string(), v.metadata({ examples: ['SUCCESS'] })),
          tranId: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [91077779] })),
        }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1ManagedSubaccountQueryTransLogForTradeParent = os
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
    v.object({
      email: v.string(),
      startTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      endTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      page: v.optional(
        v.pipe(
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
          v.metadata({ examples: [1] }),
        ),
      ),
      limit: v.optional(
        v.pipe(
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
          v.metadata({ examples: [5] }),
        ),
      ),
      transfers: v.optional(v.pipe(v.string(), v.metadata({ examples: ['FROM'] }))),
      transferFunctionAccountType: v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['SPOT'] })),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      count: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ examples: [2] }),
      ),
      managerSubTransferHistoryVos: v.array(
        v.object({
          fromEmail: v.pipe(
            v.string(),
            v.metadata({ examples: ['test_0_virtual@kq3kno9imanagedsub.com'] }),
          ),
          fromAccountType: v.pipe(v.string(), v.metadata({ examples: ['SPOT'] })),
          toEmail: v.pipe(v.string(), v.metadata({ examples: ['wdywl0lddakh@test.com'] })),
          toAccountType: v.pipe(v.string(), v.metadata({ examples: ['SPOT'] })),
          asset: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
          amount: v.pipe(v.string(), v.metadata({ examples: ['0.01'] })),
          scheduledData: v.pipe(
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
            v.metadata({ examples: [1626144956000] }),
          ),
          createTime: v.pipe(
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
            v.metadata({ examples: [1626144956000] }),
          ),
          status: v.pipe(v.string(), v.metadata({ examples: ['SUCCESS'] })),
          tranId: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [91077779] })),
        }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1ManagedSubaccountFetchFutureAsset = os
  .route({
    method: 'GET',
    path: '/sapi/v1/managed-subaccount/fetch-future-asset',
    tags: ['Sub-Account'],
    summary: 'Query Managed Sub-account Futures Asset Details (For Investor Master Account)',
    description: 'Investor can use this api to query managed sub account futures asset details',
    successDescription: 'Sub account futures assset details',
  })
  .input(
    v.object({
      email: v.string(),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      code: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ examples: [200] }),
      ),
      message: v.pipe(v.string(), v.metadata({ examples: ['OK'] })),
      snapshotVos: v.array(
        v.object({
          type: v.pipe(v.string(), v.metadata({ examples: ['FUTURES'] })),
          updateTime: v.pipe(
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
            v.metadata({ examples: [1626400907000] }),
          ),
          data: v.object({
            assets: v.array(
              v.object({
                asset: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
                marginBalance: v.pipe(
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.metadata({ examples: [100] }),
                ),
                walletBalance: v.pipe(
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.metadata({ examples: [100] }),
                ),
              }),
            ),
            position: v.array(
              v.object({
                symbol: v.pipe(v.string(), v.metadata({ examples: ['BTCUSDT'] })),
                entryPrice: v.pipe(
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.metadata({ examples: [17000] }),
                ),
                markPrice: v.pipe(
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.metadata({ examples: [17000] }),
                ),
                positionAmt: v.pipe(
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.metadata({ examples: [0.1] }),
                ),
              }),
            ),
          }),
        }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1ManagedSubaccountMarginAsset = os
  .route({
    method: 'GET',
    path: '/sapi/v1/managed-subaccount/marginAsset',
    tags: ['Sub-Account'],
    summary: 'Query Managed Sub-account Margin Asset Details (For Investor Master Account)',
    description: 'Investor can use this api to query managed sub account margin asset details',
    successDescription: 'Sub account margin assset details',
  })
  .input(
    v.object({
      email: v.string(),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      marginLevel: v.pipe(v.string(), v.metadata({ examples: ['999'] })),
      totalAssetOfBtc: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
      totalLiabilityOfBtc: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
      totalNetAssetOfBtc: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
      userAssets: v.array(
        v.object({
          asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
          borrowed: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
          free: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
          interest: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
          locked: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
          netAsset: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
        }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1ManagedSubaccountInfo = os
  .route({
    method: 'GET',
    path: '/sapi/v1/managed-subaccount/info',
    tags: ['Sub-Account'],
    summary: 'Query Managed Sub-account List (For Investor)',
    description: "Get investor's managed sub-account list.\n\nWeight(UID): 60",
    successDescription: 'Managed sub account list',
  })
  .input(
    v.object({
      email: v.string(),
      page: v.optional(
        v.pipe(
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
          v.metadata({ examples: [1] }),
        ),
      ),
      limit: v.optional(
        v.pipe(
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
          v.metadata({ examples: [5] }),
        ),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [3] })),
      managerSubUserInfoVoList: v.array(
        v.object({
          rootUserId: v.pipe(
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
            v.metadata({ examples: [1000138475670] }),
          ),
          managersubUserId: v.pipe(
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
            v.metadata({ examples: [1000137842513] }),
          ),
          bindParentUserId: v.pipe(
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
            v.metadata({ examples: [1000138475669] }),
          ),
          email: v.optional(
            v.pipe(v.string(), v.metadata({ examples: ['test_0_virtual@kq3kno9imanagedsub.com'] })),
          ),
          insertTimeStamp: v.pipe(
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
            v.metadata({ examples: [1678435149000] }),
          ),
          bindParentEmail: v.pipe(v.string(), v.metadata({ examples: ['wdyw8xsh8pey@test.com'] })),
          isSubUserEnabled: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          isUserActive: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          isMarginEnabled: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          isFutureEnabled: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          isSignedLVTRiskAgreement: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
        }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1ManagedSubaccountDepositAddress = os
  .route({
    method: 'GET',
    path: '/sapi/v1/managed-subaccount/deposit/address',
    tags: ['Sub-Account'],
    summary: 'Get Managed Sub-account Deposit Address (For Investor Master Account)',
    description: "Get investor's managed sub-account deposit address\n\nWeight(UID): 1",
    successDescription: 'Managed sub deposit address',
  })
  .input(
    v.object({
      email: v.string(),
      coin: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
      network: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BTC'] }))),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      coin: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
      address: v.pipe(
        v.string(),
        v.metadata({ examples: ['0x206c22d833bb0bb2102da6b7c7d4c3eb14bcf73d'] }),
      ),
      tag: v.string(),
      url: v.pipe(
        v.string(),
        v.metadata({
          examples: ['https://etherscan.io/address/0x206c22d833bb0bb2102da6b7c7d4c3eb14bcf73d'],
        }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1ManagedSubaccountQueryTransLog = os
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
    v.object({
      startTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      endTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      page: v.optional(
        v.pipe(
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
          v.metadata({ examples: [1] }),
        ),
      ),
      limit: v.optional(
        v.pipe(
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
          v.metadata({ examples: [5] }),
        ),
      ),
      transfers: v.picklist(['FROM', 'TO']),
      transferFunctionAccountType: v.picklist([
        'SPOT',
        'MARGIN',
        'ISOLATED_MARGIN',
        'USDT_FUTURE',
        'COIN_FUTURE',
      ]),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [2] })),
      managerSubTransferHistoryVos: v.array(
        v.object({
          fromEmail: v.pipe(
            v.string(),
            v.metadata({ examples: ['test_0_virtual@kq3kno9imanagedsub.com'] }),
          ),
          fromAccountType: v.pipe(v.string(), v.metadata({ examples: ['SPOT'] })),
          toEmail: v.pipe(v.string(), v.metadata({ examples: ['wdywl0lddakh@test.com'] })),
          toAccountType: v.pipe(v.string(), v.metadata({ examples: ['SPOT'] })),
          asset: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
          amount: v.pipe(v.string(), v.metadata({ examples: ['0.01'] })),
          scheduledData: v.pipe(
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
            v.metadata({ examples: [1679416673000] }),
          ),
          createTime: v.pipe(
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
            v.metadata({ examples: [1679416673000] }),
          ),
          status: v.pipe(v.string(), v.metadata({ examples: ['SUCCESS'] })),
          tranId: v.pipe(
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
            v.metadata({ examples: [91077779] }),
          ),
        }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1SubAccountSubAccountApiIpRestriction = os
  .route({
    method: 'GET',
    path: '/sapi/v1/sub-account/subAccountApi/ipRestriction',
    tags: ['Sub-Account'],
    summary: 'Get IP Restriction for a Sub-account API Key (For Master Account)',
    description: 'Weight(UID): 3000',
    successDescription: 'IP Restriction information',
  })
  .input(
    v.object({
      email: v.string(),
      subAccountApiKey: v.string(),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      ipRestrict: v.pipe(v.string(), v.metadata({ examples: ['true'] })),
      ipList: v.pipe(
        v.array(v.string()),
        v.metadata({ examples: [['69.210.67.14', '8.34.21.10']] }),
      ),
      updateTime: v.pipe(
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
        v.metadata({ examples: [1636369557189] }),
      ),
      apiKey: v.pipe(
        v.string(),
        v.metadata({
          examples: ['k5V49ldtn4tszj6W3hystegdfvmGbqDzjmkCtpTvC0G74WhK7yd4rfCTo4lShf'],
        }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSapiV1SubAccountSubAccountApiIpRestrictionIpList = os
  .route({
    method: 'DELETE',
    path: '/sapi/v1/sub-account/subAccountApi/ipRestriction/ipList',
    tags: ['Sub-Account'],
    summary: 'Delete IP List for a Sub-account API Key (For Master Account)',
    description: 'Weight(UID): 3000',
    successDescription: 'Delete IP information',
  })
  .input(
    v.object({
      email: v.string(),
      subAccountApiKey: v.string(),
      ipAddress: v.optional(v.string()),
      thirdPartyName: v.optional(v.string()),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      ipRestrict: v.pipe(v.string(), v.metadata({ examples: ['true'] })),
      ipList: v.pipe(
        v.array(v.string()),
        v.metadata({ examples: [['69.210.67.14', 'thirdPartyName']] }),
      ),
      updateTime: v.pipe(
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
        v.metadata({ examples: [1636369557189] }),
      ),
      apiKey: v.pipe(
        v.string(),
        v.metadata({
          examples: ['k5V49ldtn4tszj6W3hystegdfvmGbqDzjmkCtpTvC0G74WhK7yd4rfCTo4lShf'],
        }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1SubAccountTransactionStatistics = os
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
    v.object({
      email: v.string(),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      recent30BtcTotal: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
      recent30BtcFuturesTotal: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
      recent30BtcMarginTotal: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
      recent30BusdTotal: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
      recent30BusdFuturesTotal: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
      recent30BusdMarginTotal: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
      tradeInfoVos: v.array(
        v.partial(
          v.object({
            userId: v.pipe(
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
              v.metadata({ examples: [1000138138384] }),
            ),
            btc: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [0] }),
            ),
            btcFutures: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [0] }),
            ),
            btcMargin: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [0] }),
            ),
            busd: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [0] }),
            ),
            busdFutures: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [0] }),
            ),
            busdMargin: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [0] }),
            ),
            date: v.pipe(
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
              v.metadata({ examples: [1676851200000] }),
            ),
          }),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSapiV1SubAccountEoptionsEnable = os
  .route({
    method: 'POST',
    path: '/sapi/v1/sub-account/eoptions/enable',
    tags: ['Sub-Account'],
    summary: 'Enable Options for Sub-account (For Master Account)(USER_DATA)',
    description: 'Enable Options for Sub-account (For Master Account).\n\nWeight(IP): 1',
    successDescription: 'Sub account EOptions status',
  })
  .input(
    v.object({
      email: v.string(),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      email: v.pipe(v.string(), v.metadata({ examples: ['alice@test.com'] })),
      isEOptionsEnabled: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSapiV2SubAccountSubAccountApiIpRestriction = os
  .route({
    method: 'POST',
    path: '/sapi/v2/sub-account/subAccountApi/ipRestriction',
    tags: ['Sub-Account'],
    summary: 'Update IP Restriction for Sub-Account API key (For Master Account)',
    description: 'Update IP Restriction for Sub-Account API key\n\nWeight(UID): 3000',
    successDescription: 'Update IP Restriction',
  })
  .input(
    v.object({
      email: v.string(),
      subAccountApiKey: v.string(),
      status: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
      thirdPartyName: v.optional(v.string()),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      status: v.pipe(v.string(), v.metadata({ examples: ['2'] })),
      ipList: v.pipe(
        v.array(v.string()),
        v.metadata({ examples: [['69.210.67.14', '8.34.21.10', 'thirdPartyName']] }),
      ),
      updateTime: v.pipe(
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
        v.metadata({ examples: [1636369557189] }),
      ),
      apiKey: v.pipe(
        v.string(),
        v.metadata({
          examples: ['k5V49ldtn4tszj6W3hystegdfvmGbqDzjmkCtpTvC0G74WhK7yd4rfCTo4lShf'],
        }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV4SubAccountAssets = os
  .route({
    method: 'GET',
    path: '/sapi/v4/sub-account/assets',
    tags: ['Sub-Account'],
    summary: 'Query Sub-account Assets (For Master Account)',
    description: 'Fetch sub-account assets\n\nWeight(UID): 60',
    successDescription: 'Sub account balances',
  })
  .input(
    v.object({
      email: v.string(),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      balances: v.array(
        v.object({
          asset: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
          free: v.pipe(v.string(), v.metadata({ examples: ['10000'] })),
          locked: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
        }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSapiV1UserDataStream = os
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
    v.object({
      listenKey: v.pipe(
        v.string(),
        v.metadata({
          examples: ['pqia91ma19a5s61cv6a81va65sdf19v8a65a1a5s61cv6a81va65sdf19v8a65a1'],
        }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSapiV1UserDataStream = os
  .route({
    method: 'PUT',
    path: '/sapi/v1/userDataStream',
    tags: ['Margin Stream'],
    summary: 'Ping/Keep-alive a ListenKey (USER_STREAM)',
    description:
      "Keepalive a user data stream to prevent a time out. User data streams will close after 60 minutes. It's recommended to send a ping about every 30 minutes.\n\nWeight: 1",
  })
  .input(
    v.object({
      listenKey: v.optional(
        v.pipe(
          v.string(),
          v.metadata({
            examples: ['pqia91ma19a5s61cv6a81va65sdf19v8a65a1a5s61cv6a81va65sdf19v8a65a1'],
          }),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSapiV1UserDataStream = os
  .route({
    method: 'DELETE',
    path: '/sapi/v1/userDataStream',
    tags: ['Margin Stream'],
    summary: 'Close a ListenKey (USER_STREAM)',
    description: 'Close out a user data stream.\n\nWeight: 1',
  })
  .input(
    v.object({
      listenKey: v.optional(
        v.pipe(
          v.string(),
          v.metadata({
            examples: ['pqia91ma19a5s61cv6a81va65sdf19v8a65a1a5s61cv6a81va65sdf19v8a65a1'],
          }),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSapiV1UserDataStreamIsolated = os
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
    v.object({
      listenKey: v.pipe(
        v.string(),
        v.metadata({ examples: ['T3ee22BIYuWqmvne0HNq2A2WsFlEtLhvWCtItw6ffhhdmjifQ2tRbuKkTHhr'] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSapiV1UserDataStreamIsolated = os
  .route({
    method: 'PUT',
    path: '/sapi/v1/userDataStream/isolated',
    tags: ['Isolated Margin Stream'],
    summary: 'Ping/Keep-alive a Listen Key (USER_STREAM)',
    description:
      "Keepalive a user data stream to prevent a time out. User data streams will close after 60 minutes. It's recommended to send a ping about every 30 minutes.\n\nWeight: 1",
  })
  .input(
    v.object({
      listenKey: v.optional(
        v.pipe(
          v.string(),
          v.metadata({
            examples: ['pqia91ma19a5s61cv6a81va65sdf19v8a65a1a5s61cv6a81va65sdf19v8a65a1'],
          }),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSapiV1UserDataStreamIsolated = os
  .route({
    method: 'DELETE',
    path: '/sapi/v1/userDataStream/isolated',
    tags: ['Isolated Margin Stream'],
    summary: 'Close a ListenKey (USER_STREAM)',
    description: 'Close out a user data stream.\n\nWeight: 1',
  })
  .input(
    v.object({
      listenKey: v.optional(
        v.pipe(
          v.string(),
          v.metadata({
            examples: ['pqia91ma19a5s61cv6a81va65sdf19v8a65a1a5s61cv6a81va65sdf19v8a65a1'],
          }),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1FiatOrders = os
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
    v.object({
      transactionType: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(1),
      ),
      beginTime: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [1626144956000] }),
        ),
      ),
      endTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      page: v.optional(
        v.pipe(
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
          v.metadata({ examples: [1] }),
        ),
      ),
      rows: v.optional(
        v.pipe(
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
          v.metadata({ examples: [300] }),
        ),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      code: v.pipe(v.string(), v.metadata({ examples: ['000000'] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['success'] })),
      data: v.array(
        v.object({
          orderNo: v.pipe(
            v.string(),
            v.metadata({ examples: ['7d76d611-0568-4f43-afb6-24cac7767365'] }),
          ),
          fiatCurrency: v.pipe(v.string(), v.metadata({ examples: ['BRL'] })),
          indicatedAmount: v.pipe(v.string(), v.metadata({ examples: ['10.00'] })),
          amount: v.pipe(v.string(), v.metadata({ examples: ['10.00'] })),
          totalFee: v.pipe(v.string(), v.metadata({ examples: ['0.00'] })),
          method: v.pipe(v.string(), v.metadata({ examples: ['BankAccount'] })),
          status: v.pipe(
            v.string(),
            v.description(
              'Processing, Failed, Successful, Finished, Refunding, Refunded, Refund Failed, Order Partial credit Stopped',
            ),
            v.metadata({ examples: ['Expired'] }),
          ),
          createTime: v.pipe(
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
            v.metadata({ examples: [1626144956000] }),
          ),
          updateTime: v.pipe(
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
            v.metadata({ examples: [1626400907000] }),
          ),
        }),
      ),
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ examples: [1] }),
      ),
      success: v.boolean(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1FiatPayments = os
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
    v.object({
      transactionType: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(1),
      ),
      beginTime: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [1626144956000] }),
        ),
      ),
      endTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      page: v.optional(
        v.pipe(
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
          v.metadata({ examples: [1] }),
        ),
      ),
      rows: v.optional(
        v.pipe(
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
          v.metadata({ examples: [300] }),
        ),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      code: v.pipe(v.string(), v.metadata({ examples: ['000000'] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['success'] })),
      data: v.array(
        v.object({
          orderNo: v.pipe(
            v.string(),
            v.metadata({ examples: ['353fca443f06466db0c4dc89f94f027a'] }),
          ),
          sourceAmount: v.pipe(
            v.string(),
            v.description('Fiat trade amount'),
            v.metadata({ examples: ['20.00'] }),
          ),
          fiatCurrency: v.pipe(
            v.string(),
            v.description('Fiat token'),
            v.metadata({ examples: ['EUR'] }),
          ),
          obtainAmount: v.pipe(
            v.string(),
            v.description('Crypto trade amount'),
            v.metadata({ examples: ['4.462'] }),
          ),
          cryptoCurrency: v.pipe(
            v.string(),
            v.description('Crypto token'),
            v.metadata({ examples: ['LUNA'] }),
          ),
          totalFee: v.pipe(
            v.string(),
            v.description('Trade fee'),
            v.metadata({ examples: ['0.2'] }),
          ),
          price: v.pipe(v.string(), v.metadata({ examples: ['4.437472'] })),
          status: v.pipe(
            v.string(),
            v.description('Processing, Completed, Failed, Refunded'),
            v.metadata({ examples: ['Failed'] }),
          ),
          createTime: v.pipe(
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
            v.metadata({ examples: [1624529919000] }),
          ),
          updateTime: v.pipe(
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
            v.metadata({ examples: [1624529919000] }),
          ),
        }),
      ),
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ examples: [1] }),
      ),
      success: v.boolean(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1LendingProjectList = os
  .route({
    method: 'GET',
    path: '/sapi/v1/lending/project/list',
    tags: ['Savings'],
    summary: 'Get Fixed/Activity Project List(USER_DATA)',
    description: 'Weight(IP): 1',
    successDescription: 'List of fixed projects',
  })
  .input(
    v.object({
      asset: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
      type: v.picklist(['ACTIVITY', 'CUSTOMIZED_FIXED']),
      status: v.optional(v.picklist(['ALL', 'SUBSCRIBABLE', 'UNSUBSCRIBABLE'])),
      isSortAsc: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      sortBy: v.optional(v.picklist(['START_TIME', 'LOT_SIZE', 'INTEREST_RATE', 'DURATION'])),
      current: v.optional(
        v.pipe(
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
          v.metadata({ examples: [1] }),
        ),
      ),
      size: v.optional(
        v.pipe(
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
          v.metadata({ examples: [100] }),
        ),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
        asset: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
        displayPriority: v.pipe(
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
        duration: v.pipe(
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
          v.metadata({ examples: [90] }),
        ),
        interestPerLot: v.pipe(v.string(), v.metadata({ examples: ['1.35810000'] })),
        interestRate: v.pipe(v.string(), v.metadata({ examples: ['0.05510000'] })),
        lotSize: v.pipe(v.string(), v.metadata({ examples: ['100.00000000'] })),
        lotsLowLimit: v.pipe(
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
        lotsPurchased: v.pipe(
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
          v.metadata({ examples: [74155] }),
        ),
        lotsUpLimit: v.pipe(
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
          v.metadata({ examples: [80000] }),
        ),
        maxLotsPerUser: v.pipe(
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
          v.metadata({ examples: [2000] }),
        ),
        needKyc: v.boolean(),
        projectId: v.pipe(v.string(), v.metadata({ examples: ['CUSDT90DAYSS001'] })),
        projectName: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
        status: v.pipe(v.string(), v.metadata({ examples: ['PURCHASING'] })),
        type: v.pipe(v.string(), v.metadata({ examples: ['CUSTOMIZED_FIXED'] })),
        withAreaLimitation: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSapiV1LendingCustomizedFixedPurchase = os
  .route({
    method: 'POST',
    path: '/sapi/v1/lending/customizedFixed/purchase',
    tags: ['Savings'],
    summary: 'Purchase Fixed/Activity Project (USER_DATA)',
    description: 'Weight(IP): 1',
    successDescription: 'Generated Purchase Id',
  })
  .input(
    v.object({
      projectId: v.string(),
      lot: v.string(),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(v.object({ purchaseId: v.pipe(v.string(), v.metadata({ examples: ['18356'] })) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1LendingProjectPositionList = os
  .route({
    method: 'GET',
    path: '/sapi/v1/lending/project/position/list',
    tags: ['Savings'],
    summary: 'Get Fixed/Activity Project Position (USER_DATA)',
    description: 'Weight(IP): 1',
    successDescription: 'List of fixed project positions',
  })
  .input(
    v.object({
      asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
      projectId: v.optional(v.string()),
      status: v.optional(v.picklist(['ALL', 'SUBSCRIBABLE', 'UNSUBSCRIBABLE'])),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
        asset: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
        canTransfer: v.boolean(),
        createTimestamp: v.pipe(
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
          v.metadata({ examples: [1587010770000] }),
        ),
        duration: v.pipe(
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
          v.metadata({ examples: [14] }),
        ),
        endTime: v.pipe(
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
          v.metadata({ examples: [1588291200000] }),
        ),
        interest: v.pipe(v.string(), v.metadata({ examples: ['0.19950000'] })),
        interestRate: v.pipe(v.string(), v.metadata({ examples: ['0.05201250'] })),
        lot: v.pipe(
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
        positionId: v.pipe(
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
          v.metadata({ examples: [51724] }),
        ),
        principal: v.pipe(v.string(), v.metadata({ examples: ['100.00000000'] })),
        projectId: v.pipe(v.string(), v.metadata({ examples: ['CUSDT14DAYSS001'] })),
        projectName: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
        purchaseTime: v.pipe(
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
          v.metadata({ examples: [1587010771000] }),
        ),
        redeemDate: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.metadata({ examples: ['2020-05-01'] }),
        ),
        startTime: v.pipe(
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
          v.metadata({ examples: [1587081600000] }),
        ),
        status: v.pipe(v.string(), v.metadata({ examples: ['HOLDING'] })),
        type: v.pipe(v.string(), v.metadata({ examples: ['CUSTOMIZED_FIXED'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSapiV1LendingPositionChanged = os
  .route({
    method: 'POST',
    path: '/sapi/v1/lending/positionChanged',
    tags: ['Savings'],
    summary: 'Change Fixed/Activity Position to Daily Position (USER_DATA)',
    description: '- PositionId is mandatory parameter for fixed position.\n\nWeight(IP): 1',
    successDescription: 'Purchase information',
  })
  .input(
    v.object({
      projectId: v.string(),
      lot: v.string(),
      positionId: v.optional(v.string()),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      dailyPurchaseId: v.pipe(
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
        v.metadata({ examples: [862290] }),
      ),
      success: v.boolean(),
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
        v.metadata({ examples: [1577233578000] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1MiningPubAlgoList = os
  .route({
    method: 'GET',
    path: '/sapi/v1/mining/pub/algoList',
    tags: ['Mining'],
    summary: 'Acquiring Algorithm (MARKET_DATA)',
    description: 'Weight(IP): 1',
    successDescription: 'Algorithm information',
  })
  .output(
    v.object({
      code: v.pipe(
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
      msg: v.pipe(v.string(), v.metadata({ examples: [''] })),
      data: v.array(
        v.object({
          algoName: v.pipe(v.string(), v.metadata({ examples: ['sha256'] })),
          algoId: v.pipe(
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
          poolIndex: v.pipe(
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
          unit: v.pipe(v.string(), v.metadata({ examples: ['h/s'] })),
        }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1MiningPubCoinList = os
  .route({
    method: 'GET',
    path: '/sapi/v1/mining/pub/coinList',
    tags: ['Mining'],
    summary: 'Acquiring CoinName (MARKET_DATA)',
    description: 'Weight(IP): 1',
    successDescription: 'Coin information',
  })
  .output(
    v.object({
      code: v.pipe(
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
      msg: v.pipe(v.string(), v.metadata({ examples: [''] })),
      data: v.array(
        v.object({
          coinName: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
          coinId: v.pipe(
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
          poolIndex: v.pipe(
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
          algoId: v.pipe(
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
          algoName: v.pipe(v.string(), v.metadata({ examples: ['sha256'] })),
        }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1MiningWorkerDetail = os
  .route({
    method: 'GET',
    path: '/sapi/v1/mining/worker/detail',
    tags: ['Mining'],
    summary: 'Request for Detail Miner List (USER_DATA)',
    description: 'Weight(IP): 5',
    successDescription: "List of workers' hashrates'",
  })
  .input(
    v.object({
      algo: v.string(),
      userName: v.string(),
      workerName: v.string(),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      code: v.pipe(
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
      msg: v.pipe(v.string(), v.metadata({ examples: [''] })),
      data: v.array(
        v.object({
          workerName: v.pipe(
            v.string(),
            v.description('Mining Account name'),
            v.metadata({ examples: ['bhdc1.16A10404B'] }),
          ),
          type: v.pipe(
            v.string(),
            v.description('Type of hourly hashrate'),
            v.metadata({ examples: ['H_hashrate'] }),
          ),
          hashrateDatas: v.array(
            v.object({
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
                v.metadata({ examples: [1587902400000] }),
              ),
              hashrate: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
              reject: v.pipe(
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
                v.description('Rejection Rate'),
                v.metadata({ examples: [0] }),
              ),
            }),
          ),
        }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1MiningWorkerList = os
  .route({
    method: 'GET',
    path: '/sapi/v1/mining/worker/list',
    tags: ['Mining'],
    summary: 'Request for Miner List (USER_DATA)',
    description: 'Weight(IP): 5',
    successDescription: 'List of workers',
  })
  .input(
    v.object({
      algo: v.string(),
      userName: v.string(),
      pageIndex: v.optional(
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
      sort: v.optional(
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
      sortColumn: v.optional(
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
      workerStatus: v.optional(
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
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      code: v.pipe(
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
      msg: v.pipe(v.string(), v.metadata({ examples: [''] })),
      data: v.object({
        workerDatas: v.array(
          v.object({
            workerId: v.pipe(v.string(), v.metadata({ examples: ['1420554439452400131'] })),
            workerName: v.pipe(v.string(), v.metadata({ examples: ['2X73'] })),
            status: v.pipe(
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
              v.description('Status：1 valid, 2 invalid, 3 no longer valid'),
              v.metadata({ examples: [3] }),
            ),
            hashRate: v.pipe(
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
              v.description('Real-time rate'),
              v.metadata({ examples: [0] }),
            ),
            dayHashRate: v.pipe(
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
              v.description('24H Hashrate'),
              v.metadata({ examples: [0] }),
            ),
            rejectRate: v.pipe(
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
              v.description('Real-time Rejection Rate'),
              v.metadata({ examples: [0] }),
            ),
            lastShareTime: v.pipe(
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
              v.description('Last submission time'),
              v.metadata({ examples: [1587712919000] }),
            ),
          }),
        ),
        totalNum: v.pipe(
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
          v.metadata({ examples: [18530] }),
        ),
        pageSize: v.pipe(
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
          v.metadata({ examples: [20] }),
        ),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1MiningPaymentList = os
  .route({
    method: 'GET',
    path: '/sapi/v1/mining/payment/list',
    tags: ['Mining'],
    summary: 'Earnings List (USER_DATA)',
    description: 'Weight(IP): 5',
    successDescription: 'List of earnings',
  })
  .input(
    v.object({
      algo: v.string(),
      userName: v.string(),
      coin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
      startDate: v.optional(v.string()),
      endDate: v.optional(v.string()),
      pageIndex: v.optional(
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
      pageSize: v.optional(v.string()),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      code: v.pipe(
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
      msg: v.pipe(v.string(), v.metadata({ examples: [''] })),
      data: v.object({
        accountProfits: v.array(
          v.object({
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
              v.description('Mining date'),
              v.metadata({ examples: [1586188800000] }),
            ),
            type: v.pipe(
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
              v.description(
                '0:Mining Wallet,5:Mining Address,7:Pool Savings,8:Transferred,31:Income Transfer ,32:Hashrate Resale-Mining Wallet 33:Hashrate Resale-Pool Savings',
              ),
              v.metadata({ examples: [31] }),
            ),
            hashTransfer: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Transferred Hashrate'),
              v.metadata({ examples: [null] }),
            ),
            transferAmount: v.pipe(
              v.number(),
              v.description('Transferred Income'),
              v.metadata({ examples: [null] }),
            ),
            dayHashRate: v.pipe(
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
              v.description('Daily Hashrate'),
              v.metadata({ examples: [129129903378244] }),
            ),
            profitAmount: v.pipe(
              v.number(),
              v.description('Earnings Amount'),
              v.metadata({ examples: [8.6083060304] }),
            ),
            coinName: v.pipe(
              v.string(),
              v.description('Coin Type'),
              v.metadata({ examples: ['BTC'] }),
            ),
            status: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description('Status：0:Unpaid, 1:Paying  2：Paid'),
              v.metadata({ examples: [2] }),
            ),
          }),
        ),
        totalNum: v.pipe(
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
          v.description('Total Rows'),
          v.metadata({ examples: [3] }),
        ),
        pageSize: v.pipe(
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
          v.description('Rows per page'),
          v.metadata({ examples: [20] }),
        ),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1MiningPaymentOther = os
  .route({
    method: 'GET',
    path: '/sapi/v1/mining/payment/other',
    tags: ['Mining'],
    summary: 'Extra Bonus List (USER_DATA)',
    description: 'Weight(IP): 5',
    successDescription: 'List of extra bonuses',
  })
  .input(
    v.object({
      algo: v.string(),
      userName: v.string(),
      coin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
      startDate: v.optional(v.string()),
      endDate: v.optional(v.string()),
      pageIndex: v.optional(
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
      pageSize: v.optional(v.string()),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      code: v.pipe(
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
      msg: v.pipe(v.string(), v.metadata({ examples: [''] })),
      data: v.object({
        otherProfits: v.array(
          v.object({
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
              v.description('Mining date'),
              v.metadata({ examples: [1607443200000] }),
            ),
            coinName: v.pipe(
              v.string(),
              v.description('Coin Name'),
              v.metadata({ examples: ['BTC'] }),
            ),
            type: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description(
                '1: Merged Mining, 2: Activity Bonus, 3:Rebate 4:Smart Pool 6:Income Transfer 7:Pool Savings',
              ),
              v.metadata({ examples: [4] }),
            ),
            profitAmount: v.pipe(v.number(), v.metadata({ examples: [0.0011859] })),
            status: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description('0:Unpaid, 1:Paying  2：Paid'),
              v.metadata({ examples: [2] }),
            ),
          }),
        ),
        totalNum: v.pipe(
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
          v.description('Total Rows'),
          v.metadata({ examples: [3] }),
        ),
        pageSize: v.pipe(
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
          v.description('Rows per page'),
          v.metadata({ examples: [20] }),
        ),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1MiningHashTransferConfigDetailsList = os
  .route({
    method: 'GET',
    path: '/sapi/v1/mining/hash-transfer/config/details/list',
    tags: ['Mining'],
    summary: 'Hashrate Resale List (USER_DATA)',
    description: 'Weight(IP): 5',
    successDescription: 'List of hashrate resales',
  })
  .input(
    v.object({
      pageIndex: v.optional(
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
      pageSize: v.optional(v.string()),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      code: v.pipe(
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
      msg: v.pipe(v.string(), v.metadata({ examples: [''] })),
      data: v.object({
        configDetails: v.array(
          v.object({
            configId: v.pipe(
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
              v.description('Mining ID'),
              v.metadata({ examples: [168] }),
            ),
            poolUsername: v.pipe(
              v.string(),
              v.description('Transfer out of subaccount'),
              v.metadata({ examples: ['123'] }),
            ),
            toPoolUsername: v.pipe(
              v.string(),
              v.description('Transfer into subaccount'),
              v.metadata({ examples: ['user1'] }),
            ),
            algoName: v.pipe(
              v.string(),
              v.description('Transfer algorithm'),
              v.metadata({ examples: ['Ethash'] }),
            ),
            hashRate: v.pipe(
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
              v.description('Transferred Hashrate quantity'),
              v.metadata({ examples: [5000000] }),
            ),
            startDay: v.pipe(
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
              v.description('Start date'),
              v.metadata({ examples: [20201210] }),
            ),
            endDay: v.pipe(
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
              v.description('End date'),
              v.metadata({ examples: [20210405] }),
            ),
            status: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description('0 Processing, 1：Cancelled, 2：Terminated '),
              v.metadata({ examples: [1] }),
            ),
          }),
        ),
        totalNum: v.pipe(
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
          v.metadata({ examples: [21] }),
        ),
        pageSize: v.pipe(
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
          v.metadata({ examples: [200] }),
        ),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1MiningHashTransferProfitDetails = os
  .route({
    method: 'GET',
    path: '/sapi/v1/mining/hash-transfer/profit/details',
    tags: ['Mining'],
    summary: 'Hashrate Resale Details (USER_DATA)',
    description: 'Weight(IP): 5',
    successDescription: 'List of hashrate resale details',
  })
  .input(
    v.object({
      configId: v.string(),
      userName: v.string(),
      pageIndex: v.optional(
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
      pageSize: v.optional(v.string()),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      code: v.pipe(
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
      msg: v.pipe(v.string(), v.metadata({ examples: [''] })),
      data: v.object({
        profitTransferDetails: v.array(
          v.object({
            poolUsername: v.pipe(
              v.string(),
              v.description('Transfer out of sub-account'),
              v.metadata({ examples: ['test4001'] }),
            ),
            toPoolUsername: v.pipe(
              v.string(),
              v.description('Transfer into subaccount'),
              v.metadata({ examples: ['pop'] }),
            ),
            algoName: v.pipe(
              v.string(),
              v.description('Transfer algorithm'),
              v.metadata({ examples: ['sha256'] }),
            ),
            hashRate: v.pipe(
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
              v.description('Transferred Hashrate quantity'),
              v.metadata({ examples: [200000000000] }),
            ),
            day: v.pipe(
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
              v.description('Transfer date'),
              v.metadata({ examples: [20201213] }),
            ),
            amount: v.pipe(
              v.number(),
              v.description('Transfer income'),
              v.metadata({ examples: [0.2256872] }),
            ),
            coinName: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
          }),
        ),
        totalNum: v.pipe(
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
          v.metadata({ examples: [8] }),
        ),
        pageSize: v.pipe(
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
          v.metadata({ examples: [200] }),
        ),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSapiV1MiningHashTransferConfig = os
  .route({
    method: 'POST',
    path: '/sapi/v1/mining/hash-transfer/config',
    tags: ['Mining'],
    summary: 'Hashrate Resale Request (USER_DATA)',
    description: 'Weight(IP): 5',
    successDescription: 'Mining Account Id',
  })
  .input(
    v.object({
      userName: v.string(),
      algo: v.string(),
      startDate: v.optional(v.string()),
      endDate: v.optional(v.string()),
      toPoolUser: v.string(),
      hashRate: v.string(),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      code: v.pipe(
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
      msg: v.pipe(v.string(), v.metadata({ examples: [''] })),
      data: v.pipe(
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
        v.description('Mining Account'),
        v.metadata({ examples: [171] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSapiV1MiningHashTransferConfigCancel = os
  .route({
    method: 'POST',
    path: '/sapi/v1/mining/hash-transfer/config/cancel',
    tags: ['Mining'],
    summary: 'Cancel Hashrate Resale configuration (USER_DATA)',
    description: 'Weight(IP): 5',
    successDescription: 'Success flag',
  })
  .input(
    v.object({
      configId: v.string(),
      userName: v.string(),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      code: v.pipe(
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
      msg: v.pipe(v.string(), v.metadata({ examples: [''] })),
      data: v.boolean(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1MiningStatisticsUserStatus = os
  .route({
    method: 'GET',
    path: '/sapi/v1/mining/statistics/user/status',
    tags: ['Mining'],
    summary: 'Statistic List (USER_DATA)',
    description: 'Weight(IP): 5',
    successDescription: 'Mining account statistics',
  })
  .input(
    v.object({
      algo: v.string(),
      userName: v.string(),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      code: v.pipe(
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
      msg: v.pipe(v.string(), v.metadata({ examples: [''] })),
      data: v.object({
        fifteenMinHashRate: v.pipe(
          v.string(),
          v.metadata({ examples: ['457835490067496409.00000000'] }),
        ),
        dayHashRate: v.pipe(v.string(), v.metadata({ examples: ['214289268068874127.65000000'] })),
        validNum: v.pipe(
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
        invalidNum: v.pipe(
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
          v.metadata({ examples: [17562] }),
        ),
        profitToday: v.object({
          BTC: v.pipe(v.string(), v.metadata({ examples: ['0.00314332'] })),
          BSV: v.pipe(v.string(), v.metadata({ examples: ['56.17055953'] })),
          BCH: v.pipe(v.string(), v.metadata({ examples: ['106.61586001'] })),
        }),
        profitYesterday: v.object({
          BTC: v.pipe(v.string(), v.metadata({ examples: ['0.00314332'] })),
          BSV: v.pipe(v.string(), v.metadata({ examples: ['56.17055953'] })),
          BCH: v.pipe(v.string(), v.metadata({ examples: ['106.61586001'] })),
        }),
        userName: v.pipe(v.string(), v.metadata({ examples: ['test'] })),
        unit: v.pipe(v.string(), v.metadata({ examples: ['h/s'] })),
        algo: v.pipe(v.string(), v.metadata({ examples: ['sha256'] })),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1MiningStatisticsUserList = os
  .route({
    method: 'GET',
    path: '/sapi/v1/mining/statistics/user/list',
    tags: ['Mining'],
    summary: 'Account List (USER_DATA)',
    description: 'Weight(IP): 5',
    successDescription: 'List of mining accounts',
  })
  .input(
    v.object({
      algo: v.string(),
      userName: v.string(),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      code: v.pipe(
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
      msg: v.pipe(v.string(), v.metadata({ examples: [''] })),
      data: v.array(
        v.object({
          type: v.pipe(v.string(), v.metadata({ examples: ['H_hashrate'] })),
          userName: v.pipe(v.string(), v.metadata({ examples: ['test'] })),
          list: v.array(
            v.object({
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
                v.metadata({ examples: [1585267200000] }),
              ),
              hashrate: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
              reject: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
            }),
          ),
        }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1MiningPaymentUid = os
  .route({
    method: 'GET',
    path: '/sapi/v1/mining/payment/uid',
    tags: ['Mining'],
    summary: 'Mining Account Earning (USER_DATA)',
    description: 'Weight(IP): 5',
    successDescription: 'Mining account earnings',
  })
  .input(
    v.object({
      algo: v.string(),
      startDate: v.optional(v.string()),
      endDate: v.optional(v.string()),
      pageIndex: v.optional(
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
      pageSize: v.optional(v.string()),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      code: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ examples: [0] }),
      ),
      msg: v.pipe(v.string(), v.metadata({ examples: [''] })),
      data: v.object({
        accountProfits: v.array(
          v.object({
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
              v.metadata({ examples: [1607443200000] }),
            ),
            coinName: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
            type: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description('0:Referral 1:Refund 2:Rebate'),
              v.metadata({ examples: [2] }),
            ),
            puid: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description('puid'),
              v.metadata({ examples: [59985472] }),
            ),
            subName: v.pipe(
              v.string(),
              v.description('Mining account'),
              v.metadata({ examples: ['vdvaghani'] }),
            ),
            amount: v.pipe(v.number(), v.metadata({ examples: [0.09186957] })),
          }),
        ),
        totalNum: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [3] }),
        ),
        pageSize: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [20] }),
        ),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1FuturesTransfer = os
  .route({
    method: 'GET',
    path: '/sapi/v1/futures/transfer',
    tags: ['Futures'],
    summary: 'Get Future Account Transaction History List (USER_DATA)',
    description: 'Weight(IP): 10',
    successDescription: 'Futures Transfer Query',
  })
  .input(
    v.object({
      asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
      startTime: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      endTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      current: v.optional(
        v.pipe(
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
          v.metadata({ examples: [1] }),
        ),
      ),
      size: v.optional(
        v.pipe(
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
          v.metadata({ examples: [100] }),
        ),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      rows: v.array(
        v.object({
          asset: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
          tranId: v.pipe(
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
            v.metadata({ examples: [100000001] }),
          ),
          amount: v.pipe(v.string(), v.metadata({ examples: ['40.84624400'] })),
          type: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
          timestamp: v.pipe(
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
            v.metadata({ examples: [1555056425000] }),
          ),
          status: v.pipe(
            v.string(),
            v.description(
              'one of PENDING (pending to execution), CONFIRMED (successfully transfered), FAILED (execution failed, nothing happened to your account);',
            ),
            v.metadata({ examples: ['CONFIRMED'] }),
          ),
        }),
      ),
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ examples: [1] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSapiV1FuturesTransfer = os
  .route({
    method: 'POST',
    path: '/sapi/v1/futures/transfer',
    tags: ['Futures'],
    summary: 'New Future Account Transfer (USER_DATA)',
    description: 'Execute transfer between spot account and futures account.\n\nWeight(IP): 1',
    successDescription: 'Futures Transfer',
  })
  .input(
    v.object({
      asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
      amount: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: ['1.01'] }),
      ),
      type: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      tranId: v.pipe(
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
        v.metadata({ examples: [100000001] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1FuturesHistDataLink = os
  .route({
    method: 'GET',
    path: '/sapi/v1/futures/histDataLink',
    tags: ['Futures'],
    summary: 'Get Future TickLevel Orderbook Historical Data Download Link (USER_DATA)',
    description: 'Weight(IP): 1',
    successDescription: 'data link',
  })
  .input(
    v.object({
      symbol: v.pipe(v.string(), v.metadata({ examples: ['BTCUSDT'] })),
      dataType: v.pipe(v.picklist(['T_DEPTH', 'S_DEPTH']), v.metadata({ examples: ['T_DEPTH'] })),
      startTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      endTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      data: v.array(
        v.object({
          day: v.pipe(v.string(), v.metadata({ examples: ['2023-06-30'] })),
          url: v.pipe(
            v.string(),
            v.metadata({
              examples: ['https://bin-prod-user-rebate-bucket.s3.ap-northeast-1.amazonaws.com/xxx'],
            }),
          ),
        }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSapiV1AlgoFuturesNewOrderVp = os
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
    v.object({
      symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
      side: v.pipe(v.picklist(['SELL', 'BUY']), v.metadata({ examples: ['SELL'] })),
      positionSide: v.optional(
        v.pipe(v.picklist(['BOTH', 'LONG', 'SHORT']), v.metadata({ examples: ['BOTH'] })),
      ),
      quantity: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      urgency: v.pipe(v.picklist(['LOW', 'MEDIUM', 'HIGH']), v.metadata({ examples: ['LOW'] })),
      clientAlgoId: v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['00358ce6a268403398bd34eaa36dffe7'] })),
      ),
      reduceOnly: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      limitPrice: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      clientAlgoId: v.pipe(
        v.string(),
        v.metadata({ examples: ['00358ce6a268403398bd34eaa36dffe7'] }),
      ),
      success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      code: v.pipe(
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
      msg: v.pipe(v.string(), v.metadata({ examples: ['OK'] })),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSapiV1AlgoFuturesNewOrderTwap = os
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
    v.object({
      symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
      side: v.pipe(v.picklist(['SELL', 'BUY']), v.metadata({ examples: ['SELL'] })),
      positionSide: v.optional(
        v.pipe(v.picklist(['BOTH', 'LONG', 'SHORT']), v.metadata({ examples: ['BOTH'] })),
      ),
      quantity: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      duration: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [300] }),
      ),
      clientAlgoId: v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['00358ce6a268403398bd34eaa36dffe7'] })),
      ),
      reduceOnly: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      limitPrice: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      clientAlgoId: v.pipe(
        v.string(),
        v.metadata({ examples: ['00358ce6a268403398bd34eaa36dffe7'] }),
      ),
      success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      code: v.pipe(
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
      msg: v.pipe(v.string(), v.metadata({ examples: ['OK'] })),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSapiV1AlgoFuturesOrder = os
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
    v.object({
      algoId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      algoId: v.pipe(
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
        v.metadata({ examples: [14511] }),
      ),
      success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      code: v.pipe(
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
      msg: v.pipe(v.string(), v.metadata({ examples: ['OK'] })),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1AlgoFuturesOpenOrders = os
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
    v.object({
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ examples: [1] }),
      ),
      orders: v.optional(
        v.array(
          v.object({
            algoId: v.pipe(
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
              v.metadata({ examples: [14517] }),
            ),
            symbol: v.pipe(v.string(), v.metadata({ examples: ['ETHUSDT'] })),
            side: v.pipe(v.string(), v.metadata({ examples: ['SELL'] })),
            positionSide: v.pipe(v.string(), v.metadata({ examples: ['SHORT'] })),
            totalQty: v.pipe(v.string(), v.metadata({ examples: ['5.00'] })),
            executedQty: v.pipe(v.string(), v.metadata({ examples: ['0.000'] })),
            executedAmt: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
            avgPrice: v.pipe(v.string(), v.metadata({ examples: ['0.00'] })),
            clientAlgoId: v.pipe(
              v.string(),
              v.metadata({ examples: ['d7096549481642f8a0bb69e9e2e31f2e'] }),
            ),
            bookTime: v.pipe(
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
              v.metadata({ examples: [1649756817004] }),
            ),
            endTime: v.pipe(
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
            algoStatus: v.pipe(v.string(), v.metadata({ examples: ['WORKING'] })),
            algoType: v.pipe(v.string(), v.metadata({ examples: ['VP'] })),
            urgency: v.pipe(v.string(), v.metadata({ examples: ['LOW'] })),
          }),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1AlgoFuturesHistoricalOrders = os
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
    v.object({
      symbol: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] }))),
      side: v.optional(v.pipe(v.picklist(['SELL', 'BUY']), v.metadata({ examples: ['SELL'] }))),
      startTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      endTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      page: v.optional(
        v.pipe(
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
          v.metadata({ examples: [1] }),
        ),
      ),
      pageSize: v.optional(v.string()),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ examples: [1] }),
      ),
      orders: v.array(
        v.object({
          algoId: v.pipe(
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
            v.metadata({ examples: [14517] }),
          ),
          symbol: v.pipe(v.string(), v.metadata({ examples: ['ETHUSDT'] })),
          side: v.pipe(v.string(), v.metadata({ examples: ['SELL'] })),
          positionSide: v.pipe(v.string(), v.metadata({ examples: ['SHORT'] })),
          totalQty: v.pipe(v.string(), v.metadata({ examples: ['5.00'] })),
          executedQty: v.pipe(v.string(), v.metadata({ examples: ['0.000'] })),
          executedAmt: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
          avgPrice: v.pipe(v.string(), v.metadata({ examples: ['0.00'] })),
          clientAlgoId: v.pipe(
            v.string(),
            v.metadata({ examples: ['d7096549481642f8a0bb69e9e2e31f2e'] }),
          ),
          bookTime: v.pipe(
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
            v.metadata({ examples: [1649756817004] }),
          ),
          endTime: v.pipe(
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
            v.metadata({ examples: [1649757088101] }),
          ),
          algoStatus: v.pipe(v.string(), v.metadata({ examples: ['WORKING'] })),
          algoType: v.pipe(v.string(), v.metadata({ examples: ['VP'] })),
          urgency: v.pipe(v.string(), v.metadata({ examples: ['LOW'] })),
        }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1AlgoFuturesSubOrders = os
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
    v.object({
      algoId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      page: v.optional(
        v.pipe(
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
          v.metadata({ examples: [1] }),
        ),
      ),
      pageSize: v.optional(v.string()),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ examples: [1] }),
      ),
      executedQty: v.pipe(v.string(), v.metadata({ examples: ['1.000'] })),
      executedAmt: v.pipe(v.string(), v.metadata({ examples: ['3229.44000000'] })),
      subOrders: v.array(
        v.object({
          algoId: v.pipe(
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
            v.metadata({ examples: [13723] }),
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
            v.metadata({ examples: [8389765519993909000] }),
          ),
          orderStatus: v.pipe(v.string(), v.metadata({ examples: ['FILLED'] })),
          executedQty: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1.000'] }))),
          executedAmt: v.pipe(v.string(), v.metadata({ examples: ['3229.44000000'] })),
          feeAmt: v.pipe(v.string(), v.metadata({ examples: ['-1.61471999'] })),
          feeAsset: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
          bookTime: v.pipe(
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
            v.metadata({ examples: [1649756817004] }),
          ),
          avgPrice: v.pipe(v.string(), v.metadata({ examples: ['3229.44'] })),
          side: v.pipe(v.string(), v.metadata({ examples: ['SELL'] })),
          symbol: v.pipe(v.string(), v.metadata({ examples: ['ETHUSDT'] })),
          subId: v.pipe(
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
          timeInForce: v.pipe(v.string(), v.metadata({ examples: ['IMMEDIATE_OR_CANCEL'] })),
          origQty: v.pipe(v.string(), v.metadata({ examples: ['1.000'] })),
        }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSapiV1AlgoSpotNewOrderTwap = os
  .route({
    method: 'POST',
    path: '/sapi/v1/algo/spot/newOrderTwap',
    tags: ['Spot Algo'],
    summary: 'Time-Weighted Average Price (Twap) New Order',
    description: 'Place a new spot TWAP order with Algo service.\n\nWeight(UID): 3000',
    successDescription: 'twap order response',
  })
  .input(
    v.object({
      symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
      side: v.pipe(v.picklist(['SELL', 'BUY']), v.metadata({ examples: ['SELL'] })),
      quantity: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
      duration: v.pipe(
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
        v.metadata({ examples: [300] }),
      ),
      clientAlgoId: v.optional(v.string()),
      limitPrice: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({
            type: 'number',
            minimum: -3.4028234663852886e38,
            maximum: 3.4028234663852886e38,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      clientAlgoId: v.pipe(
        v.string(),
        v.metadata({ examples: ['65ce1630101a480b85915d7e11fd5078'] }),
      ),
      success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      msg: v.pipe(v.string(), v.metadata({ examples: ['OK'] })),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSapiV1AlgoSpotOrder = os
  .route({
    method: 'DELETE',
    path: '/sapi/v1/algo/spot/order',
    tags: ['Spot Algo'],
    summary: 'Cancel Algo Order',
    description: 'Cancel an open TWAP order\n\nWeight(IP): 1',
    successDescription: 'Cancelled twap order response',
  })
  .input(
    v.object({
      algoId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [1] }),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      algoId: v.pipe(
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
        v.metadata({ examples: [14511] }),
      ),
      success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      msg: v.pipe(v.string(), v.metadata({ examples: ['OK'] })),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1AlgoSpotOpenOrders = os
  .route({
    method: 'GET',
    path: '/sapi/v1/algo/spot/openOrders',
    tags: ['Spot Algo'],
    summary: 'Query Current Algo Open Orders',
    description: 'Get all open SPOT TWAP orders\n\nWeight(IP): 1',
    successDescription: 'twap open orders',
  })
  .input(
    v.object({
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      total: v.pipe(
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
      orders: v.array(
        v.object({
          algoId: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [14517] })),
          symbol: v.pipe(v.string(), v.metadata({ examples: ['ETHUSDT'] })),
          side: v.pipe(v.string(), v.metadata({ examples: ['SELL'] })),
          totalQty: v.pipe(v.string(), v.metadata({ examples: ['5.000'] })),
          executedQty: v.pipe(v.string(), v.metadata({ examples: ['0.000'] })),
          executedAmt: v.pipe(v.string(), v.metadata({ examples: ['0.000'] })),
          avgPrice: v.pipe(v.string(), v.metadata({ examples: ['0.00'] })),
          clientAlgoId: v.pipe(
            v.string(),
            v.metadata({ examples: ['d7096549481642f8a0bb69e9e2e31f2e'] }),
          ),
          bookTime: v.pipe(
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
            v.metadata({ examples: [1649756817004] }),
          ),
          endTime: v.pipe(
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
            v.metadata({ examples: [1649756817004] }),
          ),
          algoStatus: v.pipe(v.string(), v.metadata({ examples: ['WORKING'] })),
          algoType: v.pipe(v.string(), v.metadata({ examples: ['TWAP'] })),
          urgency: v.pipe(v.string(), v.metadata({ examples: ['LOW'] })),
        }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1AlgoSpotHistoricalOrders = os
  .route({
    method: 'GET',
    path: '/sapi/v1/algo/spot/historicalOrders',
    tags: ['Spot Algo'],
    summary: 'Query Historical Algo Orders',
    description: 'Get all historical SPOT TWAP orders\n\nWeight(IP): 1',
    successDescription: 'twap historical orders',
  })
  .input(
    v.object({
      symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
      side: v.pipe(v.picklist(['SELL', 'BUY']), v.metadata({ examples: ['SELL'] })),
      startTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      endTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      page: v.optional(
        v.pipe(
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
          v.metadata({ examples: [1] }),
        ),
      ),
      pageSize: v.optional(v.string()),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      total: v.pipe(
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
      orders: v.array(
        v.object({
          algoId: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [14517] })),
          symbol: v.pipe(v.string(), v.metadata({ examples: ['ETHUSDT'] })),
          side: v.pipe(v.string(), v.metadata({ examples: ['SELL'] })),
          totalQty: v.pipe(v.string(), v.metadata({ examples: ['5.000'] })),
          executedQty: v.pipe(v.string(), v.metadata({ examples: ['0.000'] })),
          executedAmt: v.pipe(v.string(), v.metadata({ examples: ['0.000'] })),
          avgPrice: v.pipe(v.string(), v.metadata({ examples: ['0.00'] })),
          clientAlgoId: v.pipe(
            v.string(),
            v.metadata({ examples: ['d7096549481642f8a0bb69e9e2e31f2e'] }),
          ),
          bookTime: v.pipe(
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
            v.metadata({ examples: [1649756817004] }),
          ),
          endTime: v.pipe(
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
            v.metadata({ examples: [1649756817004] }),
          ),
          algoStatus: v.pipe(v.string(), v.metadata({ examples: ['WORKING'] })),
          algoType: v.pipe(v.string(), v.metadata({ examples: ['VP'] })),
          urgency: v.pipe(v.string(), v.metadata({ examples: ['LOW'] })),
        }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1AlgoSpotSubOrders = os
  .route({
    method: 'GET',
    path: '/sapi/v1/algo/spot/subOrders',
    tags: ['Spot Algo'],
    summary: 'Query Sub Orders',
    description: 'Get respective sub orders for a specified algoId\n\nWeight(IP): 1',
    successDescription: 'twap sub orders',
  })
  .input(
    v.object({
      algoId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      page: v.optional(
        v.pipe(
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
          v.metadata({ examples: [1] }),
        ),
      ),
      pageSize: v.optional(v.string()),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      total: v.pipe(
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
      executedQty: v.pipe(v.string(), v.metadata({ examples: ['1.000'] })),
      executedAmt: v.pipe(v.string(), v.metadata({ examples: ['3229.44000000'] })),
      subOrders: v.array(
        v.object({
          algoId: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [14517] })),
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
            v.metadata({ examples: [8389765519993909000] }),
          ),
          orderStatus: v.pipe(v.string(), v.metadata({ examples: ['FILLED'] })),
          executedQty: v.pipe(v.string(), v.metadata({ examples: ['0.000'] })),
          executedAmt: v.pipe(v.string(), v.metadata({ examples: ['0.000'] })),
          feeAmt: v.pipe(v.string(), v.metadata({ examples: ['-1.61471999'] })),
          feeAsset: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
          bookTime: v.pipe(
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
            v.metadata({ examples: [1649319001964] }),
          ),
          avgPrice: v.pipe(v.string(), v.metadata({ examples: ['3229.44'] })),
          side: v.pipe(v.string(), v.metadata({ examples: ['SELL'] })),
          symbol: v.pipe(v.string(), v.metadata({ examples: ['ETHUSDT'] })),
          subId: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          timeInForce: v.pipe(v.string(), v.metadata({ examples: ['IMMEDIATE_OR_CANCEL'] })),
          origQty: v.pipe(v.string(), v.metadata({ examples: ['1.000'] })),
        }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1PortfolioAccount = os
  .route({
    method: 'GET',
    path: '/sapi/v1/portfolio/account',
    tags: ['Portfolio Margin'],
    summary: 'Portfolio Margin Account (USER_DATA)',
    description: "Get the account info\n\n'Weight(IP): 1'",
    successDescription: 'Portfolio account.',
  })
  .input(
    v.object({
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      uniMMR: v.pipe(
        v.string(),
        v.description('Classic Portfolio margin account maintenance margin rate'),
        v.metadata({ examples: ['1.87987800'] }),
      ),
      accountEquity: v.pipe(
        v.string(),
        v.description('Account equity, unit is USD'),
        v.metadata({ examples: ['122607.35137903'] }),
      ),
      actualEquity: v.pipe(
        v.string(),
        v.description('Actual equity, unit is USD'),
        v.metadata({ examples: ['142607.35137903'] }),
      ),
      accountMaintMargin: v.pipe(
        v.string(),
        v.description('Classic Portfolio margin account maintenance margin, unit is USD'),
        v.metadata({ examples: ['23.72469206'] }),
      ),
      accountStatus: v.pipe(
        v.string(),
        v.description(
          'Classic Portfolio margin account status:"NORMAL", "MARGIN_CALL", "SUPPLY_MARGIN", "REDUCE_ONLY", "ACTIVE_LIQUIDATION", "FORCE_LIQUIDATION", "BANKRUPTED"',
        ),
        v.metadata({ examples: ['NORMAL'] }),
      ),
      accountType: v.pipe(
        v.string(),
        v.description('PM_1 for classic PM, PM_2 for PM'),
        v.metadata({ examples: ['PM_1'] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1PortfolioCollateralRate = os
  .route({
    method: 'GET',
    path: '/sapi/v1/portfolio/collateralRate',
    tags: ['Portfolio Margin'],
    summary: 'Portfolio Margin Collateral Rate (MARKET_DATA)',
    description: 'Portfolio Margin Collateral Rate.\n\nWeight(IP): 50',
    successDescription: 'Portfolio Margin Collateral Rate.',
  })
  .output(
    v.array(
      v.object({
        asset: v.pipe(v.string(), v.metadata({ examples: ['USDC'] })),
        collateralRate: v.pipe(v.string(), v.metadata({ examples: ['1.0000'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV2PortfolioCollateralRate = os
  .route({
    method: 'GET',
    path: '/sapi/v2/portfolio/collateralRate',
    tags: ['Portfolio Margin'],
    summary: 'Portfolio Margin Pro Tiered Collateral Rate(USER_DATA)',
    description: 'Portfolio Margin PRO Tiered Collateral Rate\n\nWeight(IP): 50',
    successDescription: 'Portfolio Margin Collateral Rate.',
  })
  .input(
    v.object({
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
        asset: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
        collateralInfo: v.array(
          v.object({
            tierFloor: v.pipe(v.string(), v.metadata({ examples: ['0.0000'] })),
            tierCap: v.pipe(v.string(), v.metadata({ examples: ['1000.0000'] })),
            collateralRate: v.pipe(v.string(), v.metadata({ examples: ['1.0000'] })),
          }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1PortfolioPmLoan = os
  .route({
    method: 'GET',
    path: '/sapi/v1/portfolio/pmLoan',
    tags: ['Portfolio Margin'],
    summary: 'Portfolio Margin Bankruptcy Loan Amount (USER_DATA)',
    description: 'Query Portfolio Margin Bankruptcy Loan Amount.\n\nWeight(UID): 500',
    successDescription: 'Portfolio Margin Bankruptcy Loan Amount.',
  })
  .input(
    v.object({
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      asset: v.pipe(v.string(), v.metadata({ examples: ['BUSD'] })),
      amount: v.pipe(v.string(), v.metadata({ examples: ['579.45'] })),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSapiV1PortfolioRepay = os
  .route({
    method: 'POST',
    path: '/sapi/v1/portfolio/repay',
    tags: ['Portfolio Margin'],
    summary: 'Portfolio Margin Bankruptcy Loan Repay (USER_DATA)',
    description: 'Repay Portfolio Margin Bankruptcy Loan.\n\nWeight(UID): 3000',
    successDescription: 'Transaction.',
  })
  .input(
    v.object({
      from: v.optional(v.pipe(v.string(), v.metadata({ examples: ['SPOT'] }))),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      tranId: v.pipe(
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
        v.metadata({ examples: [58203331886213500] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1PortfolioInterestHistory = os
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
    v.object({
      asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
      startTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      endTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      size: v.optional(
        v.pipe(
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
          v.metadata({ examples: [100] }),
        ),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
        asset: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
        interest: v.pipe(v.string(), v.metadata({ examples: ['24.4440'] })),
        interestAccruedTime: v.pipe(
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
          v.metadata({ examples: [1672801339253] }),
        ),
        interestRate: v.pipe(v.string(), v.metadata({ examples: ['0.0001164'] })),
        principal: v.pipe(v.string(), v.metadata({ examples: ['210000'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1PortfolioAssetIndexPrice = os
  .route({
    method: 'GET',
    path: '/sapi/v1/portfolio/asset-index-price',
    tags: ['Portfolio Margin'],
    summary: 'Query Portfolio Margin Asset Index Price (MARKET_DATA)',
    description:
      'Query Portfolio Margin Asset Index Price\n\nWeight(IP):\n- 1 if send asset\n- 50 if not send asset',
    successDescription: 'asset price index',
  })
  .input(v.object({ asset: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BTC'] }))) }))
  .output(
    v.array(
      v.object({
        asset: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
        assetIndexPrice: v.pipe(v.string(), v.metadata({ examples: ['28251.9136906'] })),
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
          v.metadata({ examples: [1683518338121] }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSapiV1PortfolioAutoCollection = os
  .route({
    method: 'POST',
    path: '/sapi/v1/portfolio/auto-collection',
    tags: ['Portfolio Margin'],
    summary: 'Fund Auto-collection (USER_DATA)',
    description: 'Transfers all assets from Futures Account to Margin account\n\nWeight(IP): 1500',
    successDescription: 'Result',
  })
  .input(
    v.object({
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(v.object({ msg: v.pipe(v.string(), v.metadata({ examples: ['success'] })) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSapiV1PortfolioBnbTransfer = os
  .route({
    method: 'POST',
    path: '/sapi/v1/portfolio/bnb-transfer',
    tags: ['Portfolio Margin'],
    summary: 'BNB Transfer (USER_DATA)',
    description: 'BNB transfer can be between Margin Account and USDM Account\n\nWeight(IP): 1500',
    successDescription: 'Result',
  })
  .input(
    v.object({
      transferSide: v.pipe(v.picklist(['TO_UM', 'FROM_UM']), v.metadata({ examples: ['TO_UM'] })),
      amount: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: ['1.01'] }),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      tranId: v.pipe(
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
        v.metadata({ examples: [100000001] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1PortfolioRepayFuturesSwitch = os
  .route({
    method: 'GET',
    path: '/sapi/v1/portfolio/repay-futures-switch',
    tags: ['Portfolio Margin'],
    summary: 'Get Auto-repay-futures Status (USER_DATA)',
    description: 'Query Auto-repay-futures Status\n\nWeight(IP): 30',
    successDescription: 'Result',
  })
  .input(
    v.object({
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(v.object({ autoRepay: v.pipe(v.boolean(), v.metadata({ examples: [true] })) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSapiV1PortfolioRepayFuturesSwitch = os
  .route({
    method: 'POST',
    path: '/sapi/v1/portfolio/repay-futures-switch',
    tags: ['Portfolio Margin'],
    summary: 'Change Auto-repay-futures Status (USER_DATA)',
    description: 'Change Auto-repay-futures Status\n\nWeight(IP): 1500',
    successDescription: 'Result',
  })
  .input(
    v.object({
      autoRepay: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [true] }),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(v.object({ msg: v.pipe(v.string(), v.metadata({ examples: ['success'] })) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSapiV1PortfolioRepayFuturesNegativeBalance = os
  .route({
    method: 'POST',
    path: '/sapi/v1/portfolio/repay-futures-negative-balance',
    tags: ['Portfolio Margin'],
    summary: 'Repay futures Negative Balance (USER_DATA)',
    description: 'Repay futures Negative Balance\n\nWeight(IP): 1500',
    successDescription: 'Result',
  })
  .input(
    v.object({
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(v.object({ msg: v.pipe(v.string(), v.metadata({ examples: ['success'] })) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1PortfolioMarginAssetLeverage = os
  .route({
    method: 'GET',
    path: '/sapi/v1/portfolio/margin-asset-leverage',
    tags: ['Portfolio Margin'],
    summary: 'Get Portfolio Margin Asset Leverage (USER_DATA)',
    description: 'Weight(IP): 50',
    successDescription: 'Classic Portfolio Margin Collateral Rate',
  })
  .output(
    v.array(
      v.partial(
        v.object({
          asset: v.pipe(v.string(), v.metadata({ examples: ['USDC'] })),
          collateralRate: v.pipe(v.string(), v.metadata({ examples: ['1.0000'] })),
        }),
      ),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSapiV1PortfolioAssetCollection = os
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
    v.object({
      asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(v.object({ msg: v.pipe(v.string(), v.metadata({ examples: ['success'] })) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1BlvtTokenInfo = os
  .route({
    method: 'GET',
    path: '/sapi/v1/blvt/tokenInfo',
    tags: ['BLVT'],
    summary: 'BLVT Info (MARKET_DATA)',
    description: 'Weight(IP): 1',
    successDescription: 'List of token information',
  })
  .input(v.object({ tokenName: v.optional(v.string()) }))
  .output(
    v.array(
      v.object({
        tokenName: v.pipe(v.string(), v.metadata({ examples: ['BTCDOWN'] })),
        description: v.pipe(v.string(), v.metadata({ examples: ['3X Short Bitcoin Token'] })),
        underlying: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
        tokenIssued: v.pipe(v.string(), v.metadata({ examples: ['717953.95'] })),
        basket: v.pipe(v.string(), v.metadata({ examples: ['-821.474 BTCUSDT Futures'] })),
        currentBaskets: v.array(
          v.object({
            symbol: v.pipe(v.string(), v.metadata({ examples: ['BTCUSDT'] })),
            amount: v.pipe(v.string(), v.metadata({ examples: ['-1183.984'] })),
            notionalValue: v.pipe(v.string(), v.metadata({ examples: ['-22871089.96704'] })),
          }),
        ),
        nav: v.pipe(v.string(), v.metadata({ examples: ['4.79'] })),
        realLeverage: v.pipe(v.string(), v.metadata({ examples: ['-2.316'] })),
        fundingRate: v.pipe(v.string(), v.metadata({ examples: ['0.001020'] })),
        dailyManagementFee: v.pipe(v.string(), v.metadata({ examples: ['0.0001'] })),
        purchaseFeePct: v.pipe(v.string(), v.metadata({ examples: ['0.0010'] })),
        dailyPurchaseLimit: v.pipe(v.string(), v.metadata({ examples: ['100000.00'] })),
        redeemFeePct: v.pipe(v.string(), v.metadata({ examples: ['0.0010'] })),
        dailyRedeemLimit: v.pipe(v.string(), v.metadata({ examples: ['1000000.00'] })),
        timestamp: v.pipe(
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
          v.metadata({ examples: [1583127900000] }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSapiV1BlvtSubscribe = os
  .route({
    method: 'POST',
    path: '/sapi/v1/blvt/subscribe',
    tags: ['BLVT'],
    summary: 'Subscribe BLVT (USER_DATA)',
    description: 'Weight(IP): 1',
    successDescription: 'Subscription Info',
  })
  .input(
    v.object({
      tokenName: v.string(),
      cost: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      id: v.pipe(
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
        v.metadata({ examples: [123] }),
      ),
      status: v.pipe(
        v.string(),
        v.description('S, P, and F for "success", "pending", and "failure"'),
        v.metadata({ examples: ['S'] }),
      ),
      tokenName: v.pipe(v.string(), v.metadata({ examples: ['LINKUP'] })),
      amount: v.pipe(
        v.string(),
        v.description('subscribed token amount'),
        v.metadata({ examples: ['0.9559090500'] }),
      ),
      cost: v.pipe(
        v.string(),
        v.description('subscription cost in usdt'),
        v.metadata({ examples: ['9.99999995'] }),
      ),
      timestamp: v.pipe(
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
        v.metadata({ examples: [1600249972899] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1BlvtSubscribeRecord = os
  .route({
    method: 'GET',
    path: '/sapi/v1/blvt/subscribe/record',
    tags: ['BLVT'],
    summary: 'Query Subscription Record (USER_DATA)',
    description: '- Only the data of the latest 90 days is available\n\nWeight(IP): 1',
    successDescription: 'List of subscription record',
  })
  .input(
    v.object({
      tokenName: v.optional(v.string()),
      id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      startTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      endTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      limit: v.optional(
        v.pipe(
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
          v.metadata({ examples: [5] }),
        ),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      id: v.pipe(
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
      tokenName: v.pipe(v.string(), v.metadata({ examples: ['LINKUP'] })),
      amount: v.pipe(
        v.string(),
        v.description('Subscription amount'),
        v.metadata({ examples: ['0.54216292'] }),
      ),
      nav: v.pipe(
        v.string(),
        v.description('NAV price of subscription'),
        v.metadata({ examples: ['18.42621386'] }),
      ),
      fee: v.pipe(
        v.string(),
        v.description('Subscription fee in usdt'),
        v.metadata({ examples: ['0.00999000'] }),
      ),
      totalCharge: v.pipe(
        v.string(),
        v.description('Subscription cost in usdt'),
        v.metadata({ examples: ['9.99999991'] }),
      ),
      timestamp: v.pipe(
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
        v.metadata({ examples: [1599127217916] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSapiV1BlvtRedeem = os
  .route({
    method: 'POST',
    path: '/sapi/v1/blvt/redeem',
    tags: ['BLVT'],
    summary: 'Redeem BLVT (USER_DATA)',
    description: 'Weight(IP): 1',
    successDescription: 'Redemption record',
  })
  .input(
    v.object({
      tokenName: v.string(),
      amount: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: ['1.01'] }),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      id: v.pipe(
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
        v.metadata({ examples: [123] }),
      ),
      status: v.pipe(
        v.string(),
        v.description('S, P, and F for "success", "pending", and "failure"'),
        v.metadata({ examples: ['S'] }),
      ),
      tokenName: v.pipe(v.string(), v.metadata({ examples: ['LINKUP'] })),
      redeemAmount: v.pipe(
        v.string(),
        v.description('Redemption token amount'),
        v.metadata({ examples: ['0.95590905'] }),
      ),
      amount: v.pipe(
        v.string(),
        v.description('Redemption value in usdt'),
        v.metadata({ examples: ['10.05022099'] }),
      ),
      timestamp: v.pipe(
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
        v.metadata({ examples: [1600250279614] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1BlvtRedeemRecord = os
  .route({
    method: 'GET',
    path: '/sapi/v1/blvt/redeem/record',
    tags: ['BLVT'],
    summary: 'Redemption Record (USER_DATA)',
    description: '- Only the data of the latest 90 days is available\n\nWeight(IP): 1',
    successDescription: 'List of redemption record',
  })
  .input(
    v.object({
      tokenName: v.optional(v.string()),
      id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      startTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      endTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      limit: v.optional(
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
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
        id: v.pipe(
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
        tokenName: v.pipe(v.string(), v.metadata({ examples: ['LINKUP'] })),
        amount: v.pipe(
          v.string(),
          v.description('Redemption amount'),
          v.metadata({ examples: ['0.54216292'] }),
        ),
        nav: v.pipe(
          v.string(),
          v.description('NAV of redemption'),
          v.metadata({ examples: ['18.36345064'] }),
        ),
        fee: v.pipe(
          v.string(),
          v.description('Reemption fee'),
          v.metadata({ examples: ['0.00995598'] }),
        ),
        netProceed: v.pipe(
          v.string(),
          v.description('Net redemption value in usdt'),
          v.metadata({ examples: ['9.94602604'] }),
        ),
        timestamp: v.pipe(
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
          v.metadata({ examples: [1599128003050] }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1BlvtUserLimit = os
  .route({
    method: 'GET',
    path: '/sapi/v1/blvt/userLimit',
    tags: ['BLVT'],
    summary: 'BLVT User Limit Info (USER_DATA)',
    description: 'Weight(IP): 1',
    successDescription: 'List of token limits',
  })
  .input(
    v.object({
      tokenName: v.optional(v.string()),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
        tokenName: v.pipe(v.string(), v.metadata({ examples: ['LINKUP'] })),
        userDailyTotalPurchaseLimit: v.pipe(
          v.string(),
          v.description('USDT'),
          v.metadata({ examples: ['1000'] }),
        ),
        userDailyTotalRedeemLimit: v.pipe(
          v.string(),
          v.description('USDT'),
          v.metadata({ examples: ['1000'] }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1C2cOrderMatchListUserOrderHistory = os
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
    v.object({
      tradeType: v.picklist(['BUY', 'SELL']),
      startTimestamp: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      endTimestamp: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      page: v.optional(
        v.pipe(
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
          v.metadata({ examples: [1] }),
        ),
      ),
      rows: v.optional(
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
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      code: v.pipe(v.string(), v.metadata({ examples: ['000000'] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['success'] })),
      data: v.array(
        v.object({
          orderNumber: v.pipe(v.string(), v.metadata({ examples: ['20219644646554779648'] })),
          advNo: v.pipe(v.string(), v.metadata({ examples: ['11218246497340923904'] })),
          tradeType: v.pipe(v.string(), v.metadata({ examples: ['SELL'] })),
          asset: v.pipe(v.string(), v.metadata({ examples: ['BUSD'] })),
          fiat: v.pipe(v.string(), v.metadata({ examples: ['CNY'] })),
          fiatSymbol: v.pipe(v.string(), v.metadata({ examples: ['￥'] })),
          amount: v.pipe(
            v.string(),
            v.description('Quantity (in Crypto)'),
            v.metadata({ examples: ['5000.00000000'] }),
          ),
          totalPrice: v.pipe(v.string(), v.metadata({ examples: ['33400.00000000'] })),
          unitPrice: v.pipe(
            v.string(),
            v.description('Unit Price (in Fiat)'),
            v.metadata({ examples: ['6.68'] }),
          ),
          orderStatus: v.pipe(
            v.string(),
            v.description(
              'PENDING, TRADING, BUYER_PAYED, DISTRIBUTING, COMPLETED, IN_APPEAL, CANCELLED, CANCELLED_BY_SYSTEM',
            ),
            v.metadata({ examples: ['COMPLETED'] }),
          ),
          createTime: v.pipe(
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
            v.metadata({ examples: [1619361369000] }),
          ),
          commission: v.pipe(
            v.string(),
            v.description('Transaction Fee (in Crypto)'),
            v.metadata({ examples: ['0'] }),
          ),
          counterPartNickName: v.pipe(v.string(), v.metadata({ examples: ['ab***'] })),
          advertisementRole: v.pipe(v.string(), v.metadata({ examples: ['TAKER'] })),
        }),
      ),
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ examples: [1] }),
      ),
      success: v.boolean(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1LoanVipOngoingOrders = os
  .route({
    method: 'GET',
    path: '/sapi/v1/loan/vip/ongoing/orders',
    tags: ['VIP Loans'],
    summary: 'Get VIP Loan Ongoing Orders (USER_DATA)',
    description: 'VIP loan is available for VIP users only.\n\nWeight(IP): 400',
    successDescription: 'Ongoing VIP Loan Orders',
  })
  .input(
    v.object({
      orderId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      collateralAccountId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      loanCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BUSD'] }))),
      collateralCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
      current: v.optional(
        v.pipe(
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
          v.metadata({ examples: [1] }),
        ),
      ),
      limit: v.optional(
        v.pipe(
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
          v.metadata({ examples: [10] }),
        ),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      rows: v.array(
        v.object({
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
            v.metadata({ examples: [100000001] }),
          ),
          loanCoin: v.pipe(v.string(), v.metadata({ examples: ['BUSD'] })),
          totalDebt: v.pipe(v.string(), v.metadata({ examples: ['10000'] })),
          residualInterest: v.pipe(v.string(), v.metadata({ examples: ['10.27687923'] })),
          collateralAccountId: v.pipe(v.string(), v.metadata({ examples: ['12345678, 23456789'] })),
          collateralCoin: v.pipe(v.string(), v.metadata({ examples: ['BNB,BTC,ETH'] })),
          collateralValue: v.pipe(
            v.string(),
            v.description('locked collateral value shown in USD value'),
            v.metadata({ examples: ['25000.27565492'] }),
          ),
          totalCollateralValueAfterHaircut: v.optional(
            v.pipe(v.string(), v.metadata({ examples: ['25000.27565492'] })),
          ),
          lockedCollateralValue: v.optional(
            v.pipe(v.string(), v.metadata({ examples: ['25000.27565492'] })),
          ),
          currentLTV: v.pipe(v.string(), v.metadata({ examples: ['0.57'] })),
          expirationTime: v.pipe(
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
            v.metadata({ examples: [1575018510000] }),
          ),
          loanDate: v.pipe(v.string(), v.metadata({ examples: ['1676851200000'] })),
          loanRate: v.pipe(v.string(), v.metadata({ examples: ['0.0123'] })),
          loanTerm: v.pipe(v.string(), v.metadata({ examples: ['30days'] })),
        }),
      ),
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ examples: [1] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSapiV1LoanVipRepay = os
  .route({
    method: 'POST',
    path: '/sapi/v1/loan/vip/repay',
    tags: ['VIP Loans'],
    summary: 'VIP Loan Repay (TRADE)',
    description: 'VIP loan is available for VIP users only.\n\nWeight(UID): 6000',
    successDescription: 'VIP Loan Repayment',
  })
  .input(
    v.object({
      orderId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      amount: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: ['1.01'] }),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      loanCoin: v.pipe(v.string(), v.metadata({ examples: ['BUSD'] })),
      repayAmount: v.pipe(v.string(), v.metadata({ examples: ['200.5'] })),
      remainingPrincipal: v.pipe(v.string(), v.metadata({ examples: ['100.5'] })),
      remainingInterest: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
      collateralCoin: v.pipe(v.string(), v.metadata({ examples: ['BNB,BTC,ETH'] })),
      currentLTV: v.pipe(v.string(), v.metadata({ examples: ['0.25'] })),
      repayStatus: v.pipe(
        v.string(),
        v.description('Repaid, Repaying, Failed'),
        v.metadata({ examples: ['Repaid'] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1LoanVipRepayHistory = os
  .route({
    method: 'GET',
    path: '/sapi/v1/loan/vip/repay/history',
    tags: ['VIP Loans'],
    summary: 'Get VIP Loan Repayment History (USER_DATA)',
    description: 'VIP loan is available for VIP users only.\n\nWeight(IP): 400',
    successDescription: 'VIP Loan Repayment History',
  })
  .input(
    v.object({
      orderId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      loanCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BUSD'] }))),
      startTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      endTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      current: v.optional(
        v.pipe(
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
          v.metadata({ examples: [1] }),
        ),
      ),
      limit: v.optional(
        v.pipe(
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
          v.metadata({ examples: [10] }),
        ),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      rows: v.array(
        v.object({
          loanCoin: v.pipe(v.string(), v.metadata({ examples: ['BUSD'] })),
          repayAmount: v.pipe(v.string(), v.metadata({ examples: ['10000'] })),
          collateralCoin: v.pipe(v.string(), v.metadata({ examples: ['BNB,BTC,ETH'] })),
          repayStatus: v.pipe(
            v.string(),
            v.description('Repaid, Repaying, Failed'),
            v.metadata({ examples: ['Repaid'] }),
          ),
          repayTime: v.pipe(v.string(), v.metadata({ examples: ['1575018510000'] })),
          orderId: v.pipe(v.string(), v.metadata({ examples: ['756783308056935434'] })),
        }),
      ),
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ examples: [1] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1LoanVipCollateralAccount = os
  .route({
    method: 'GET',
    path: '/sapi/v1/loan/vip/collateral/account',
    tags: ['VIP Loans'],
    summary: 'Check Locked Value of VIP Collateral Account (USER_DATA)',
    description: 'VIP loan is available for VIP users only.\n\nWeight(IP): 6000',
    successDescription: 'VIP Locked Value',
  })
  .input(
    v.object({
      orderId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      collateralAccountId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      rows: v.array(
        v.object({
          collateralAccountId: v.pipe(v.string(), v.metadata({ examples: ['12345678'] })),
          collateralCoin: v.pipe(v.string(), v.metadata({ examples: ['BNB,BTC,ETH'] })),
          collateralValue: v.pipe(
            v.string(),
            v.description('locked collateral value shown in USD value'),
            v.metadata({ examples: ['500.27565492'] }),
          ),
        }),
      ),
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ examples: [1] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSapiV1LoanVipBorrow = os
  .route({
    method: 'POST',
    path: '/sapi/v1/loan/vip/borrow',
    tags: ['VIP Loans'],
    summary: 'VIP Loan Borrow',
    description: 'VIP loan is available for VIP users only.\n\nWeight(UID): 6000',
    successDescription: 'Collateral Assets Data',
  })
  .input(
    v.object({
      loanAccountId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      loanCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BUSD'] }))),
      loanAmount: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      collateralAccountId: v.string(),
      collateralCoin: v.string(),
      isFlexibleRate: v.pipe(v.picklist(['TRUE', 'FALSE']), v.metadata({ examples: ['TRUE'] })),
      loanTerm: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      loanAccountId: v.pipe(v.string(), v.metadata({ examples: ['12345678'] })),
      requestId: v.pipe(v.string(), v.metadata({ examples: ['12345678'] })),
      loanCoin: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
      isFlexibleRate: v.pipe(v.string(), v.metadata({ examples: ['No'] })),
      loanAmount: v.pipe(v.string(), v.metadata({ examples: ['100.55'] })),
      collateralAccountId: v.pipe(
        v.string(),
        v.metadata({ examples: ['12345678,12345678,12345678'] }),
      ),
      collateralCoin: v.pipe(v.string(), v.metadata({ examples: ['BUSD,USDT,ETH'] })),
      loanTerm: v.optional(v.pipe(v.string(), v.metadata({ examples: ['30'] }))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1LoanVipLoanableData = os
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
    v.object({
      loanCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BUSD'] }))),
      vipLevel: v.optional(
        v.pipe(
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
          v.metadata({ examples: [1] }),
        ),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      rows: v.array(
        v.object({
          loanCoin: v.pipe(v.string(), v.metadata({ examples: ['BUSD'] })),
          _flexibleDailyInterestRate: v.pipe(v.string(), v.metadata({ examples: ['0.001503'] })),
          _flexibleYearlyInterestRate: v.pipe(v.string(), v.metadata({ examples: ['0.548595'] })),
          _30dDailyInterestRate: v.pipe(v.string(), v.metadata({ examples: ['0.000136'] })),
          _30dYearlyInterestRate: v.pipe(v.string(), v.metadata({ examples: ['0.03450'] })),
          _60dDailyInterestRate: v.pipe(v.string(), v.metadata({ examples: ['0.000145'] })),
          _60dYearlyInterestRate: v.pipe(v.string(), v.metadata({ examples: ['0.04103'] })),
          minLimit: v.pipe(v.string(), v.metadata({ examples: ['100'] })),
          maxLimit: v.pipe(v.string(), v.metadata({ examples: ['1000000'] })),
          vipLevel: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
        }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1LoanVipCollateralData = os
  .route({
    method: 'GET',
    path: '/sapi/v1/loan/vip/collateral/data',
    tags: ['VIP Loans'],
    summary: 'Get Collateral Asset Data (USER_DATA)',
    description: 'Get collateral asset data.\n\nWeight(IP): 400',
    successDescription: 'Collateral Asset Data',
  })
  .input(
    v.object({
      collateralCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      rows: v.array(
        v.object({
          collateralCoin: v.pipe(v.string(), v.metadata({ examples: ['BUSD'] })),
          _1stCollateralRatio: v.pipe(v.string(), v.metadata({ examples: ['100%'] })),
          _1stCollateralRange: v.pipe(v.string(), v.metadata({ examples: ['1-10000000'] })),
          _2ndCollateralRatio: v.pipe(v.string(), v.metadata({ examples: ['80%'] })),
          _2ndCollateralRange: v.pipe(v.string(), v.metadata({ examples: ['10000000-100000000'] })),
          _3rdCollateralRatio: v.pipe(v.string(), v.metadata({ examples: ['60%'] })),
          _3rdCollateralRange: v.pipe(
            v.string(),
            v.metadata({ examples: ['100000000-1000000000'] }),
          ),
          _4thCollateralRatio: v.pipe(v.string(), v.metadata({ examples: ['0%'] })),
          _4thCollateralRange: v.pipe(v.string(), v.metadata({ examples: ['>10000000000'] })),
        }),
      ),
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ examples: [1] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1LoanVipRequestData = os
  .route({
    method: 'GET',
    path: '/sapi/v1/loan/vip/request/data',
    tags: ['VIP Loans'],
    summary: 'Query Application Status (USER_DATA)',
    description: 'Get Application Status\n\nWeight(UID): 400',
    successDescription: 'Application Status',
  })
  .input(
    v.object({
      current: v.optional(
        v.pipe(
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
          v.metadata({ examples: [1] }),
        ),
      ),
      limit: v.optional(
        v.pipe(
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
          v.metadata({ examples: [5] }),
        ),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      rows: v.array(
        v.object({
          loanAccountId: v.pipe(v.string(), v.metadata({ examples: ['12345678'] })),
          orderId: v.pipe(v.string(), v.metadata({ examples: ['12345678'] })),
          requestId: v.pipe(v.string(), v.metadata({ examples: ['12345678'] })),
          loanCoin: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
          loanAmount: v.pipe(v.string(), v.metadata({ examples: ['100.5'] })),
          collateralAccountId: v.pipe(
            v.string(),
            v.metadata({ examples: ['12345678,12345678,12345678'] }),
          ),
          collateralCoin: v.pipe(v.string(), v.metadata({ examples: ['BUSD,USDT,ETH'] })),
          loanTerm: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: ['30'] })),
          status: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: ['Repaid'] })),
        }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1LoanVipRequestInterestRate = os
  .route({
    method: 'GET',
    path: '/sapi/v1/loan/vip/request/interestRate',
    tags: ['VIP Loans'],
    summary: 'Get Borrow Interest Rate (USER_DATA)',
    description: 'Get borrow interest rate.\n\nWeight(UID): 400',
    successDescription: 'Borrow interest rate',
  })
  .input(
    v.object({
      loanCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BUSD'] }))),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
        asset: v.pipe(v.string(), v.metadata({ examples: ['BUSD'] })),
        flexibleDailyInterestRate: v.pipe(v.string(), v.metadata({ examples: ['0.001503'] })),
        flexibleYearlyInterestRate: v.pipe(v.string(), v.metadata({ examples: ['0.548595'] })),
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
          v.metadata({ examples: [1577233578000] }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSapiV1LoanVipRenew = os
  .route({
    method: 'POST',
    path: '/sapi/v1/loan/vip/renew',
    tags: ['VIP Loans'],
    summary: 'VIP Loan Renew',
    description: 'VIP loan is available for VIP users only.\n\nWeight(UID): 6000',
    successDescription: 'Loan renew result',
  })
  .input(
    v.object({
      orderId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      loanTerm: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [30] }),
        ),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      loanAccountId: v.pipe(v.string(), v.metadata({ examples: ['12345678'] })),
      loanCoin: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
      loanAmount: v.pipe(v.string(), v.metadata({ examples: ['100.55'] })),
      collateralAccountId: v.pipe(
        v.string(),
        v.metadata({ examples: ['12345677,12345678,12345679'] }),
      ),
      collateralCoin: v.pipe(v.string(), v.metadata({ examples: ['BUSD,USDT,ETH'] })),
      loanTerm: v.pipe(v.string(), v.metadata({ examples: ['30'] })),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1LoanIncome = os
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
    v.object({
      asset: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
      type: v.optional(
        v.picklist([
          'borrowIn',
          'collateralSpent',
          'repayAmount',
          'collateralReturn',
          'addCollateral',
          'removeCollateral',
          'collateralReturnAfterLiquidation',
        ]),
      ),
      startTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      endTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      limit: v.optional(
        v.pipe(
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
          v.metadata({ examples: [20] }),
        ),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
        asset: v.pipe(v.string(), v.metadata({ examples: ['BUSD'] })),
        type: v.pipe(v.string(), v.metadata({ examples: ['borrowIn'] })),
        amount: v.pipe(v.string(), v.metadata({ examples: ['100'] })),
        timestamp: v.pipe(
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
          v.metadata({ examples: [1633771139847] }),
        ),
        tranId: v.pipe(v.string(), v.metadata({ examples: ['80423589583'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSapiV1LoanBorrow = os
  .route({
    method: 'POST',
    path: '/sapi/v1/loan/borrow',
    tags: ['Crypto Loans'],
    summary: 'Crypto Loan Borrow (TRADE)',
    description: 'Weight(UID): 6000',
    successDescription: 'Borrow Information',
  })
  .input(
    v.object({
      loanCoin: v.pipe(v.string(), v.metadata({ examples: ['BUSD'] })),
      loanAmount: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
          v.metadata({ examples: [100.1] }),
        ),
      ),
      collateralCoin: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
      collateralAmount: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
          v.metadata({ examples: [50.5] }),
        ),
      ),
      loanTerm: v.pipe(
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
        v.metadata({ examples: [30] }),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      loanCoin: v.pipe(v.string(), v.metadata({ examples: ['BUSD'] })),
      loanAmount: v.pipe(v.string(), v.metadata({ examples: ['100.5'] })),
      collateralCoin: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
      collateralAmount: v.pipe(v.string(), v.metadata({ examples: ['50.5'] })),
      hourlyInterestRate: v.pipe(v.string(), v.metadata({ examples: ['0.001234'] })),
      orderId: v.pipe(v.string(), v.metadata({ examples: ['100000001'] })),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1LoanBorrowHistory = os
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
    v.object({
      orderId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [10] }),
        ),
      ),
      loanCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BUSD'] }))),
      collateralCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
      startTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      endTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      current: v.optional(
        v.pipe(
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
          v.metadata({ examples: [1] }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [10] }),
        ),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      rows: v.array(
        v.object({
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
            v.metadata({ examples: [100000001] }),
          ),
          loanCoin: v.pipe(v.string(), v.metadata({ examples: ['BUSD'] })),
          initialLoanAmount: v.pipe(v.string(), v.metadata({ examples: ['10000'] })),
          hourlyInterestRate: v.pipe(v.string(), v.metadata({ examples: ['0.000057'] })),
          loanTerm: v.pipe(v.string(), v.metadata({ examples: ['7'] })),
          collateralCoin: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
          initialCollateralAmount: v.pipe(v.string(), v.metadata({ examples: ['49.27565492'] })),
          borrowTime: v.pipe(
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
            v.metadata({ examples: [1575018510000] }),
          ),
          status: v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'Accruing_Interest, Overdue, Liquidating, Repaying, Repaid, Liquidated, Pending, Failed',
              ],
            }),
          ),
        }),
      ),
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ examples: [1] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1LoanOngoingOrders = os
  .route({
    method: 'GET',
    path: '/sapi/v1/loan/ongoing/orders',
    tags: ['Crypto Loans'],
    summary: 'Get Loan Ongoing Orders (USER_DATA)',
    description: 'Weight(IP): 300',
    successDescription: 'Ongoing Orders',
  })
  .input(
    v.object({
      orderId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [10] }),
        ),
      ),
      loanCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BUSD'] }))),
      collateralCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
      current: v.optional(
        v.pipe(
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
          v.metadata({ examples: [1] }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [10] }),
        ),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      rows: v.array(
        v.object({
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
            v.metadata({ examples: [100000001] }),
          ),
          loanCoin: v.pipe(v.string(), v.metadata({ examples: ['BUSD'] })),
          totalDebt: v.pipe(v.string(), v.metadata({ examples: ['10000'] })),
          residualInterest: v.pipe(v.string(), v.metadata({ examples: ['10.27687923'] })),
          collateralCoin: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
          collateralAmount: v.pipe(v.string(), v.metadata({ examples: ['49.27565492'] })),
          currentLTV: v.pipe(v.string(), v.metadata({ examples: ['0.57'] })),
          expirationTime: v.pipe(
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
            v.metadata({ examples: [1575018510000] }),
          ),
        }),
      ),
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ examples: [1] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSapiV1LoanRepay = os
  .route({
    method: 'POST',
    path: '/sapi/v1/loan/repay',
    tags: ['Crypto Loans'],
    summary: 'Crypto Loan Repay (TRADE)',
    description: 'Weight(UID): 6000',
    successDescription: 'Repayment Information',
  })
  .input(
    v.object({
      orderId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [123456789] }),
      ),
      amount: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [100.5] }),
      ),
      type: v.optional(
        v.pipe(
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
          v.metadata({ examples: [1] }),
        ),
      ),
      collateralReturn: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(v.union([RepaymentInfoSchema, RepaymentInfo2Schema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1LoanRepayHistory = os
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
    v.object({
      orderId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [10] }),
        ),
      ),
      loanCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BUSD'] }))),
      collateralCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
      startTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      endTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      current: v.optional(
        v.pipe(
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
          v.metadata({ examples: [1] }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [10] }),
        ),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      rows: v.array(
        v.object({
          loanCoin: v.pipe(v.string(), v.metadata({ examples: ['BUSD'] })),
          repayAmount: v.pipe(v.string(), v.metadata({ examples: ['10000'] })),
          collateralCoin: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
          collateralUsed: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
          collateralReturn: v.pipe(v.string(), v.metadata({ examples: ['49.27565492'] })),
          repayType: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
          repayStatus: v.pipe(
            v.string(),
            v.description(
              "'repayType': '1' // 1 for 'repay with borrowed coin', 2 for 'repay with collateral' 'repayStatus': 'Repaid' // Repaid, Repaying, Failed",
            ),
            v.metadata({ examples: ['Repaid'] }),
          ),
          repayTime: v.pipe(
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
            v.metadata({ examples: [1575018510000] }),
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
            v.metadata({ examples: [756783308056935400] }),
          ),
        }),
      ),
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ examples: [1] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSapiV1LoanAdjustLtv = os
  .route({
    method: 'POST',
    path: '/sapi/v1/loan/adjust/ltv',
    tags: ['Crypto Loans'],
    summary: 'Crypto Loan Adjust LTV (TRADE)',
    description: 'Weight(UID): 6000',
    successDescription: 'LTV Adjust',
  })
  .input(
    v.object({
      orderId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [123456789] }),
      ),
      amount: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [100.5] }),
      ),
      direction: v.pipe(
        v.picklist(['ADDITIONAL', 'REDUCED']),
        v.metadata({ examples: ['ADDITIONAL'] }),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      loanCoin: v.pipe(v.string(), v.metadata({ examples: ['BUSD'] })),
      collateralCoin: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
      direction: v.pipe(v.string(), v.metadata({ examples: ['ADDITIONAL'] })),
      amount: v.pipe(v.string(), v.metadata({ examples: ['5.235'] })),
      currentLTV: v.pipe(v.string(), v.metadata({ examples: ['0.52'] })),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1LoanLtvAdjustmentHistory = os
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
    v.object({
      orderId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [10] }),
        ),
      ),
      loanCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BUSD'] }))),
      collateralCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
      startTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      endTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      current: v.optional(
        v.pipe(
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
          v.metadata({ examples: [1] }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [10] }),
        ),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      rows: v.array(
        v.object({
          loanCoin: v.pipe(v.string(), v.metadata({ examples: ['BUSD'] })),
          collateralCoin: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
          direction: v.pipe(v.string(), v.metadata({ examples: ['ADDITIONAL'] })),
          amount: v.pipe(v.string(), v.metadata({ examples: ['5.235'] })),
          preLTV: v.pipe(v.string(), v.metadata({ examples: ['0.78'] })),
          afterLTV: v.pipe(v.string(), v.metadata({ examples: ['0.56'] })),
          adjustTime: v.pipe(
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
            v.metadata({ examples: [1575018510000] }),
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
            v.metadata({ examples: [756783308056935400] }),
          ),
        }),
      ),
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ examples: [1] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1LoanLoanableData = os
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
    v.object({
      loanCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BUSD'] }))),
      vipLevel: v.optional(
        v.pipe(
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
          v.metadata({ examples: [1] }),
        ),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      rows: v.array(
        v.object({
          loanCoin: v.pipe(v.string(), v.metadata({ examples: ['BUSD'] })),
          _7dHourlyInterestRate: v.pipe(v.string(), v.metadata({ examples: ['0.00000491'] })),
          _7dDailyInterestRate: v.pipe(v.string(), v.metadata({ examples: ['0.000118'] })),
          _14dHourlyInterestRate: v.pipe(v.string(), v.metadata({ examples: ['0.00000491'] })),
          _14dDailyInterestRate: v.pipe(v.string(), v.metadata({ examples: ['0.000118'] })),
          _30dHourlyInterestRate: v.pipe(v.string(), v.metadata({ examples: ['0.00000567'] })),
          _30dDailyInterestRate: v.pipe(v.string(), v.metadata({ examples: ['0.000136'] })),
          _90dHourlyInterestRate: v.pipe(v.string(), v.metadata({ examples: ['0.00000596'] })),
          _90dDailyInterestRate: v.pipe(v.string(), v.metadata({ examples: ['0.000143'] })),
          _180dHourlyInterestRate: v.pipe(v.string(), v.metadata({ examples: ['0.00000631'] })),
          _180dDailyInterestRate: v.pipe(v.string(), v.metadata({ examples: ['0.000151'] })),
          minLimit: v.pipe(v.string(), v.metadata({ examples: ['100'] })),
          maxLimit: v.pipe(v.string(), v.metadata({ examples: ['1000000'] })),
          vipLevel: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [1] }),
          ),
        }),
      ),
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ examples: [1] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1LoanCollateralData = os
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
    v.object({
      collateralCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
      vipLevel: v.optional(
        v.pipe(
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
          v.metadata({ examples: [1] }),
        ),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      rows: v.array(
        v.object({
          collateralCoin: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
          initialLTV: v.pipe(v.string(), v.metadata({ examples: ['0.65'] })),
          marginCallLTV: v.pipe(v.string(), v.metadata({ examples: ['0.75'] })),
          liquidationLTV: v.pipe(v.string(), v.metadata({ examples: ['0.83'] })),
          maxLimit: v.pipe(v.string(), v.metadata({ examples: ['1000000'] })),
          vipLevel: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [1] }),
          ),
        }),
      ),
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ examples: [1] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1LoanRepayCollateralRate = os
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
    v.object({
      loanCoin: v.pipe(v.string(), v.metadata({ examples: ['BUSD'] })),
      collateralCoin: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
      repayAmount: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      loanCoin: v.pipe(v.string(), v.metadata({ examples: ['BUSD'] })),
      collateralCoin: v.pipe(v.string(), v.metadata({ examples: ['BUSD'] })),
      repayAmount: v.pipe(v.string(), v.metadata({ examples: ['1000'] })),
      rate: v.pipe(
        v.string(),
        v.description('rate of collateral coin/loan coin'),
        v.metadata({ examples: ['300.36781234'] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSapiV1LoanCustomizeMarginCall = os
  .route({
    method: 'POST',
    path: '/sapi/v1/loan/customize/margin_call',
    tags: ['Crypto Loans'],
    summary: 'Crypto Loan Customize Margin Call (TRADE)',
    description: 'Customize margin call for ongoing orders only.\n\nWeight(UID): 6000',
    successDescription: 'Collateral Assets Data',
  })
  .input(
    v.object({
      orderId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      collateralCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
      marginCall: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      rows: v.array(
        v.object({
          orderId: v.pipe(v.string(), v.metadata({ examples: ['100000001'] })),
          collateralCoin: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
          preMarginCall: v.pipe(v.string(), v.metadata({ examples: ['0.8'] })),
          afterMarginCall: v.pipe(v.string(), v.metadata({ examples: ['0.7'] })),
          customizeTime: v.pipe(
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
            v.metadata({ examples: [1575018510000] }),
          ),
        }),
      ),
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ examples: [1] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSapiV2LoanFlexibleBorrow = os
  .route({
    method: 'POST',
    path: '/sapi/v2/loan/flexible/borrow',
    tags: ['Crypto Loans'],
    summary: 'Borrow - Flexible Loan Borrow (TRADE)',
    description: '- Only available for master account\n\nWeight(UID): 6000',
    successDescription: 'Collateral Assets Data',
  })
  .input(
    v.object({
      loanCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BUSD'] }))),
      loanAmount: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
          v.metadata({ examples: [100.1] }),
        ),
      ),
      collateralCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
      collateralAmount: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
          v.metadata({ examples: [50.5] }),
        ),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      loanCoin: v.pipe(v.string(), v.metadata({ examples: ['BUSD'] })),
      loanAmount: v.pipe(v.string(), v.metadata({ examples: ['100.5'] })),
      collateralCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
      collateralAmount: v.pipe(v.string(), v.metadata({ examples: ['50.5'] })),
      status: v.pipe(v.string(), v.metadata({ examples: ['Succeeds'] })),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV2LoanFlexibleOngoingOrders = os
  .route({
    method: 'GET',
    path: '/sapi/v2/loan/flexible/ongoing/orders',
    tags: ['Crypto Loans'],
    summary: 'Borrow - Get Flexible Loan Ongoing Orders (USER_DATA)',
    description: '\nWeight(IP): 300',
    successDescription: 'Collateral Assets Data',
  })
  .input(
    v.object({
      loanCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BUSD'] }))),
      collateralCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
      current: v.optional(
        v.pipe(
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
          v.metadata({ examples: [1] }),
        ),
      ),
      limit: v.optional(
        v.pipe(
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
          v.metadata({ examples: [5] }),
        ),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ examples: [1] }),
      ),
      rows: v.array(
        v.object({
          loanCoin: v.pipe(v.string(), v.metadata({ examples: ['BUSD'] })),
          totalDebt: v.pipe(v.string(), v.metadata({ examples: ['10000'] })),
          collateralCoin: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
          collateralAmount: v.pipe(v.string(), v.metadata({ examples: ['49.27565492'] })),
          currentLTV: v.pipe(v.string(), v.metadata({ examples: ['0.57'] })),
        }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV2LoanFlexibleBorrowHistory = os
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
    v.object({
      loanCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BUSD'] }))),
      collateralCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
      startTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      endTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      current: v.optional(
        v.pipe(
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
          v.metadata({ examples: [1] }),
        ),
      ),
      limit: v.optional(
        v.pipe(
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
          v.metadata({ examples: [5] }),
        ),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      rows: v.array(
        v.object({
          loanCoin: v.pipe(v.string(), v.metadata({ examples: ['BUSD'] })),
          initialLoanAmount: v.pipe(v.string(), v.metadata({ examples: ['10000'] })),
          collateralCoin: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
          initialCollateralAmount: v.pipe(v.string(), v.metadata({ examples: ['49.27565492'] })),
          borrowTime: v.pipe(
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
            v.metadata({ examples: [1575018510000] }),
          ),
          status: v.pipe(v.string(), v.metadata({ examples: ['Succeeds'] })),
        }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSapiV2LoanFlexibleRepay = os
  .route({
    method: 'POST',
    path: '/sapi/v2/loan/flexible/repay',
    tags: ['Crypto Loans'],
    summary: 'Repay - Flexible Loan Repay (TRADE)',
    description: '- repayAmount is mandatory even fullRepayment = FALSE\n\nWeight(IP): 6000',
    successDescription: 'Loan repay',
  })
  .input(
    v.object({
      loanCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BUSD'] }))),
      collateralCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
      repayAmount: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      collateralReturn: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      fullRepayment: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      loanCoin: v.pipe(v.string(), v.metadata({ examples: ['BUSD'] })),
      collateralCoin: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
      remainingDebt: v.pipe(v.string(), v.metadata({ examples: ['50.5'] })),
      remainingCollateral: v.pipe(v.string(), v.metadata({ examples: ['50.5'] })),
      fullRepayment: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
      currentLTV: v.pipe(v.string(), v.metadata({ examples: ['50.5'] })),
      repayStatus: v.pipe(
        v.string(),
        v.description('Repaid, Repaying, Failed'),
        v.metadata({ examples: ['Repaid'] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV2LoanFlexibleRepayHistory = os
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
    v.object({
      loanCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BUSD'] }))),
      collateralCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
      startTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      endTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      current: v.optional(
        v.pipe(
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
          v.metadata({ examples: [1] }),
        ),
      ),
      limit: v.optional(
        v.pipe(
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
          v.metadata({ examples: [5] }),
        ),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      rows: v.array(
        v.object({
          loanCoin: v.pipe(v.string(), v.metadata({ examples: ['BUSD'] })),
          repayAmount: v.pipe(v.string(), v.metadata({ examples: ['10000'] })),
          collateralCoin: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
          collateralReturn: v.pipe(v.string(), v.metadata({ examples: ['100'] })),
          repayStatus: v.pipe(v.string(), v.metadata({ examples: ['Repaid'] })),
          repayTime: v.pipe(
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
            v.metadata({ examples: [1575018510000] }),
          ),
        }),
      ),
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ examples: [1] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSapiV2LoanFlexibleAdjustLtv = os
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
    v.object({
      loanCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BUSD'] }))),
      collateralCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
      adjustmentAmount: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      direction: v.picklist(['ADDITIONAL', 'REDUCED']),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      loanCoin: v.pipe(v.string(), v.metadata({ examples: ['BUSD'] })),
      collateralCoin: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
      direction: v.pipe(v.string(), v.metadata({ examples: ['ADDITIONAL'] })),
      adjustmentAmount: v.pipe(v.string(), v.metadata({ examples: ['5.235'] })),
      currentLTV: v.pipe(v.string(), v.metadata({ examples: ['0.235'] })),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV2LoanFlexibleLtvAdjustmentHistory = os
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
    v.object({
      loanCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BUSD'] }))),
      collateralCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
      startTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      endTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      current: v.optional(
        v.pipe(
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
          v.metadata({ examples: [1] }),
        ),
      ),
      limit: v.optional(
        v.pipe(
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
          v.metadata({ examples: [5] }),
        ),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      rows: v.array(
        v.object({
          loanCoin: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
          collateralCoin: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
          direction: v.pipe(v.string(), v.metadata({ examples: ['ADDITIONAL'] })),
          collateralAmount: v.pipe(v.string(), v.metadata({ examples: ['5.75'] })),
          preLTV: v.pipe(v.string(), v.metadata({ examples: ['0.83'] })),
          afterLTV: v.pipe(v.string(), v.metadata({ examples: ['0.5'] })),
          adjustTime: v.pipe(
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
            v.metadata({ examples: [1575018510000] }),
          ),
        }),
      ),
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ examples: [1] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV2LoanFlexibleLoanableData = os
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
    v.object({
      loanCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BUSD'] }))),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      rows: v.array(
        v.object({
          loanCoin: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
          flexibleInterestRate: v.pipe(v.string(), v.metadata({ examples: ['0.01'] })),
          flexibleMinLimit: v.pipe(v.string(), v.metadata({ examples: ['100'] })),
          flexibleMaxLimit: v.pipe(v.string(), v.metadata({ examples: ['1000000'] })),
        }),
      ),
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ examples: [1] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV2LoanFlexibleCollateralData = os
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
    v.object({
      collateralCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      rows: v.array(
        v.object({
          collateralCoin: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
          initialLTV: v.pipe(v.string(), v.metadata({ examples: ['0.01'] })),
          marginCallLTV: v.pipe(v.string(), v.metadata({ examples: ['0.7'] })),
          liquidationLTV: v.pipe(v.string(), v.metadata({ examples: ['0.8'] })),
          maxLimit: v.pipe(v.string(), v.metadata({ examples: ['1000000'] })),
        }),
      ),
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ examples: [1] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1PayTransactions = os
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
    v.object({
      startTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      endTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      limit: v.optional(
        v.pipe(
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
          v.metadata({ examples: [100] }),
        ),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      code: v.pipe(v.string(), v.metadata({ examples: ['000000'] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['success'] })),
      data: v.array(
        v.object({
          orderType: v.pipe(
            v.string(),
            v.description(
              'Enum：PAY(C2B Merchant Acquiring Payment), PAY_REFUND(C2B Merchant Acquiring Payment,refund), C2C(C2C Transfer Payment),CRYPTO_BOX(Crypto box), CRYPTO_BOX_RF(Crypto Box, refund), C2C_HOLDING(Transfer to new Binance user), C2C_HOLDING_RF(Transfer to new Binance user,refund), PAYOUT(B2C Disbursement Payment)',
            ),
            v.metadata({ examples: ['C2C'] }),
          ),
          transactionId: v.pipe(v.string(), v.metadata({ examples: ['M_P_71505104267788288'] })),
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
            v.metadata({ examples: [1610090460133] }),
          ),
          amount: v.pipe(
            v.string(),
            v.description(
              'order amount(up to 8 decimal places), positive is income, negative is expenditure',
            ),
            v.metadata({ examples: ['23.72469206'] }),
          ),
          currency: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
          walletType: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          walletTypes: v.array(v.pipe(v.number(), v.integer())),
          fundsDetail: v.array(
            v.pipe(
              v.object({ currency: v.string(), amount: v.string() }),
              v.metadata({
                examples: [
                  [
                    { currency: 'USDT', amount: '1.2' },
                    { currency: 'ETH', amount: '0.0001' },
                  ],
                ],
              }),
            ),
          ),
          payerInfo: v.object({
            name: v.pipe(v.string(), v.metadata({ examples: ['Jack'] })),
            type: v.pipe(v.string(), v.metadata({ examples: ['USER'] })),
            binanceId: v.pipe(v.string(), v.metadata({ examples: ['12345678'] })),
            accountId: v.pipe(v.string(), v.metadata({ examples: ['67736251'] })),
          }),
          receiverInfo: v.object({
            name: v.pipe(v.string(), v.metadata({ examples: ['Alan'] })),
            type: v.pipe(v.string(), v.metadata({ examples: ['MERCHANT'] })),
            email: v.pipe(v.string(), v.metadata({ examples: ['alan@test.com'] })),
            binanceId: v.pipe(v.string(), v.metadata({ examples: ['34355667'] })),
            accountId: v.pipe(v.string(), v.metadata({ examples: ['21326891'] })),
            countryCode: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
            phoneNumber: v.pipe(v.string(), v.metadata({ examples: ['8057651210'] })),
            mobileCode: v.pipe(v.string(), v.metadata({ examples: ['US'] })),
            extend: v.optional(
              v.array(
                v.object({
                  institutionName: v.string(),
                  cardNumber: v.string(),
                  digitalWalletId: v.string(),
                }),
              ),
            ),
          }),
        }),
      ),
      success: v.boolean(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1ConvertExchangeInfo = os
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
    v.object({
      fromAsset: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BTC'] }))),
      toAsset: v.optional(v.pipe(v.string(), v.metadata({ examples: ['USDT'] }))),
    }),
  )
  .output(
    v.array(
      v.object({
        fromAsset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
        toAsset: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
        fromAssetMinAmount: v.pipe(v.string(), v.metadata({ examples: ['0.0004'] })),
        fromAssetMaxAmount: v.pipe(v.string(), v.metadata({ examples: ['50'] })),
        toAssetMinAmount: v.pipe(v.string(), v.metadata({ examples: ['20'] })),
        toAssetMaxAmount: v.pipe(v.string(), v.metadata({ examples: ['2500000'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1ConvertAssetInfo = os
  .route({
    method: 'GET',
    path: '/sapi/v1/convert/assetInfo',
    tags: ['Convert'],
    summary: 'Query order quantity precision per asset (USER_DATA)',
    description: 'Query for supported asset precision information\n\nWeight(IP): 100',
    successDescription: 'Asset Precision Information',
  })
  .input(
    v.object({
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
        asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
        fraction: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [8] }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSapiV1ConvertGetQuote = os
  .route({
    method: 'POST',
    path: '/sapi/v1/convert/getQuote',
    tags: ['Convert'],
    summary: 'Send quote request (USER_DATA)',
    description: 'Request a quote for the requested token pairs\n\nWeight(UID): 200',
    successDescription: 'Quote Request',
  })
  .input(
    v.object({
      fromAsset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
      toAsset: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
      fromAmount: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      toAmount: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      validTime: v.optional(v.pipe(v.string(), v.metadata({ examples: ['10s'] }))),
      walletType: v.optional(v.pipe(v.string(), v.metadata({ examples: ['SPOT'] }))),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      quoteId: v.pipe(v.string(), v.metadata({ examples: ['12415572564'] })),
      ratio: v.pipe(v.string(), v.metadata({ examples: ['38163.7'] })),
      inverseRatio: v.pipe(v.string(), v.metadata({ examples: ['0.0000262'] })),
      validTimestamp: v.pipe(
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
        v.metadata({ examples: [1623319461670] }),
      ),
      toAmount: v.pipe(v.string(), v.metadata({ examples: ['3816.37'] })),
      fromAmount: v.pipe(v.string(), v.metadata({ examples: ['0.1'] })),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSapiV1ConvertAcceptQuote = os
  .route({
    method: 'POST',
    path: '/sapi/v1/convert/acceptQuote',
    tags: ['Convert'],
    summary: 'Accept Quote (TRADE)',
    description: 'Accept the offered quote by quote ID.\n\nWeight(UID): 500',
    successDescription: 'Accept Quote',
  })
  .input(
    v.object({
      quoteId: v.pipe(v.string(), v.metadata({ examples: [1000] })),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      orderId: v.pipe(v.string(), v.metadata({ examples: ['933256278426274426'] })),
      createTime: v.pipe(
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
        v.metadata({ examples: [1623381330472] }),
      ),
      orderStatus: v.pipe(v.string(), v.metadata({ examples: ['PROCESS'] })),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1ConvertOrderStatus = os
  .route({
    method: 'GET',
    path: '/sapi/v1/convert/orderStatus',
    tags: ['Convert'],
    summary: 'Order status (USER_DATA)',
    description: 'Query order status by order ID.\n\nWeight(UID): 100',
    successDescription: 'Order Status',
  })
  .input(
    v.object({
      orderId: v.optional(v.pipe(v.string(), v.metadata({ examples: [1000] }))),
      quoteId: v.optional(v.pipe(v.string(), v.metadata({ examples: [1000] }))),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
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
        v.metadata({ examples: [933256278426274400] }),
      ),
      orderStatus: v.pipe(v.string(), v.metadata({ examples: ['SUCCESS'] })),
      fromAsset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
      fromAmount: v.pipe(v.string(), v.metadata({ examples: ['0.00054414'] })),
      toAsset: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
      toAmount: v.pipe(v.string(), v.metadata({ examples: ['20'] })),
      ratio: v.pipe(v.string(), v.metadata({ examples: ['36755'] })),
      inverseRatio: v.pipe(v.string(), v.metadata({ examples: ['0.00002721'] })),
      createTime: v.pipe(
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
        v.metadata({ examples: [1623381330472] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSapiV1ConvertLimitPlaceOrder = os
  .route({
    method: 'POST',
    path: '/sapi/v1/convert/limit/placeOrder',
    tags: ['Convert'],
    summary: 'Place limit order (USER_DATA)',
    description:
      'Enable users to place a limit order\n\n- baseAsset or quoteAsset can be determined via exchangeInfo endpoint.\n- Limit price is defined from baseAsset to quoteAsset.\n- Either baseAmount or quoteAmount is used.\n\nWeight(UID): 500',
  })
  .input(
    v.object({
      baseAsset: v.pipe(v.string(), v.metadata({ examples: ['BUSD'] })),
      quoteAsset: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
      limitPrice: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      baseAmount: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      quoteAmount: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      side: v.pipe(v.picklist(['SELL', 'BUY']), v.metadata({ examples: ['SELL'] })),
      walletType: v.optional(
        v.pipe(v.picklist(['SPOT', 'FUNDING', 'SPOT_FUNDING']), v.metadata({ examples: ['SPOT'] })),
      ),
      expiredType: v.optional(
        v.pipe(v.picklist(['1_D', '3_D', '7_D', '30_D']), v.metadata({ examples: ['1_D'] })),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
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
        v.metadata({ examples: ['1603680255057330400'] }),
      ),
      status: v.pipe(v.string(), v.metadata({ examples: ['PROCESS'] })),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSapiV1ConvertLimitCancelOrder = os
  .route({
    method: 'POST',
    path: '/sapi/v1/convert/limit/cancelOrder',
    tags: ['Convert'],
    summary: 'Cancel limit order (USER_DATA)',
    description: 'Enable users to cancel a limit order\n\nWeight(UID): 200',
    successDescription: 'Cancel Order',
  })
  .input(
    v.object({
      orderId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [1603680255057330400] }),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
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
        v.metadata({ examples: [1603680255057330400] }),
      ),
      status: v.pipe(v.string(), v.metadata({ examples: ['CANCELED'] })),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1ConvertLimitQueryOpenOrders = os
  .route({
    method: 'GET',
    path: '/sapi/v1/convert/limit/queryOpenOrders',
    tags: ['Convert'],
    summary: 'Query limit open orders (USER_DATA)',
    description: 'Enable users to query for all existing limit orders\n\nWeight(UID): 3000',
    successDescription: 'All existing limit orders',
  })
  .input(
    v.object({
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      list: v.array(
        v.object({
          quoteId: v.pipe(v.string(), v.metadata({ examples: ['18sdf87kh9df'] })),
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
            v.metadata({ examples: ['1603680255057330400'] }),
          ),
          orderStatus: v.pipe(v.string(), v.metadata({ examples: ['SUCCESS'] })),
          fromAsset: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
          fromAmount: v.pipe(v.string(), v.metadata({ examples: ['10'] })),
          toAsset: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
          toAmount: v.pipe(v.string(), v.metadata({ examples: ['2317.89'] })),
          ratio: v.pipe(v.string(), v.metadata({ examples: ['231.789'] })),
          inverseRatio: v.pipe(v.string(), v.metadata({ examples: ['0.00431427'] })),
          createTime: v.pipe(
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
            v.metadata({ examples: [1614089498000] }),
          ),
          expiredTimestamp: v.pipe(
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
            v.metadata({ examples: [1614099498000] }),
          ),
        }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1ConvertTradeFlow = os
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
    v.object({
      startTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [1624248872184] }),
      ),
      endTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [1624248872185] }),
      ),
      limit: v.optional(
        v.pipe(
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
          v.metadata({ examples: [100] }),
        ),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      list: v.array(
        v.object({
          quoteId: v.pipe(
            v.string(),
            v.metadata({ examples: ['f3b91c525b2644c7bc1e1cd31b6e1aa6'] }),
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
            v.metadata({ examples: [940708407462087200] }),
          ),
          orderStatus: v.pipe(v.string(), v.metadata({ examples: ['SUCCESS'] })),
          fromAsset: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
          fromAmount: v.pipe(v.string(), v.metadata({ examples: ['20'] })),
          toAsset: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
          toAmount: v.pipe(v.string(), v.metadata({ examples: ['0.06154036'] })),
          ratio: v.pipe(
            v.string(),
            v.description('price ratio'),
            v.metadata({ examples: ['0.00307702'] }),
          ),
          inverseRatio: v.pipe(
            v.string(),
            v.description('inverse price'),
            v.metadata({ examples: ['324.99'] }),
          ),
          createTime: v.pipe(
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
            v.metadata({ examples: [1624248872184] }),
          ),
        }),
      ),
      startTime: v.pipe(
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
        v.metadata({ examples: [1623824139000] }),
      ),
      endTime: v.pipe(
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
        v.metadata({ examples: [1626416139000] }),
      ),
      limit: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ examples: [100] }),
      ),
      moreData: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1RebateTaxQuery = os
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
    v.object({
      startTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      endTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      page: v.optional(
        v.pipe(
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
          v.metadata({ examples: [1] }),
        ),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      status: v.pipe(v.string(), v.metadata({ examples: ['OK'] })),
      type: v.pipe(v.string(), v.metadata({ examples: ['GENERAL'] })),
      code: v.pipe(v.string(), v.metadata({ examples: ['000000000'] })),
      data: v.object({
        page: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [1] }),
        ),
        totalRecords: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [2] }),
        ),
        totalPageNum: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [1] }),
        ),
        data: v.array(
          v.object({
            asset: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
            type: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description('rebate type：1 is commission rebate，2 is referral kickback'),
              v.metadata({ examples: [1] }),
            ),
            amount: v.pipe(v.string(), v.metadata({ examples: ['0.0001126'] })),
            updateTime: v.pipe(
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
              v.metadata({ examples: [1637651320000] }),
            ),
          }),
        ),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1NftHistoryTransactions = os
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
    v.object({
      orderType: v.pipe(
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
        v.metadata({ examples: [1] }),
      ),
      startTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      endTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      limit: v.optional(
        v.pipe(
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
          v.metadata({ examples: [50] }),
        ),
      ),
      page: v.optional(
        v.pipe(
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
          v.metadata({ examples: [1] }),
        ),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ examples: [1] }),
      ),
      list: v.array(
        v.object({
          orderNo: v.pipe(
            v.string(),
            v.description(
              '0: purchase order, 1: sell order, 2: royalty income, 3: primary market order, 4: mint fee',
            ),
            v.metadata({ examples: ['1_470502070600699904'] }),
          ),
          tokens: v.array(
            v.object({
              network: v.pipe(v.string(), v.metadata({ examples: ['BSC'] })),
              tokenId: v.pipe(v.string(), v.metadata({ examples: ['216000000496'] })),
              contractAddress: v.pipe(v.string(), v.metadata({ examples: ['MYSTERY_BOX0000087'] })),
            }),
          ),
          tradeTime: v.pipe(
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
            v.metadata({ examples: [1626941236000] }),
          ),
          tradeAmount: v.pipe(v.string(), v.metadata({ examples: ['19.60000000'] })),
          tradeCurrency: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
        }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1NftHistoryDeposit = os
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
    v.object({
      startTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      endTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      limit: v.optional(
        v.pipe(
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
          v.metadata({ examples: [50] }),
        ),
      ),
      page: v.optional(
        v.pipe(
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
          v.metadata({ examples: [1] }),
        ),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ examples: [1] }),
      ),
      list: v.array(
        v.object({
          network: v.pipe(v.string(), v.metadata({ examples: ['ETH'] })),
          txID: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.metadata({ examples: [null] }),
          ),
          contractAdrress: v.pipe(
            v.string(),
            v.metadata({ examples: ['0xe507c961ee127d4439977a61af39c34eafee0dc6'] }),
          ),
          tokenId: v.pipe(v.string(), v.metadata({ examples: ['10014'] })),
          timestamp: v.pipe(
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
            v.metadata({ examples: [1629986047000] }),
          ),
        }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1NftHistoryWithdraw = os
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
    v.object({
      startTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      endTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      limit: v.optional(
        v.pipe(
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
          v.metadata({ examples: [50] }),
        ),
      ),
      page: v.optional(
        v.pipe(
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
          v.metadata({ examples: [1] }),
        ),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ examples: [178] }),
      ),
      list: v.array(
        v.object({
          network: v.pipe(v.string(), v.metadata({ examples: ['ETH'] })),
          txID: v.pipe(
            v.string(),
            v.metadata({
              examples: ['0x2be5eed31d787fdb4880bc631c8e76bdfb6150e137f5cf1732e0416ea206f57f'],
            }),
          ),
          contractAdrress: v.pipe(
            v.string(),
            v.metadata({ examples: ['0xe507c961ee127d4439977a61af39c34eafee0dc6'] }),
          ),
          tokenId: v.pipe(v.string(), v.metadata({ examples: ['1000001247'] })),
          timestamp: v.pipe(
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
            v.metadata({ examples: [1633674433000] }),
          ),
          fee: v.pipe(v.number(), v.metadata({ examples: [0.1] })),
          feeAsset: v.pipe(v.string(), v.metadata({ examples: ['ETH'] })),
        }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1NftUserGetAsset = os
  .route({
    method: 'GET',
    path: '/sapi/v1/nft/user/getAsset',
    tags: ['NFT'],
    summary: 'Get NFT Asset (USER_DATA)',
    description: 'Weight(UID): 3000',
    successDescription: 'Asset Information',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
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
          v.metadata({ examples: [50] }),
        ),
      ),
      page: v.optional(
        v.pipe(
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
          v.metadata({ examples: [1] }),
        ),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ examples: [347] }),
      ),
      list: v.array(
        v.object({
          network: v.pipe(v.string(), v.metadata({ examples: ['BSC'] })),
          contractAddress: v.pipe(v.string(), v.metadata({ examples: ['REGULAR11234567891779'] })),
          tokenId: v.pipe(v.string(), v.metadata({ examples: ['100900000017'] })),
        }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSapiV1GiftcardCreateCode = os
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
    v.object({
      token: v.string(),
      amount: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      code: v.pipe(v.string(), v.metadata({ examples: ['000000'] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['success'] })),
      data: v.object({
        referenceNo: v.pipe(v.string(), v.metadata({ examples: ['0033002327977405'] })),
        code: v.pipe(v.string(), v.metadata({ examples: ['AOGANK3NB4GIT3C6'] })),
        expiredTime: v.pipe(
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
          v.metadata({ examples: [1727417154000] }),
        ),
      }),
      success: v.boolean(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSapiV1GiftcardRedeemCode = os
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
    v.object({
      code: v.string(),
      externalUid: v.optional(v.string()),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      code: v.pipe(v.string(), v.metadata({ examples: ['000000'] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['success'] })),
      data: v.object({
        token: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
        amount: v.pipe(v.string(), v.metadata({ examples: ['10'] })),
        referenceNo: v.pipe(v.string(), v.metadata({ examples: ['0033002327977405'] })),
        identityNo: v.pipe(v.string(), v.metadata({ examples: ['10316281761814589440'] })),
      }),
      success: v.boolean(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1GiftcardVerify = os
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
    v.object({
      referenceNo: v.string(),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      code: v.pipe(v.string(), v.metadata({ examples: ['000000'] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['success'] })),
      data: v.object({
        valid: v.boolean(),
        token: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
        amount: v.pipe(v.string(), v.metadata({ examples: ['0.00000001'] })),
      }),
      success: v.boolean(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1GiftcardCryptographyRsaPublicKey = os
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
    v.object({
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      code: v.pipe(v.string(), v.metadata({ examples: ['000000'] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['success'] })),
      data: v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQCXBBVKLAc1GQ5FsIFFqOHrPTox5noBONIKr+IAedTR9FkVxq6e65updEbfdhRNkMOeYIO2i0UylrjGC0X8YSoIszmrVHeV0l06Zh1oJuZos1+7N+WLuz9JvlPaawof3GUakTxYWWCa9+8KIbLKsoKMdfS96VT+8iOXO3quMGKUmQIDAQAB',
          ],
        }),
      ),
      success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSapiV1GiftcardBuyCode = os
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
    v.object({
      baseToken: v.string(),
      faceToken: v.string(),
      baseTokenAmount: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      code: v.pipe(v.string(), v.metadata({ examples: ['000000'] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['success'] })),
      data: v.object({
        referenceNo: v.pipe(v.string(), v.metadata({ examples: ['0033002327977405'] })),
        code: v.pipe(v.string(), v.metadata({ examples: ['AOGANK3NB4GIT3C6'] })),
        expiredTime: v.pipe(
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
          v.metadata({ examples: [1727417154000] }),
        ),
      }),
      success: v.boolean(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1GiftcardBuyCodeTokenLimit = os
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
    v.object({
      baseToken: v.string(),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      code: v.pipe(v.string(), v.metadata({ examples: ['000000'] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['success'] })),
      data: v.pipe(
        v.looseObject({
          coin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
          fromMin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['0.01'] }))),
          fromMax: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1'] }))),
        }),
        v.check((input) => ['referenceNo', 'code'].every((key) => key in input)),
      ),
      success: v.boolean(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1LendingAutoInvestTargetAssetList = os
  .route({
    method: 'GET',
    path: '/sapi/v1/lending/auto-invest/target-asset/list',
    tags: ['Auto-Invest'],
    summary: 'Get target asset list (USER_DATA)',
    description: 'Weight(IP): 1',
    successDescription: 'Target asset list',
  })
  .input(
    v.object({
      targetAsset: v.optional(v.string()),
      size: v.optional(
        v.pipe(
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
          v.metadata({ examples: [100] }),
        ),
      ),
      current: v.optional(
        v.pipe(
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
          v.metadata({ examples: [1] }),
        ),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.partial(
      v.object({
        targetAssets: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
        autoInvestAssetList: v.array(
          v.object({
            targetAsset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
            roiAndDimensionTypeList: v.array(
              v.object({
                simulateRoi: v.pipe(v.string(), v.metadata({ examples: ['5.004'] })),
                dimensionValue: v.pipe(v.string(), v.metadata({ examples: ['3'] })),
                dimensionUnit: v.pipe(v.string(), v.metadata({ examples: ['year'] })),
              }),
            ),
          }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1LendingAutoInvestTargetAssetRoiList = os
  .route({
    method: 'GET',
    path: '/sapi/v1/lending/auto-invest/target-asset/roi/list',
    tags: ['Auto-Invest'],
    summary: 'Get target asset ROI data (USER_DATA)',
    description: 'ROI return list for target asset\n\nWeight(IP): 1',
    successDescription: 'Target asset list',
  })
  .input(
    v.object({
      targetAsset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
      hisRoiType: v.pipe(v.string(), v.metadata({ examples: ['FIVE_YEAR'] })),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
        date: v.pipe(v.string(), v.metadata({ examples: ['1648378800000'] })),
        simulateRoi: v.pipe(v.string(), v.metadata({ examples: ['1.75'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1LendingAutoInvestAllAsset = os
  .route({
    method: 'GET',
    path: '/sapi/v1/lending/auto-invest/all/asset',
    tags: ['Auto-Invest'],
    summary: 'Query all source asset and target asset (USER_DATA)',
    description: 'Query all source assets and target assets\n\nWeight(IP): 1',
    successDescription: 'Target asset',
  })
  .input(
    v.object({
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      targetAssets: v.array(v.pipe(v.string(), v.metadata({ examples: [['BTC', 'BNB']] }))),
      sourceAssets: v.array(v.pipe(v.string(), v.metadata({ examples: [['BTC', 'BNB']] }))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1LendingAutoInvestSourceAssetList = os
  .route({
    method: 'GET',
    path: '/sapi/v1/lending/auto-invest/source-asset/list',
    tags: ['Auto-Invest'],
    summary: 'Query source asset list (USER_DATA)',
    description: 'Query Source Asset to be used for investment\n\nWeight(IP): 1',
    successDescription: 'Asset list',
  })
  .input(
    v.object({
      targetAsset: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BTC'] }))),
      indexId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      usageType: v.pipe(v.string(), v.metadata({ examples: ['RECURRING'] })),
      flexibleAllowedToUse: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      feeRate: v.pipe(v.string(), v.metadata({ examples: ['0.002'] })),
      sourceAssets: v.array(
        v.object({
          sourceAsset: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
          assetMinAmount: v.pipe(v.string(), v.metadata({ examples: ['0.1'] })),
          assetMaxAmount: v.pipe(v.string(), v.metadata({ examples: ['1000000'] })),
          scale: v.pipe(v.string(), v.metadata({ examples: ['2'] })),
          flexibleAmount: v.pipe(v.string(), v.metadata({ examples: ['1111'] })),
        }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSapiV1LendingAutoInvestPlanAdd = os
  .route({
    method: 'POST',
    path: '/sapi/v1/lending/auto-invest/plan/add',
    tags: ['Auto-Invest'],
    summary: 'Investment plan creation (USER_DATA)',
    description: 'Post an investment plan creation\n\nWeight(IP): 1',
    successDescription: 'Plan result',
  })
  .input(
    v.object({
      sourceType: v.pipe(v.picklist(['MAIN_SITE', 'TR']), v.metadata({ examples: ['MAIN_SITE'] })),
      requestId: v.optional(v.string()),
      planType: v.pipe(
        v.picklist(['SINGLE', 'PORTFOLIO', 'INDEX']),
        v.metadata({ examples: ['SINGLE'] }),
      ),
      IndexId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      subscriptionAmount: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      subscriptionCycle: v.picklist([
        'H1',
        'H4',
        'H8',
        'H12',
        'WEEKLY',
        'DAILY',
        'MONTHLY',
        'BI_WEEKLY',
      ]),
      subscriptionStartDay: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      subscriptionStartWeekday: v.optional(
        v.picklist(['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN']),
      ),
      subscriptionStartTime: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      sourceAsset: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
      flexibleAllowedToUse: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      details: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.partial(
            v.object({
              targetAsset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
              percentage: v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            }),
          ),
        ),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      planId: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [12345] })),
      nextExecutionDateTime: v.pipe(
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
        v.metadata({ examples: [1648378800000] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSapiV1LendingAutoInvestPlanEdit = os
  .route({
    method: 'POST',
    path: '/sapi/v1/lending/auto-invest/plan/edit',
    tags: ['Auto-Invest'],
    summary: 'Investment plan adjustment',
    description: 'Query Source Asset to be used for investment\n\nWeight(IP): 1',
    successDescription: 'Plan result',
  })
  .input(
    v.object({
      planId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      subscriptionAmount: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      subscriptionCycle: v.picklist([
        'H1',
        'H4',
        'H8',
        'H12',
        'WEEKLY',
        'DAILY',
        'MONTHLY',
        'BI_WEEKLY',
      ]),
      subscriptionStartDay: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      subscriptionStartWeekday: v.optional(
        v.picklist(['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN']),
      ),
      subscriptionStartTime: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      sourceAsset: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
      flexibleAllowedToUse: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      details: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.partial(
              v.object({
                targetAsset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
                percentage: v.pipe(
                  v.string(),
                  v.regex(/^-?\d+$/),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
              }),
            ),
          ),
        ),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      planId: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [12345] })),
      nextExecutionDateTime: v.pipe(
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
        v.metadata({ examples: [1648378800000] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSapiV1LendingAutoInvestPlanEditStatus = os
  .route({
    method: 'POST',
    path: '/sapi/v1/lending/auto-invest/plan/edit-status',
    tags: ['Auto-Invest'],
    summary: 'Change Plan Status',
    description: 'Change Plan Status\n\nWeight(IP): 1',
    successDescription: 'Plan result',
  })
  .input(
    v.object({
      planId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      status: v.picklist(['ONGOING', 'PAUSED', 'REMOVED']),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      planId: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [12345] })),
      nextExecutionDateTime: v.pipe(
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
        v.metadata({ examples: [1648378800000] }),
      ),
      status: v.pipe(v.string(), v.metadata({ examples: ['ONGOING'] })),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1LendingAutoInvestPlanList = os
  .route({
    method: 'GET',
    path: '/sapi/v1/lending/auto-invest/plan/list',
    tags: ['Auto-Invest'],
    summary: 'Get list of plans',
    description: 'Query plan lists\n\nWeight(IP): 1',
    successDescription: 'Plan result',
  })
  .input(
    v.object({
      planType: v.string(),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      planValueInUSD: v.pipe(v.string(), v.metadata({ examples: ['123'] })),
      planValueInBTC: v.pipe(v.string(), v.metadata({ examples: ['0.1'] })),
      pnlInUSD: v.pipe(v.string(), v.metadata({ examples: ['120'] })),
      roi: v.pipe(v.string(), v.metadata({ examples: ['2.3'] })),
      plan: v.array(
        v.object({
          planId: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [12345] })),
          planType: v.pipe(v.string(), v.metadata({ examples: ['SINGLE'] })),
          editAllowed: v.pipe(v.string(), v.metadata({ examples: ['true'] })),
          creationDateTime: v.pipe(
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
            v.metadata({ examples: [1648378800000] }),
          ),
          firstExecutionDateTime: v.pipe(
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
            v.metadata({ examples: [1648378800000] }),
          ),
          nextExecutionDateTime: v.pipe(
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
            v.metadata({ examples: [1648378800000] }),
          ),
          status: v.pipe(v.string(), v.metadata({ examples: ['ONGOING'] })),
          lastUpdatedDateTime: v.pipe(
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
            v.metadata({ examples: [1648378800000] }),
          ),
          targetAsset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
          totalTargetAmount: v.pipe(v.string(), v.metadata({ examples: ['0.111'] })),
          sourceAsset: v.pipe(v.string(), v.metadata({ examples: ['BUSD'] })),
          totalInvestedInUSD: v.pipe(v.string(), v.metadata({ examples: ['4.555'] })),
          subscriptionAmount: v.pipe(v.string(), v.metadata({ examples: ['0.1'] })),
          subscriptionCycle: v.pipe(v.string(), v.metadata({ examples: ['WEEKLY'] })),
          subscriptionStartDay: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
          subscriptionStartWeekday: v.pipe(v.string(), v.metadata({ examples: ['MON'] })),
          subscriptionStartTime: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
          sourceWallet: v.pipe(v.string(), v.metadata({ examples: ['SPOT_WALLET'] })),
          flexibleAllowedToUse: v.pipe(v.string(), v.metadata({ examples: ['false'] })),
          planValueInUSD: v.pipe(v.string(), v.metadata({ examples: ['101.2'] })),
          pnlInUSD: v.pipe(v.string(), v.metadata({ examples: ['101.2'] })),
          roi: v.pipe(v.string(), v.metadata({ examples: ['1.02'] })),
        }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1LendingAutoInvestPlanId = os
  .route({
    method: 'GET',
    path: '/sapi/v1/lending/auto-invest/plan/id',
    tags: ['Auto-Invest'],
    summary: 'Query holding details of the plan',
    description: 'Query holding details of the plan\n\nWeight(IP): 1',
    successDescription: 'Plan result',
  })
  .input(
    v.object({
      planId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      requestId: v.optional(v.string()),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.partial(
      v.object({
        planValueInUSD: v.pipe(v.string(), v.metadata({ examples: ['123'] })),
        planValueInBTC: v.pipe(v.string(), v.metadata({ examples: ['0.1'] })),
        pnlInUSD: v.pipe(v.string(), v.metadata({ examples: ['120'] })),
        roi: v.pipe(v.string(), v.metadata({ examples: ['2.3'] })),
        plan: v.array(
          v.object({
            planId: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [12345] })),
            planType: v.pipe(v.string(), v.metadata({ examples: ['SINGLE'] })),
            editAllowed: v.pipe(v.string(), v.metadata({ examples: ['true'] })),
            flexibleAllowedToUse: v.pipe(v.string(), v.metadata({ examples: ['false'] })),
            creationDateTime: v.pipe(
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
              v.metadata({ examples: [1648378800000] }),
            ),
            firstExecutionDateTime: v.pipe(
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
              v.metadata({ examples: [1648378800000] }),
            ),
            nextExecutionDateTime: v.pipe(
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
              v.metadata({ examples: [1648378800000] }),
            ),
            status: v.pipe(v.string(), v.metadata({ examples: ['ONGOING'] })),
            targetAsset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
            sourceAsset: v.pipe(v.string(), v.metadata({ examples: ['BUSD'] })),
            totalInvestedInUSD: v.pipe(v.string(), v.metadata({ examples: ['4.555'] })),
            planValueInUSD: v.pipe(v.string(), v.metadata({ examples: ['101.2'] })),
            pnlInUSD: v.pipe(v.string(), v.metadata({ examples: ['101.2'] })),
            roi: v.pipe(v.string(), v.metadata({ examples: ['1.02'] })),
            details: v.array(
              v.object({
                targetAsset: v.pipe(v.string(), v.metadata({ examples: ['ADA'] })),
                averagePriceInUSD: v.pipe(v.string(), v.metadata({ examples: ['3.4'] })),
                totalInvestedInUSD: v.pipe(v.string(), v.metadata({ examples: ['222.21'] })),
                purchasedAmount: v.pipe(v.string(), v.metadata({ examples: ['122.12345678'] })),
                purchasedAmountUnit: v.pipe(v.string(), v.metadata({ examples: ['ADA'] })),
                pnlInUSD: v.pipe(v.string(), v.metadata({ examples: ['109.2'] })),
                roi: v.pipe(v.string(), v.metadata({ examples: ['0.1'] })),
                percentage: v.pipe(v.string(), v.metadata({ examples: ['50'] })),
                assetStatus: v.pipe(v.string(), v.metadata({ examples: ['ACTIVE'] })),
                availableAmount: v.pipe(v.string(), v.metadata({ examples: ['122.12345678'] })),
                availableAmountUnit: v.pipe(v.string(), v.metadata({ examples: ['ADA'] })),
                redeemedAmout: v.pipe(v.string(), v.metadata({ examples: ['122.12345678'] })),
                redeemedAmoutUnit: v.pipe(v.string(), v.metadata({ examples: ['ADA'] })),
                assetValueInUSD: v.pipe(v.string(), v.metadata({ examples: ['101.2'] })),
              }),
            ),
          }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1LendingAutoInvestHistoryList = os
  .route({
    method: 'GET',
    path: '/sapi/v1/lending/auto-invest/history/list',
    tags: ['Auto-Invest'],
    summary: 'Query subscription transaction history',
    description: 'Query subscription transaction history of a plan\n\nWeight(IP): 1',
    successDescription: 'Plan result',
  })
  .input(
    v.object({
      planId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      startTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      endTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      targetAsset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      planType: v.optional(v.picklist(['SINGLE', 'PORTFOLIO', 'INDEX', 'ALL'])),
      size: v.optional(
        v.pipe(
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
          v.metadata({ examples: [100] }),
        ),
      ),
      current: v.optional(
        v.pipe(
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
          v.metadata({ examples: [1] }),
        ),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
        id: v.pipe(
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
          v.metadata({ examples: [12345] }),
        ),
        targetAsset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
        planType: v.pipe(v.string(), v.metadata({ examples: ['SINGLE'] })),
        planName: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
        planId: v.pipe(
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
          v.metadata({ examples: [1234] }),
        ),
        transactionDateTime: v.pipe(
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
          v.metadata({ examples: [1648378800000] }),
        ),
        transactionStatus: v.pipe(v.string(), v.metadata({ examples: ['SUCCESS'] })),
        failedType: v.pipe(v.string(), v.metadata({ examples: ['INSUFFICIENT_BALANCE'] })),
        sourceAsset: v.pipe(v.string(), v.metadata({ examples: ['BUSD'] })),
        sourceAssetAmount: v.pipe(v.string(), v.metadata({ examples: ['297.12345'] })),
        targetAssetAmount: v.pipe(v.string(), v.metadata({ examples: ['297.12345'] })),
        sourceWallet: v.pipe(v.string(), v.metadata({ examples: ['SPOT_WALLET'] })),
        flexibleUsed: v.pipe(v.string(), v.metadata({ examples: ['false'] })),
        transactionFee: v.pipe(v.string(), v.metadata({ examples: ['0.002'] })),
        transactionFeeUnit: v.pipe(v.string(), v.metadata({ examples: ['BUSD'] })),
        executionPrice: v.pipe(v.string(), v.metadata({ examples: ['2342'] })),
        executionType: v.pipe(v.string(), v.metadata({ examples: ['RECURRING'] })),
        subscriptionCycle: v.pipe(v.string(), v.metadata({ examples: ['WEEKLY'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1LendingAutoInvestIndexInfo = os
  .route({
    method: 'GET',
    path: '/sapi/v1/lending/auto-invest/index/info',
    tags: ['Auto-Invest'],
    summary: 'Query Index Details(USER_DATA)',
    description: 'Query index details\n\nWeight(IP): 1',
    successDescription: 'Index result',
  })
  .input(
    v.object({
      indexId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      indexId: v.pipe(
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
      indexName: v.pipe(v.string(), v.metadata({ examples: ['BINANCE TOP 10 EW'] })),
      status: v.pipe(v.string(), v.metadata({ examples: ['RUNNING'] })),
      assetAllocation: v.array(
        v.object({
          targetAsset: v.pipe(v.string(), v.metadata({ examples: ['ADA'] })),
          allocation: v.pipe(v.string(), v.metadata({ examples: ['10'] })),
        }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1LendingAutoInvestIndexUserSummary = os
  .route({
    method: 'GET',
    path: '/sapi/v1/lending/auto-invest/index/user-summary',
    tags: ['Auto-Invest'],
    summary: 'Query Index Linked Plan Position Details(USER_DATA)',
    description: 'Details on users Index-Linked plan position details\n\nWeight(IP): 1',
    successDescription: 'Position Details',
  })
  .input(
    v.object({
      indexId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      indexId: v.pipe(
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
      totalInvestedInUSD: v.pipe(v.string(), v.metadata({ examples: ['114.555'] })),
      currentInvestedInUSD: v.pipe(
        v.string(),
        v.description('current invest'),
        v.metadata({ examples: ['101.2'] }),
      ),
      pnlInUSD: v.pipe(
        v.string(),
        v.description('PNL of the plan in USD based on current amount'),
        v.metadata({ examples: ['101.2'] }),
      ),
      roi: v.pipe(
        v.string(),
        v.description('ROI of the plan based on current amount'),
        v.metadata({ examples: ['1.023'] }),
      ),
      assetAllocation: v.array(
        v.object({
          targetAsset: v.pipe(
            v.string(),
            v.description('for pie chart'),
            v.metadata({ examples: ['ADA'] }),
          ),
          allocation: v.pipe(v.string(), v.metadata({ examples: ['10'] })),
        }),
      ),
      details: v.array(
        v.object({
          targetAsset: v.pipe(v.string(), v.metadata({ examples: ['ADA'] })),
          averagePriceInUSD: v.pipe(
            v.string(),
            v.description('average price of the asset in USD'),
            v.metadata({ examples: ['3.4'] }),
          ),
          totalInvestedInUSD: v.pipe(
            v.string(),
            v.description('total source asset invested for this target asset in equivilent of USD'),
            v.metadata({ examples: ['222.21'] }),
          ),
          currentInvestedInUSD: v.pipe(
            v.string(),
            v.description('current invest'),
            v.metadata({ examples: ['101.2'] }),
          ),
          purchasedAmount: v.pipe(
            v.string(),
            v.description('purchased amount of target asset'),
            v.metadata({ examples: ['122.2'] }),
          ),
          pnlInUSD: v.pipe(
            v.string(),
            v.description('PNL denominated in USD'),
            v.metadata({ examples: ['109.2'] }),
          ),
          roi: v.pipe(
            v.string(),
            v.description('ROI calculated in decimal'),
            v.metadata({ examples: ['0.2'] }),
          ),
          percentage: v.pipe(
            v.string(),
            v.description("asset allocation in the plan. If it's single plan, then it's 100"),
            v.metadata({ examples: ['10'] }),
          ),
          availableAmount: v.pipe(v.string(), v.metadata({ examples: ['122.12345678'] })),
          redeemedAmount: v.pipe(v.string(), v.metadata({ examples: ['122'] })),
          assetValueInUSD: v.pipe(v.string(), v.metadata({ examples: ['101'] })),
        }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSapiV1LendingAutoInvestOneOff = os
  .route({
    method: 'POST',
    path: '/sapi/v1/lending/auto-invest/one-off',
    tags: ['Auto-Invest'],
    summary: 'One Time Transaction(TRADE)',
    description: 'One time transaction\n\nWeight(IP): 1',
    successDescription: 'transaction result',
  })
  .input(
    v.object({
      sourceType: v.pipe(v.string(), v.metadata({ examples: ['MAIN_SITE'] })),
      requestId: v.optional(v.pipe(v.string(), v.metadata({ examples: ['TR12354859'] }))),
      subscriptionAmount: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({
            type: 'number',
            minimum: -3.4028234663852886e38,
            maximum: 3.4028234663852886e38,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        v.metadata({ examples: [10.1] }),
      ),
      sourceAsset: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
      flexibleAllowedToUse: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      planId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [12345] }),
        ),
      ),
      indexId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      details: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.partial(
              v.object({
                targetAsset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
                percentage: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  v.metadata({ examples: [40] }),
                ),
              }),
            ),
          ),
        ),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      transactionId: v.pipe(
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
        v.metadata({ examples: [12345] }),
      ),
      waitSecond: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ examples: [5] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1LendingAutoInvestOneOffStatus = os
  .route({
    method: 'GET',
    path: '/sapi/v1/lending/auto-invest/one-off/status',
    tags: ['Auto-Invest'],
    summary: 'Query One-Time Transaction Status (USER_DATA)',
    description: 'Transaction status for one-time transaction\n\nWeight(IP): 1',
    successDescription: 'transaction result',
  })
  .input(
    v.object({
      transactionId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [12345] }),
      ),
      requestId: v.optional(v.pipe(v.string(), v.metadata({ examples: ['TR12354859'] }))),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      transactionId: v.pipe(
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
        v.metadata({ examples: [12345] }),
      ),
      status: v.pipe(v.string(), v.metadata({ examples: ['SUCCESS'] })),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSapiV1LendingAutoInvestRedeem = os
  .route({
    method: 'POST',
    path: '/sapi/v1/lending/auto-invest/redeem',
    tags: ['Auto-Invest'],
    summary: 'Index Linked Plan Redemption (TRADE)',
    description: 'To redeem index-Linked plan holdings\n\nWeight(IP): 1',
    successDescription: 'Redemption result',
  })
  .input(
    v.object({
      indexId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [123456] }),
      ),
      requestId: v.optional(v.pipe(v.string(), v.metadata({ examples: ['TR12354859'] }))),
      redemptionPercentage: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [10] }),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      redemptionId: v.pipe(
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
        v.metadata({ examples: [12345] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1LendingAutoInvestRedeemHistory = os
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
    v.object({
      requestId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [12345] }),
      ),
      startTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      endTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      current: v.optional(
        v.pipe(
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
          v.metadata({ examples: [1] }),
        ),
      ),
      asset: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BTC'] }))),
      size: v.optional(
        v.pipe(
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
          v.metadata({ examples: [100] }),
        ),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
        indexId: v.pipe(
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
        indexName: v.pipe(v.string(), v.metadata({ examples: ['BINANCE TOP 10 EW'] })),
        redemptionId: v.pipe(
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
          v.metadata({ examples: [11] }),
        ),
        status: v.pipe(v.string(), v.metadata({ examples: ['SUCCESS'] })),
        asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
        amount: v.pipe(v.string(), v.metadata({ examples: ['0.005'] })),
        redemptionDateTime: v.pipe(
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
          v.metadata({ examples: [1648378800000] }),
        ),
        transactionFee: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
        transactionFeeUnit: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1LendingAutoInvestRebalanceHistory = os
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
    v.object({
      startTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      endTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      current: v.optional(
        v.pipe(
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
          v.metadata({ examples: [1] }),
        ),
      ),
      size: v.optional(
        v.pipe(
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
          v.metadata({ examples: [100] }),
        ),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
        indexId: v.pipe(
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
        indexName: v.pipe(v.string(), v.metadata({ examples: ['BINANCE TOP 10 EW'] })),
        rebalanceId: v.pipe(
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
          v.metadata({ examples: [11] }),
        ),
        status: v.pipe(v.string(), v.metadata({ examples: ['SUCCESS'] })),
        rebalanceFee: v.pipe(v.string(), v.metadata({ examples: ['10'] })),
        rebalanceFeeUnit: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
        transactionDetails: v.array(
          v.object({
            asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
            transactionDateTime: v.pipe(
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
              v.metadata({ examples: [1648378800000] }),
            ),
            rebalanceDirection: v.pipe(v.string(), v.metadata({ examples: ['BUY'] })),
            rebalanceAmount: v.pipe(v.string(), v.metadata({ examples: ['0.005'] })),
          }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSapiV2EthStakingEthStake = os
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
    v.object({
      amount: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      wbethAmount: v.pipe(v.string(), v.metadata({ examples: ['0.23092091'] })),
      conversionRatio: v.pipe(
        v.string(),
        v.description('ETH amount per 1 WBETH'),
        v.metadata({ examples: ['1.001212342342'] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSapiV1EthStakingEthRedeem = os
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
    v.object({
      asset: v.optional(v.string()),
      amount: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      arrivalTime: v.pipe(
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
        v.metadata({ examples: [1575018510000] }),
      ),
      ethAmount: v.pipe(v.string(), v.metadata({ examples: ['0.23092091'] })),
      conversionRatio: v.pipe(v.string(), v.metadata({ examples: ['1.00121234'] })),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1EthStakingEthHistoryStakingHistory = os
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
    v.object({
      startTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      endTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      current: v.optional(
        v.pipe(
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
          v.metadata({ examples: [1] }),
        ),
      ),
      size: v.optional(
        v.pipe(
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
          v.metadata({ examples: [100] }),
        ),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      rows: v.array(
        v.object({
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
            v.metadata({ examples: [1575018510000] }),
          ),
          asset: v.pipe(v.string(), v.metadata({ examples: ['ETH'] })),
          amount: v.pipe(v.string(), v.metadata({ examples: ['21312.23223'] })),
          status: v.pipe(
            v.string(),
            v.description('PENDING, SUCCESS, FAILED'),
            v.metadata({ examples: ['SUCCESS'] }),
          ),
          distributeAmount: v.pipe(v.string(), v.metadata({ examples: ['21286.42584'] })),
          conversionRatio: v.pipe(v.string(), v.metadata({ examples: ['1.00121234'] })),
        }),
      ),
      total: v.pipe(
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
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1EthStakingEthHistoryRedemptionHistory = os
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
    v.object({
      startTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      endTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      current: v.optional(
        v.pipe(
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
          v.metadata({ examples: [1] }),
        ),
      ),
      size: v.optional(
        v.pipe(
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
          v.metadata({ examples: [100] }),
        ),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      rows: v.array(
        v.object({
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
            v.metadata({ examples: [1575018510000] }),
          ),
          arrivalTime: v.pipe(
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
            v.metadata({ examples: [1575018510000] }),
          ),
          asset: v.pipe(v.string(), v.metadata({ examples: ['BETH'] })),
          amount: v.pipe(v.string(), v.metadata({ examples: ['21312.23223'] })),
          status: v.pipe(
            v.string(),
            v.description('PENDING, SUCCESS, FAILED'),
            v.metadata({ examples: ['SUCCESS'] }),
          ),
          distributeAsset: v.pipe(v.string(), v.metadata({ examples: ['ETH'] })),
          distributeAmount: v.pipe(v.string(), v.metadata({ examples: ['21338.0699'] })),
          conversionRatio: v.pipe(v.string(), v.metadata({ examples: ['1.00121234'] })),
        }),
      ),
      total: v.pipe(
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
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1EthStakingEthHistoryRewardsHistory = os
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
    v.object({
      startTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      endTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      current: v.optional(
        v.pipe(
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
          v.metadata({ examples: [1] }),
        ),
      ),
      size: v.optional(
        v.pipe(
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
          v.metadata({ examples: [100] }),
        ),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      rows: v.array(
        v.object({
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
            v.metadata({ examples: [1575018510000] }),
          ),
          asset: v.pipe(v.string(), v.metadata({ examples: ['ETH'] })),
          holding: v.pipe(
            v.string(),
            v.description('BETH holding balance'),
            v.metadata({ examples: ['2.3223'] }),
          ),
          amount: v.pipe(
            v.string(),
            v.description('Distributed rewards'),
            v.metadata({ examples: ['0.23223'] }),
          ),
          annualPercentageRate: v.pipe(
            v.string(),
            v.description('0.5 means 50% here'),
            v.metadata({ examples: ['0.5'] }),
          ),
          status: v.pipe(v.string(), v.metadata({ examples: ['SUCCESS'] })),
        }),
      ),
      total: v.pipe(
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
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1EthStakingEthQuota = os
  .route({
    method: 'GET',
    path: '/sapi/v1/eth-staking/eth/quota',
    tags: ['Staking'],
    summary: 'Get current ETH staking quota (USER_DATA)',
    description: 'Weight(IP): 150',
    successDescription: 'Eth staking quota',
  })
  .input(
    v.object({
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      leftStakingPersonalQuota: v.pipe(
        v.string(),
        v.description('Show min(Daily available limit, total personal staking quota)'),
        v.metadata({ examples: ['1000'] }),
      ),
      leftRedemptionPersonalQuota: v.pipe(
        v.string(),
        v.description('Show min(Daily personal redeem quota, total redemption limit)'),
        v.metadata({ examples: ['1000'] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1EthStakingEthHistoryRateHistory = os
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
    v.object({
      startTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      endTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      current: v.optional(
        v.pipe(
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
          v.metadata({ examples: [1] }),
        ),
      ),
      size: v.optional(
        v.pipe(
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
          v.metadata({ examples: [100] }),
        ),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      rows: v.array(
        v.object({
          annualPercentageRate: v.pipe(
            v.string(),
            v.description('BETH APR'),
            v.metadata({ examples: ['0.5'] }),
          ),
          exchangeRate: v.pipe(
            v.string(),
            v.description('BETH value per 1 WBETH'),
            v.metadata({ examples: ['1.00121234'] }),
          ),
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
            v.metadata({ examples: [1575018510000] }),
          ),
        }),
      ),
      total: v.pipe(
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
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV2EthStakingAccount = os
  .route({
    method: 'GET',
    path: '/sapi/v2/eth-staking/account',
    tags: ['Staking'],
    summary: 'ETH Staking account V2(USER_DATA)',
    description: 'Weight(IP): 150',
    successDescription: 'ETH Staking account',
  })
  .input(
    v.object({
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      holdingInETH: v.pipe(v.string(), v.metadata({ examples: ['1.22330928'] })),
      holdings: v.object({
        wbethAmount: v.pipe(v.string(), v.metadata({ examples: ['1.10928781'] })),
        bethAmount: v.pipe(v.string(), v.metadata({ examples: ['1.90002112'] })),
      }),
      thirtyDaysProfitInETH: v.pipe(v.string(), v.metadata({ examples: ['0.22330928'] })),
      profit: v.object({
        amountFromWBETH: v.pipe(v.string(), v.metadata({ examples: ['0.12330928'] })),
        amountFromBETH: v.pipe(v.string(), v.metadata({ examples: ['0.1'] })),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSapiV1EthStakingWbethWrap = os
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
    v.object({
      amount: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      wbethAmount: v.pipe(v.string(), v.metadata({ examples: ['0.22330928'] })),
      exchangeRate: v.pipe(v.string(), v.metadata({ examples: ['1.001212343432'] })),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1EthStakingWbethHistoryWrapHistory = os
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
    v.object({
      startTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      endTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      current: v.optional(
        v.pipe(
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
          v.metadata({ examples: [1] }),
        ),
      ),
      size: v.optional(
        v.pipe(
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
          v.metadata({ examples: [100] }),
        ),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      rows: v.array(
        v.object({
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
            v.metadata({ examples: [1575018510000] }),
          ),
          fromAsset: v.pipe(v.string(), v.metadata({ examples: ['BETH'] })),
          fromAmount: v.pipe(v.string(), v.metadata({ examples: ['21312.23223'] })),
          toAsset: v.pipe(v.string(), v.metadata({ examples: ['WBETH'] })),
          toAmount: v.pipe(v.string(), v.metadata({ examples: ['21312.23223'] })),
          exchangeRate: v.pipe(
            v.string(),
            v.description('BETH amount per 1 WBETH'),
            v.metadata({ examples: ['1.01243253'] }),
          ),
          status: v.pipe(
            v.string(),
            v.description('PENDING, SUCCESS, FAILED'),
            v.metadata({ examples: ['SUCCESS'] }),
          ),
        }),
      ),
      total: v.pipe(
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
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1EthStakingWbethHistoryUnwrapHistory = os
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
    v.object({
      startTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      endTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      current: v.optional(
        v.pipe(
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
          v.metadata({ examples: [1] }),
        ),
      ),
      size: v.optional(
        v.pipe(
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
          v.metadata({ examples: [100] }),
        ),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      rows: v.array(
        v.object({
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
            v.metadata({ examples: [1575018510000] }),
          ),
          fromAsset: v.pipe(v.string(), v.metadata({ examples: ['WBETH'] })),
          fromAmount: v.pipe(v.string(), v.metadata({ examples: ['21312.23223'] })),
          toAsset: v.pipe(v.string(), v.metadata({ examples: ['BETH'] })),
          toAmount: v.pipe(v.string(), v.metadata({ examples: ['21312.23223'] })),
          exchangeRate: v.pipe(
            v.string(),
            v.description('BETH amount per 1 WBETH'),
            v.metadata({ examples: ['1.01243253'] }),
          ),
          status: v.pipe(
            v.string(),
            v.description('PENDING, SUCCESS, FAILED'),
            v.metadata({ examples: ['SUCCESS'] }),
          ),
        }),
      ),
      total: v.pipe(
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
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1EthStakingEthHistoryWbethRewardsHistory = os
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
    v.object({
      startTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      endTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      current: v.optional(
        v.pipe(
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
          v.metadata({ examples: [1] }),
        ),
      ),
      size: v.optional(
        v.pipe(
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
          v.metadata({ examples: [100] }),
        ),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      estRewardsInETH: v.pipe(v.string(), v.metadata({ examples: ['1.23230920'] })),
      rows: v.array(
        v.object({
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
            v.metadata({ examples: [1575018510000] }),
          ),
          amountInETH: v.pipe(
            v.string(),
            v.description('Estimated rewards accrued within WBETH'),
            v.metadata({ examples: ['0.23223'] }),
          ),
          holding: v.pipe(
            v.string(),
            v.description('WBETH holding balance'),
            v.metadata({ examples: ['2.3223'] }),
          ),
          holdingInETH: v.pipe(v.string(), v.metadata({ examples: ['2.4231'] })),
          annualPercentageRate: v.pipe(v.string(), v.metadata({ examples: ['0.5'] })),
        }),
      ),
      total: v.pipe(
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
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1CopyTradingFuturesUserStatus = os
  .route({
    method: 'GET',
    path: '/sapi/v1/copyTrading/futures/userStatus',
    tags: ['Copy Trading'],
    summary: 'Get Futures Lead Trader Status(TRADE)',
    description: 'Get Futures Lead Trader Status\n\nWeight(UID): 20',
    successDescription: 'Futures Lead Trader Status',
  })
  .input(
    v.object({
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      code: v.pipe(v.string(), v.metadata({ examples: ['000000'] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['success'] })),
      data: v.object({
        isLeadTrader: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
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
          v.metadata({ examples: [1717382310843] }),
        ),
      }),
      success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1CopyTradingFuturesLeadSymbol = os
  .route({
    method: 'GET',
    path: '/sapi/v1/copyTrading/futures/leadSymbol',
    tags: ['Copy Trading'],
    summary: 'Get Futures Lead Trading Symbol Whitelist(USER_DATA)',
    description: 'Get Futures Lead Trading Symbol Whitelist\n\nWeight(IP): 20',
    successDescription: 'Futures Lead Trading Symbol Whitelist',
  })
  .input(
    v.object({
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      code: v.pipe(v.string(), v.metadata({ examples: ['000000'] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['success'] })),
      data: v.object({
        symbol: v.pipe(v.string(), v.metadata({ examples: ['BTCUSDT'] })),
        baseAsset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
        quoteAsset: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1SimpleEarnFlexibleList = os
  .route({
    method: 'GET',
    path: '/sapi/v1/simple-earn/flexible/list',
    tags: ['Simple Earn'],
    summary: 'Get Simple Earn Flexible Product List (USER_DATA)',
    description: 'Get available Simple Earn flexible product list\n\nWeight(IP): 150',
    successDescription: 'Simple Earn Flexible Product List',
  })
  .input(
    v.object({
      asset: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BTC'] }))),
      current: v.optional(
        v.pipe(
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
          v.metadata({ examples: [1] }),
        ),
      ),
      size: v.optional(
        v.pipe(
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
          v.metadata({ examples: [100] }),
        ),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      rows: v.array(
        v.object({
          asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
          latestAnnualPercentageRate: v.pipe(v.string(), v.metadata({ examples: ['0.05000000'] })),
          tierAnnualPercentageRate: v.object({
            '0-5BTC': v.pipe(v.number(), v.metadata({ examples: [0.05] })),
            '5-10BTC': v.pipe(v.number(), v.metadata({ examples: [0.03] })),
          }),
          airDropPercentageRate: v.pipe(v.string(), v.metadata({ examples: ['0.05000000'] })),
          canPurchase: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          canRedeem: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          isSoldOut: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          hot: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          minPurchaseAmount: v.pipe(v.string(), v.metadata({ examples: ['0.01000000'] })),
          productId: v.pipe(v.string(), v.metadata({ examples: ['BTC001'] })),
          subscriptionStartTime: v.pipe(v.string(), v.metadata({ examples: ['1646182276000'] })),
          status: v.pipe(v.string(), v.metadata({ examples: ['PURCHASING'] })),
        }),
      ),
      total: v.pipe(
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
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1SimpleEarnLockedList = os
  .route({
    method: 'GET',
    path: '/sapi/v1/simple-earn/locked/list',
    tags: ['Simple Earn'],
    summary: 'Get Simple Earn Locked Product List (USER_DATA)',
    description: 'Weight(IP): 150',
    successDescription: 'Simple Earn Locked Product List',
  })
  .input(
    v.object({
      asset: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
      current: v.optional(
        v.pipe(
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
          v.metadata({ examples: [1] }),
        ),
      ),
      size: v.optional(
        v.pipe(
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
          v.metadata({ examples: [100] }),
        ),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      rows: v.array(
        v.object({
          projectId: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
          detail: v.object({
            asset: v.pipe(v.string(), v.metadata({ examples: ['AXS'] })),
            rewardAsset: v.pipe(v.string(), v.metadata({ examples: ['AXS'] })),
            duration: v.pipe(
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
              v.metadata({ examples: [90] }),
            ),
            renewable: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
            isSoldOut: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
            apr: v.pipe(v.string(), v.metadata({ examples: ['1.2069'] })),
            status: v.pipe(v.string(), v.metadata({ examples: ['CREATED'] })),
            subscriptionStartTime: v.pipe(v.string(), v.metadata({ examples: ['1646182276000'] })),
            extraRewardAsset: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
            extraRewardAPR: v.pipe(v.string(), v.metadata({ examples: ['0.23'] })),
          }),
          quota: v.object({
            totalPersonalQuota: v.pipe(v.string(), v.metadata({ examples: ['2'] })),
            minimum: v.pipe(v.string(), v.metadata({ examples: ['0.001'] })),
          }),
        }),
      ),
      total: v.pipe(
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
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSapiV1SimpleEarnFlexibleSubscribe = os
  .route({
    method: 'POST',
    path: '/sapi/v1/simple-earn/flexible/subscribe',
    tags: ['Simple Earn'],
    summary: 'Subscribe Flexible Product (TRADE)',
    description: 'Weight(IP): 1\n\nRate Limit: 1/3s per account',
    successDescription: 'Flexible Product Subscription Response',
  })
  .input(
    v.object({
      productId: v.string(),
      amount: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      autoSubscribe: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      sourceAccount: v.optional(v.string()),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      purchaseId: v.pipe(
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
        v.metadata({ examples: [40607] }),
      ),
      success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSapiV1SimpleEarnLockedSubscribe = os
  .route({
    method: 'POST',
    path: '/sapi/v1/simple-earn/locked/subscribe',
    tags: ['Simple Earn'],
    summary: 'Subscribe Locked Product (TRADE)',
    description: 'Weight(IP): 1\n\nRate Limit: 1/3s per account',
    successDescription: 'Locked Product Subscription Response',
  })
  .input(
    v.object({
      projectId: v.string(),
      amount: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      autoSubscribe: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      sourceAccount: v.optional(v.string()),
      redeemTo: v.optional(v.picklist(['SPOT', 'FLEXIBLE'])),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      purchaseId: v.pipe(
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
        v.metadata({ examples: [40607] }),
      ),
      positionId: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
      success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSapiV1SimpleEarnFlexibleRedeem = os
  .route({
    method: 'POST',
    path: '/sapi/v1/simple-earn/flexible/redeem',
    tags: ['Simple Earn'],
    summary: 'Redeem Flexible Product (TRADE)',
    description: 'Weight(IP): 1\n\nRate Limit: 1/3s per account',
    successDescription: 'Redeem Flexible Product',
  })
  .input(
    v.object({
      productId: v.string(),
      redeemAll: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      amount: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      destAccount: v.optional(v.string()),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      redeemId: v.pipe(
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
        v.metadata({ examples: [40607] }),
      ),
      success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSapiV1SimpleEarnLockedRedeem = os
  .route({
    method: 'POST',
    path: '/sapi/v1/simple-earn/locked/redeem',
    tags: ['Simple Earn'],
    summary: 'Redeem Locked Product (TRADE)',
    description: 'Weight(IP): 1\n\nRate Limit: 1/3s per account',
    successDescription: 'Redeem Locked Product',
  })
  .input(
    v.object({
      positionId: v.string(),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      redeemId: v.pipe(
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
        v.metadata({ examples: [40607] }),
      ),
      success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1SimpleEarnFlexiblePosition = os
  .route({
    method: 'GET',
    path: '/sapi/v1/simple-earn/flexible/position',
    tags: ['Simple Earn'],
    summary: 'Get Flexible Product Position (USER_DATA)',
    description: 'Weight(IP): 150',
    successDescription: 'Flexible Product Position',
  })
  .input(
    v.object({
      asset: v.optional(v.string()),
      productId: v.optional(v.string()),
      current: v.optional(
        v.pipe(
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
          v.metadata({ examples: [1] }),
        ),
      ),
      size: v.optional(
        v.pipe(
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
          v.metadata({ examples: [100] }),
        ),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      rows: v.array(
        v.object({
          totalAmount: v.pipe(v.string(), v.metadata({ examples: ['75.46000000'] })),
          tierAnnualPercentageRate: v.object({
            '0-5BTC': v.pipe(v.number(), v.metadata({ examples: [0.05] })),
            '5-10BTC': v.pipe(v.number(), v.metadata({ examples: [0.03] })),
          }),
          latestAnnualPercentageRate: v.pipe(v.string(), v.metadata({ examples: ['0.02599895'] })),
          yesterdayAirdropPercentageRate: v.pipe(
            v.string(),
            v.metadata({ examples: ['0.02599895'] }),
          ),
          asset: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
          airDropAsset: v.pipe(v.string(), v.metadata({ examples: ['BETH'] })),
          canRedeem: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          collateralAmount: v.pipe(v.string(), v.metadata({ examples: ['232.23123213'] })),
          productId: v.pipe(v.string(), v.metadata({ examples: ['USDT001'] })),
          yesterdayRealTimeRewards: v.pipe(v.string(), v.metadata({ examples: ['0.10293829'] })),
          cumulativeBonusRewards: v.pipe(v.string(), v.metadata({ examples: ['0.22759183'] })),
          cumulativeRealTimeRewards: v.pipe(v.string(), v.metadata({ examples: ['0.22759183'] })),
          cumulativeTotalRewards: v.pipe(v.string(), v.metadata({ examples: ['0.45459183'] })),
          autoSubscribe: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
        }),
      ),
      total: v.pipe(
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
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1SimpleEarnLockedPosition = os
  .route({
    method: 'GET',
    path: '/sapi/v1/simple-earn/locked/position',
    tags: ['Simple Earn'],
    summary: 'Get Locked Product Position (USER_DATA)',
    description: 'Weight(IP): 150',
    successDescription: 'Locked Product Position',
  })
  .input(
    v.object({
      asset: v.optional(v.string()),
      positionId: v.optional(v.string()),
      projectId: v.optional(v.string()),
      current: v.optional(
        v.pipe(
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
          v.metadata({ examples: [1] }),
        ),
      ),
      size: v.optional(
        v.pipe(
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
          v.metadata({ examples: [100] }),
        ),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      rows: v.array(
        v.object({
          positionId: v.pipe(v.string(), v.metadata({ examples: ['123123'] })),
          parentPositionId: v.pipe(v.string(), v.metadata({ examples: ['123122'] })),
          projectId: v.pipe(v.string(), v.metadata({ examples: ['Axs*90'] })),
          asset: v.pipe(v.string(), v.metadata({ examples: ['AXS'] })),
          amount: v.pipe(v.string(), v.metadata({ examples: ['122.09202928'] })),
          purchaseTime: v.pipe(v.string(), v.metadata({ examples: ['1646182276000'] })),
          duration: v.pipe(v.string(), v.metadata({ examples: ['60'] })),
          accrualDays: v.pipe(v.string(), v.metadata({ examples: ['4'] })),
          rewardAsset: v.pipe(v.string(), v.metadata({ examples: ['AXS'] })),
          APY: v.pipe(v.string(), v.metadata({ examples: ['0.23'] })),
          rewardAmt: v.pipe(
            v.string(),
            v.description('Earned amount'),
            v.metadata({ examples: ['5.17181528'] }),
          ),
          extraRewardAsset: v.pipe(
            v.string(),
            v.description('Rewards assets of extra staking type'),
            v.metadata({ examples: ['BNB'] }),
          ),
          extraRewardAPR: v.pipe(
            v.string(),
            v.description('APR of extra staking type'),
            v.metadata({ examples: ['0.0203'] }),
          ),
          estExtraRewardAmt: v.pipe(
            v.string(),
            v.description('Rewards of extra staking type, distribute when order expires'),
            v.metadata({ examples: ['5.17181528'] }),
          ),
          nextPay: v.pipe(
            v.string(),
            v.description('Next estimated rewards payment'),
            v.metadata({ examples: ['1.29295383'] }),
          ),
          nextPayDate: v.pipe(
            v.string(),
            v.description('Next rewards payment date'),
            v.metadata({ examples: ['1646697600000'] }),
          ),
          payPeriod: v.pipe(
            v.string(),
            v.description('Payment cycle'),
            v.metadata({ examples: ['1'] }),
          ),
          redeemAmountEarly: v.pipe(
            v.string(),
            v.description('Early redemption amount'),
            v.metadata({ examples: ['2802.24068892'] }),
          ),
          rewardsEndDate: v.pipe(
            v.string(),
            v.description('Rewards accrual end date'),
            v.metadata({ examples: ['1651449600000'] }),
          ),
          deliverDate: v.pipe(
            v.string(),
            v.description('Redemption arrival time'),
            v.metadata({ examples: ['1651536000000'] }),
          ),
          redeemPeriod: v.pipe(
            v.string(),
            v.description('Redemption interval'),
            v.metadata({ examples: ['1'] }),
          ),
          redeemingAmt: v.pipe(
            v.string(),
            v.description('Amount under redemption'),
            v.metadata({ examples: ['232.2323'] }),
          ),
          redeemTo: v.pipe(
            v.string(),
            v.description('Redeem to Flexible product or Spot wallet'),
            v.metadata({ examples: ['FLEXIBLE'] }),
          ),
          partialAmtDeliverDate: v.pipe(
            v.string(),
            v.description('Arrival time of partial redemption amount of order'),
            v.metadata({ examples: ['1651536000000'] }),
          ),
          canRedeemEarly: v.pipe(
            v.boolean(),
            v.description('When it is true, early redemption can be operated'),
            v.metadata({ examples: [true] }),
          ),
          canFastRedemption: v.pipe(
            v.boolean(),
            v.description('When it is true, fast redemption can be operated'),
            v.metadata({ examples: [true] }),
          ),
          autoSubscribe: v.pipe(
            v.boolean(),
            v.description('When it is true, auto staking can be operated'),
            v.metadata({ examples: [true] }),
          ),
          type: v.pipe(
            v.string(),
            v.description('Order type is auto subscribe or normal'),
            v.metadata({ examples: ['AUTO'] }),
          ),
          status: v.pipe(v.string(), v.metadata({ examples: ['HOLDING'] })),
          canReStake: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
        }),
      ),
      total: v.pipe(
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
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1SimpleEarnAccount = os
  .route({
    method: 'GET',
    path: '/sapi/v1/simple-earn/account',
    tags: ['Simple Earn'],
    summary: 'Simple Account (USER_DATA)',
    description: 'Weight(IP): 150',
    successDescription: 'Account Information',
  })
  .input(
    v.object({
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      totalAmountInBTC: v.pipe(v.string(), v.metadata({ examples: ['0.01067982'] })),
      totalAmountInUSDT: v.pipe(v.string(), v.metadata({ examples: ['77.13289230'] })),
      totalFlexibleAmountInBTC: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
      totalFlexibleAmountInUSDT: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
      totalLockedInBTC: v.pipe(v.string(), v.metadata({ examples: ['0.01067982'] })),
      totalLockedInUSDT: v.pipe(v.string(), v.metadata({ examples: ['77.13289230'] })),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1SimpleEarnFlexibleHistorySubscriptionRecord = os
  .route({
    method: 'GET',
    path: '/sapi/v1/simple-earn/flexible/history/subscriptionRecord',
    tags: ['Simple Earn'],
    summary: 'Get Flexible Subscription Record (USER_DATA)',
    description: 'Weight(IP): 150',
    successDescription: 'Flexible Product Position',
  })
  .input(
    v.object({
      productId: v.optional(v.string()),
      purchaseId: v.optional(v.string()),
      asset: v.optional(v.string()),
      startTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      endTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      current: v.optional(
        v.pipe(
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
          v.metadata({ examples: [1] }),
        ),
      ),
      size: v.optional(
        v.pipe(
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
          v.metadata({ examples: [100] }),
        ),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      rows: v.array(
        v.object({
          amount: v.pipe(v.string(), v.metadata({ examples: ['100.00000000'] })),
          asset: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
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
            v.metadata({ examples: [1575018510000] }),
          ),
          purchaseId: v.pipe(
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
            v.metadata({ examples: [26055] }),
          ),
          productId: v.pipe(v.string(), v.metadata({ examples: ['USDT001'] })),
          type: v.pipe(
            v.string(),
            v.description(
              'AUTO for auto subscribe, NORMAL for normal subscription, CONVERT for Locked to Flexible, LOAN for flexible loan collateral, AI for Auto Invest subscribe, TRANSFER for Locked Savings to Flexible',
            ),
            v.metadata({ examples: ['AUTO'] }),
          ),
          sourceAccount: v.pipe(
            v.string(),
            v.description('SPOT, FUNDING, SPOTANDFUNDING'),
            v.metadata({ examples: ['SPOT'] }),
          ),
          amtFromSpot: v.pipe(
            v.string(),
            v.description('Display if sourceAccount is SPOTANDFUNDING '),
            v.metadata({ examples: ['30'] }),
          ),
          amtFromFunding: v.pipe(
            v.string(),
            v.description('Display if sourceAccount is SPOTANDFUNDING'),
            v.metadata({ examples: ['70'] }),
          ),
          status: v.pipe(
            v.string(),
            v.description('PURCHASING/SUCCESS/FAILED'),
            v.metadata({ examples: ['SUCCESS'] }),
          ),
        }),
      ),
      total: v.pipe(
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
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1SimpleEarnLockedHistorySubscriptionRecord = os
  .route({
    method: 'GET',
    path: '/sapi/v1/simple-earn/locked/history/subscriptionRecord',
    tags: ['Simple Earn'],
    summary: 'Get Locked Subscription Record (USER_DATA)',
    description: 'Weight(IP): 150',
    successDescription: 'Locked Subscription Record',
  })
  .input(
    v.object({
      purchaseId: v.optional(v.string()),
      asset: v.optional(v.string()),
      startTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      endTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      current: v.optional(
        v.pipe(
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
          v.metadata({ examples: [1] }),
        ),
      ),
      size: v.optional(
        v.pipe(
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
          v.metadata({ examples: [100] }),
        ),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      rows: v.array(
        v.object({
          positionId: v.pipe(v.string(), v.metadata({ examples: ['123123'] })),
          purchaseId: v.pipe(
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
            v.metadata({ examples: [26055] }),
          ),
          projectId: v.pipe(v.string(), v.metadata({ examples: ['Axs*90'] })),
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
            v.metadata({ examples: [1575018510000] }),
          ),
          asset: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
          amount: v.pipe(v.string(), v.metadata({ examples: ['21312.23223'] })),
          lockPeriod: v.pipe(v.string(), v.metadata({ examples: ['30'] })),
          type: v.pipe(
            v.string(),
            v.description(
              'NORMAL for normal subscription, AUTO for auto-subscription order, ACTIVITY for activity order, TRIAL for trial fund order, RESTAKE for restake order',
            ),
            v.metadata({ examples: ['AUTO'] }),
          ),
          sourceAccount: v.pipe(
            v.string(),
            v.description('SPOT, FUNDING, SPOTANDFUNDING'),
            v.metadata({ examples: ['SPOT'] }),
          ),
          amtFromSpot: v.pipe(
            v.string(),
            v.description('Display if sourceAccount is SPOTANDFUNDING '),
            v.metadata({ examples: ['30'] }),
          ),
          amtFromFunding: v.pipe(
            v.string(),
            v.description('Display if sourceAccount is SPOTANDFUNDING'),
            v.metadata({ examples: ['70'] }),
          ),
          status: v.pipe(
            v.string(),
            v.description('PURCHASING/SUCCESS/FAILED'),
            v.metadata({ examples: ['SUCCESS'] }),
          ),
        }),
      ),
      total: v.pipe(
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
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1SimpleEarnFlexibleHistoryRedemptionRecord = os
  .route({
    method: 'GET',
    path: '/sapi/v1/simple-earn/flexible/history/redemptionRecord',
    tags: ['Simple Earn'],
    summary: 'Get Flexible Redemption Record (USER_DATA)',
    description: 'Weight(IP): 150',
    successDescription: 'Flexible Redemption Record',
  })
  .input(
    v.object({
      productId: v.optional(v.string()),
      redeemId: v.optional(v.string()),
      asset: v.optional(v.string()),
      startTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      endTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      current: v.optional(
        v.pipe(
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
          v.metadata({ examples: [1] }),
        ),
      ),
      size: v.optional(
        v.pipe(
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
          v.metadata({ examples: [100] }),
        ),
      ),
    }),
  )
  .output(
    v.object({
      rows: v.array(
        v.object({
          amount: v.pipe(v.string(), v.metadata({ examples: ['10.54000000'] })),
          asset: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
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
            v.metadata({ examples: [1577257222000] }),
          ),
          projectId: v.pipe(v.string(), v.metadata({ examples: ['USDT001'] })),
          redeemId: v.pipe(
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
            v.metadata({ examples: [40607] }),
          ),
          destAccount: v.pipe(
            v.string(),
            v.description('SPOT, FUNDING'),
            v.metadata({ examples: ['SPOT'] }),
          ),
          status: v.pipe(v.string(), v.metadata({ examples: ['PAID'] })),
        }),
      ),
      total: v.pipe(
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
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1SimpleEarnLockedHistoryRedemptionRecord = os
  .route({
    method: 'GET',
    path: '/sapi/v1/simple-earn/locked/history/redemptionRecord',
    tags: ['Simple Earn'],
    summary: 'Get Locked Redemption Record (USER_DATA)',
    description: 'Weight(IP): 150',
    successDescription: 'Locked Redemption Record',
  })
  .input(
    v.object({
      positionId: v.optional(v.string()),
      redeemId: v.optional(v.string()),
      asset: v.optional(v.string()),
      startTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      endTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      current: v.optional(
        v.pipe(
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
          v.metadata({ examples: [1] }),
        ),
      ),
      size: v.optional(
        v.pipe(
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
          v.metadata({ examples: [100] }),
        ),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      rows: v.array(
        v.object({
          positionId: v.pipe(v.string(), v.metadata({ examples: ['123123'] })),
          redeemId: v.pipe(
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
            v.metadata({ examples: [40607] }),
          ),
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
            v.metadata({ examples: [1575018510000] }),
          ),
          asset: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
          lockPeriod: v.pipe(v.string(), v.metadata({ examples: ['30'] })),
          amount: v.pipe(v.string(), v.metadata({ examples: ['21312.23223'] })),
          originalAmount: v.pipe(v.string(), v.metadata({ examples: ['21312.23223'] })),
          type: v.pipe(
            v.string(),
            v.description(
              'MATURE for redeem to Spot Wallet, NEW_TRANSFERRED for redeem to Flexible product, AHEAD for early redemption',
            ),
            v.metadata({ examples: ['MATURE'] }),
          ),
          deliverDate: v.pipe(v.string(), v.metadata({ examples: ['1575018510000'] })),
          lossAmount: v.pipe(
            v.string(),
            v.description('Loss of profit on early redemption'),
            v.metadata({ examples: ['0.00001232'] }),
          ),
          isComplete: v.pipe(v.boolean(), v.metadata({ examples: ['true,'] })),
          rewardAsset: v.pipe(v.string(), v.metadata({ examples: ['AXS'] })),
          rewardAmt: v.pipe(v.string(), v.metadata({ examples: ['5.17181528'] })),
          extraRewardAsset: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
          estExtraRewardAmt: v.pipe(v.string(), v.metadata({ examples: ['5.17181528'] })),
          status: v.pipe(v.string(), v.metadata({ examples: ['PAID'] })),
        }),
      ),
      total: v.pipe(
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
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1SimpleEarnFlexibleHistoryRewardsRecord = os
  .route({
    method: 'GET',
    path: '/sapi/v1/simple-earn/flexible/history/rewardsRecord',
    tags: ['Simple Earn'],
    summary: 'Get Flexible Rewards History (USER_DATA)',
    description: 'Weight(IP): 150',
    successDescription: 'Flexible Rewards History',
  })
  .input(
    v.object({
      productId: v.optional(v.string()),
      asset: v.optional(v.string()),
      startTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      endTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      type: v.string(),
    }),
  )
  .output(
    v.object({
      rows: v.array(
        v.object({
          asset: v.pipe(v.string(), v.metadata({ examples: ['BUSD'] })),
          rewards: v.pipe(v.string(), v.metadata({ examples: ['0.00006408'] })),
          projectId: v.pipe(v.string(), v.metadata({ examples: ['USDT001'] })),
          type: v.pipe(v.string(), v.metadata({ examples: ['BONUS'] })),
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
            v.metadata({ examples: [1577257222000] }),
          ),
        }),
      ),
      total: v.pipe(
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
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1SimpleEarnLockedHistoryRewardsRecord = os
  .route({
    method: 'GET',
    path: '/sapi/v1/simple-earn/locked/history/rewardsRecord',
    tags: ['Simple Earn'],
    summary: 'Get Locked Rewards History (USER_DATA)',
    description: 'Weight(IP): 150',
    successDescription: 'Locked Rewards History',
  })
  .input(
    v.object({
      positionId: v.optional(v.string()),
      asset: v.optional(v.string()),
      startTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      endTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      size: v.optional(
        v.pipe(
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
          v.metadata({ examples: [100] }),
        ),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      rows: v.array(
        v.object({
          positionId: v.pipe(v.string(), v.metadata({ examples: ['123123'] })),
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
            v.metadata({ examples: [1577257222000] }),
          ),
          asset: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
          lockPeriod: v.pipe(v.string(), v.metadata({ examples: ['30'] })),
          amount: v.pipe(v.string(), v.metadata({ examples: ['21312.23223'] })),
        }),
      ),
      total: v.pipe(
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
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSapiV1SimpleEarnFlexibleSetAutoSubscribe = os
  .route({
    method: 'POST',
    path: '/sapi/v1/simple-earn/flexible/setAutoSubscribe',
    tags: ['Simple Earn'],
    summary: 'Set Flexible Auto Subscribe (USER_DATA)',
    description: 'Weight(IP): 150',
    successDescription: 'Flexible Product Subscription Response',
  })
  .input(
    v.object({
      productId: v.string(),
      autoSubscribe: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSapiV1SimpleEarnLockedSetAutoSubscribe = os
  .route({
    method: 'POST',
    path: '/sapi/v1/simple-earn/locked/setAutoSubscribe',
    tags: ['Simple Earn'],
    summary: 'Set Locked Auto Subscribe (USER_DATA)',
    description: 'Weight(IP): 150',
    successDescription: 'Locked Auto Subscribe',
  })
  .input(
    v.object({
      positionId: v.string(),
      autoSubscribe: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1SimpleEarnFlexiblePersonalLeftQuota = os
  .route({
    method: 'GET',
    path: '/sapi/v1/simple-earn/flexible/personalLeftQuota',
    tags: ['Simple Earn'],
    summary: 'Get Flexible Personal Left Quota (USER_DATA)',
    description: 'Weight(IP): 150',
    successDescription: 'Flexible Personal Left Quota',
  })
  .input(
    v.object({
      productId: v.string(),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(v.object({ leftPersonalQuota: v.pipe(v.string(), v.metadata({ examples: ['1000'] })) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1SimpleEarnLockedPersonalLeftQuota = os
  .route({
    method: 'GET',
    path: '/sapi/v1/simple-earn/locked/personalLeftQuota',
    tags: ['Simple Earn'],
    summary: 'Get Locked Personal Left Quota (USER_DATA)',
    description: 'Weight(IP): 150',
    successDescription: 'Locked Personal Left Quota',
  })
  .input(
    v.object({
      projectId: v.string(),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(v.object({ leftPersonalQuota: v.pipe(v.string(), v.metadata({ examples: ['1000'] })) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1SimpleEarnFlexibleSubscriptionPreview = os
  .route({
    method: 'GET',
    path: '/sapi/v1/simple-earn/flexible/subscriptionPreview',
    tags: ['Simple Earn'],
    summary: 'Get Flexible Subscription Preview (USER_DATA)',
    description: 'Weight(IP): 150',
    successDescription: 'Flexible Subscription Preview',
  })
  .input(
    v.object({
      productId: v.string(),
      amount: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      totalAmount: v.pipe(v.string(), v.metadata({ examples: ['1232.32230982'] })),
      rewardAsset: v.pipe(v.string(), v.metadata({ examples: ['BUSD'] })),
      airDropAsset: v.pipe(v.string(), v.metadata({ examples: ['BETH'] })),
      estDailyBonusRewards: v.pipe(v.string(), v.metadata({ examples: ['0.22759183'] })),
      estDailyRealTimeRewards: v.pipe(v.string(), v.metadata({ examples: ['0.22759183'] })),
      estDailyAirdropRewards: v.pipe(v.string(), v.metadata({ examples: ['0.22759183'] })),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1SimpleEarnLockedSubscriptionPreview = os
  .route({
    method: 'GET',
    path: '/sapi/v1/simple-earn/locked/subscriptionPreview',
    tags: ['Simple Earn'],
    summary: 'Get Locked Subscription Preview (USER_DATA)',
    description: 'Weight(IP): 150',
    successDescription: 'Locked Product Subscription Response',
  })
  .input(
    v.object({
      projectId: v.string(),
      amount: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      autoSubscribe: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
        rewardAsset: v.pipe(v.string(), v.metadata({ examples: ['AXS'] })),
        totalRewardAmt: v.pipe(v.string(), v.metadata({ examples: ['5.17181528'] })),
        extraRewardAsset: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
        estTotalExtraRewardAmt: v.pipe(v.string(), v.metadata({ examples: ['5.17181528'] })),
        nextPay: v.pipe(v.string(), v.metadata({ examples: ['1.29295383'] })),
        nextPayDate: v.pipe(v.string(), v.metadata({ examples: ['1646697600000'] })),
        valueDate: v.pipe(v.string(), v.metadata({ examples: ['1646697600000'] })),
        rewardsEndDate: v.pipe(v.string(), v.metadata({ examples: ['1651449600000'] })),
        deliverDate: v.pipe(v.string(), v.metadata({ examples: ['1651536000000'] })),
        nextSubscriptionDate: v.pipe(v.string(), v.metadata({ examples: ['1651536000000'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1SimpleEarnLockedSetRedeemOption = os
  .route({
    method: 'GET',
    path: '/sapi/v1/simple-earn/locked/setRedeemOption',
    tags: ['Simple Earn'],
    summary: 'Set Locked Product Redeem Option(USER_DATA)',
    description: 'Set redeem option for Locked product\n\nWeight(IP): 50',
    successDescription: 'Locked Product Redeem Option',
  })
  .input(
    v.object({
      positionId: v.string(),
      redeemTo: v.optional(v.picklist(['SPOT', 'FLEXIBLE'])),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1SimpleEarnFlexibleHistoryRateHistory = os
  .route({
    method: 'GET',
    path: '/sapi/v1/simple-earn/flexible/history/rateHistory',
    tags: ['Simple Earn'],
    summary: 'Get Rate History (USER_DATA)',
    description: 'Weight(IP): 150',
    successDescription: 'Rate History',
  })
  .input(
    v.object({
      productId: v.string(),
      startTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      endTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      current: v.optional(
        v.pipe(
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
          v.metadata({ examples: [1] }),
        ),
      ),
      size: v.optional(
        v.pipe(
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
          v.metadata({ examples: [100] }),
        ),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      rows: v.array(
        v.object({
          productId: v.pipe(v.string(), v.metadata({ examples: ['BUSD001'] })),
          asset: v.pipe(v.string(), v.metadata({ examples: ['BUSD'] })),
          annualPercentageRate: v.pipe(v.string(), v.metadata({ examples: ['0.00006408'] })),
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
            v.metadata({ examples: [1577233578000] }),
          ),
        }),
      ),
      total: v.pipe(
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
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1SimpleEarnFlexibleHistoryCollateralRecord = os
  .route({
    method: 'GET',
    path: '/sapi/v1/simple-earn/flexible/history/collateralRecord',
    tags: ['Simple Earn'],
    summary: 'Get Collateral Record (USER_DATA)',
    description: 'Weight(IP): 150',
    successDescription: 'Collateral Record',
  })
  .input(
    v.object({
      productId: v.optional(v.string()),
      startTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      endTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      current: v.optional(
        v.pipe(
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
          v.metadata({ examples: [1] }),
        ),
      ),
      size: v.optional(
        v.pipe(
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
          v.metadata({ examples: [100] }),
        ),
      ),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      rows: v.array(
        v.object({
          amount: v.pipe(v.string(), v.metadata({ examples: ['100.00000000'] })),
          productId: v.pipe(v.string(), v.metadata({ examples: ['BUSD001'] })),
          asset: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
          createTime: v.pipe(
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
            v.metadata({ examples: [1575018510000] }),
          ),
          type: v.pipe(v.string(), v.metadata({ examples: ['REPAY'] })),
          productName: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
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
            v.metadata({ examples: [26055] }),
          ),
        }),
      ),
      total: v.pipe(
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
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1DciProductList = os
  .route({
    method: 'GET',
    path: '/sapi/v1/dci/product/list',
    tags: ['Dual Investment'],
    summary: 'Get Dual Investment product list(USER_DATA)',
    description: 'Get Dual Investment product list\n\nWeight(IP): 1',
    successDescription: 'Dual Investment product list',
  })
  .input(
    v.object({
      optionType: v.picklist(['CALL', 'PUT']),
      exercisedCoin: v.string(),
      investCoin: v.string(),
      pageSize: v.optional(v.string()),
      pageIndex: v.optional(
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
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      total: v.pipe(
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
      list: v.array(
        v.object({
          id: v.pipe(v.string(), v.metadata({ examples: ['741590'] })),
          investCoin: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
          exercisedCoin: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
          strikePrice: v.pipe(v.string(), v.metadata({ examples: ['380'] })),
          duration: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [4] }),
          ),
          settleDate: v.pipe(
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
            v.metadata({ examples: [1709020800000] }),
          ),
          purchaseDecimal: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [8] }),
          ),
          purchaseEndTime: v.pipe(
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
            v.metadata({ examples: [1708934400000] }),
          ),
          canPurchase: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          apr: v.pipe(v.string(), v.metadata({ examples: ['0.6076'] })),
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
            v.metadata({ examples: [8257205859] }),
          ),
          minAmount: v.pipe(v.string(), v.metadata({ examples: ['0.1'] })),
          maxAmount: v.pipe(v.string(), v.metadata({ examples: ['25265.7'] })),
          createTimestamp: v.pipe(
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
            v.metadata({ examples: [1708560084000] }),
          ),
          optionType: v.pipe(v.string(), v.metadata({ examples: ['PUT'] })),
          isAutoCompoundEnable: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          autoCompoundPlanList: v.pipe(
            v.array(v.string()),
            v.metadata({ examples: [['STANDARD', 'ADVANCE']] }),
          ),
        }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSapiV1DciProductSubscribe = os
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
    v.object({
      id: v.string(),
      orderId: v.string(),
      depositAmount: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      autoCompoundPlan: v.picklist(['NONE', 'STANDARD', 'ADVANCE']),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.pipe(
      v.looseObject({
        positionId: v.pipe(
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
          v.metadata({ examples: [10208824] }),
        ),
        investCoin: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
        exercisedCoin: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
        subscriptionAmount: v.pipe(v.string(), v.metadata({ examples: ['0.002'] })),
        duration: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [4] }),
        ),
        autoCompoundPlan: v.pipe(
          v.string(),
          v.description(
            "STANDARD, ADVANCED, this field won't display when autocompound is set to None",
          ),
          v.metadata({ examples: ['STANDARD'] }),
        ),
        strikePrice: v.pipe(v.string(), v.metadata({ examples: ['380'] })),
        settleDate: v.pipe(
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
          v.metadata({ examples: [1709020800000] }),
        ),
        purchaseStatus: v.pipe(v.string(), v.metadata({ examples: ['PURCHASE_SUCCESS'] })),
        apr: v.pipe(v.string(), v.metadata({ examples: ['0.7397'] })),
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
          v.metadata({ examples: [8259117597] }),
        ),
        purchaseTime: v.pipe(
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
          v.metadata({ examples: [1708677583874] }),
        ),
        'optionType"': v.optional(v.pipe(v.string(), v.metadata({ examples: ['CALL'] }))),
      }),
      v.check((input) => ['optionType'].every((key) => key in input)),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1DciProductPositions = os
  .route({
    method: 'GET',
    path: '/sapi/v1/dci/product/positions',
    tags: ['Dual Investment'],
    summary: 'Get Dual Investment positions(USER_DATA)',
    description: 'Get Dual Investment positions (batch)\n\nWeight(IP): 1',
    successDescription: 'Dual Investment product list',
  })
  .input(
    v.object({
      status: v.optional(
        v.picklist([
          'PENDING',
          'PURCHASE_SUCCESS',
          'SETTLED',
          'PURCHASE_FAIL',
          'REFUNDING',
          'REFUND_SUCCESS',
          'SETTLING',
        ]),
      ),
      pageSize: v.optional(v.string()),
      pageIndex: v.optional(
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
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      total: v.pipe(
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
      list: v.array(
        v.object({
          id: v.pipe(v.string(), v.metadata({ examples: ['741590'] })),
          investCoin: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
          exercisedCoin: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
          subscriptionAmount: v.pipe(v.string(), v.metadata({ examples: ['0.5'] })),
          strikePrice: v.pipe(v.string(), v.metadata({ examples: ['380'] })),
          duration: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [4] }),
          ),
          settleDate: v.pipe(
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
            v.metadata({ examples: [1709020800000] }),
          ),
          purchaseStatus: v.pipe(v.string(), v.metadata({ examples: ['PURCHASE_SUCCESS'] })),
          apr: v.pipe(v.string(), v.metadata({ examples: ['0.0365'] })),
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
            v.metadata({ examples: [7973677530] }),
          ),
          purchaseEndTime: v.pipe(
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
            v.metadata({ examples: [1708329600000] }),
          ),
          optionType: v.pipe(v.string(), v.metadata({ examples: ['PUT'] })),
          autoCompoundPlan: v.pipe(v.string(), v.metadata({ examples: ['STANDARD'] })),
        }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSapiV1DciProductAccounts = os
  .route({
    method: 'GET',
    path: '/sapi/v1/dci/product/accounts',
    tags: ['Dual Investment'],
    summary: 'Check Dual Investment accounts(USER_DATA)',
    description: 'Check Dual Investment accounts\n\nWeight(IP): 1',
    successDescription: 'Dual Investment accounts',
  })
  .input(
    v.object({
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      totalAmountInBTC: v.pipe(
        v.string(),
        v.description('Total BTC amounts in Dual Investment'),
        v.metadata({ examples: ['0.01067982'] }),
      ),
      totalAmountInUSDT: v.pipe(
        v.string(),
        v.description('Total USDT equivalents in BTC in Dual Investment'),
        v.metadata({ examples: ['77.13289230'] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSapiV1DciProductAutoCompoundEditStatus = os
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
    v.object({
      positionId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      autoCompoundPlan: v.picklist(['NONE', 'STANDARD', 'ADVANCE']),
      recvWindow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      signature: v.string(),
    }),
  )
  .output(
    v.object({
      positionId: v.pipe(v.string(), v.metadata({ examples: [123456789] })),
      autoCompoundPlan: v.pipe(
        v.string(),
        v.description('NONE, STANDARD, ADVANCED'),
        v.metadata({ examples: ['ADVANCED'] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
