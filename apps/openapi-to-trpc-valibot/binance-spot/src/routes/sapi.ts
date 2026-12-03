import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const sapiRouter = t.router({
  getSapiV1MarginBorrowRepay: t.procedure
    .input(
      v.object({
        asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
        isolatedSymbol: v.optional(v.string()),
        txId: v.optional(
          v.pipe(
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
        current: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [1] }),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [100] }),
          ),
        ),
        type: v.string(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1MarginBorrowRepay: t.procedure
    .input(
      v.object({
        asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
        isIsolated: v.string(),
        symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
        amount: v.pipe(v.number(), v.metadata({ examples: ['1.01'] })),
        type: v.string(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1MarginTransfer: t.procedure
    .input(
      v.object({
        asset: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
        type: v.optional(v.picklist(['ROLL_IN', 'ROLL_OUT'])),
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
        current: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [1] }),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [100] }),
          ),
        ),
        isolatedSymbol: v.optional(v.string()),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1MarginAllAssets: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1MarginAllPairs: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1MarginPriceIndex: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1MarginOrder: t.procedure
    .input(
      v.object({
        symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
        isIsolated: v.optional(v.picklist(['TRUE', 'FALSE'])),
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
    .output(MarginOrderDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1MarginOrder: t.procedure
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
        quantity: v.pipe(v.number(), v.metadata({ examples: [1] })),
        quoteOrderQty: v.optional(v.number()),
        price: v.optional(v.pipe(v.number(), v.metadata({ examples: [219] }))),
        stopPrice: v.optional(v.pipe(v.number(), v.metadata({ examples: [221.01] }))),
        newClientOrderId: v.optional(v.string()),
        icebergQty: v.optional(v.number()),
        newOrderRespType: v.optional(v.picklist(['ACK', 'RESULT', 'FULL'])),
        sideEffectType: v.optional(v.picklist(['NO_SIDE_EFFECT', 'MARGIN_BUY', 'AUTO_REPAY'])),
        timeInForce: v.optional(
          v.pipe(v.picklist(['GTC', 'IOC', 'FOK']), v.metadata({ examples: ['GTC'] })),
        ),
        autoRepayAtCancel: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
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
      v.union([
        MarginOrderResponseAckSchema,
        MarginOrderResponseResultSchema,
        MarginOrderResponseFullSchema,
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSapiV1MarginOrder: t.procedure
    .input(
      v.object({
        symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
        isIsolated: v.optional(v.picklist(['TRUE', 'FALSE'])),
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
    .output(MarginOrderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1MarginInterestHistory: t.procedure
    .input(
      v.object({
        asset: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
        isolatedSymbol: v.optional(v.string()),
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
        current: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [1] }),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [100] }),
          ),
        ),
        archived: v.optional(v.string()),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1MarginForceLiquidationRec: t.procedure
    .input(
      v.object({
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
        isolatedSymbol: v.optional(v.string()),
        current: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [1] }),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [100] }),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1MarginAccount: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1MarginOpenOrders: t.procedure
    .input(
      v.object({
        symbol: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] }))),
        isIsolated: v.optional(v.picklist(['TRUE', 'FALSE'])),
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
    .output(v.array(MarginOrderDetailSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSapiV1MarginOpenOrders: t.procedure
    .input(
      v.object({
        symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
        isIsolated: v.optional(v.picklist(['TRUE', 'FALSE'])),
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
    .output(v.array(v.union([CanceledMarginOrderDetailSchema, MarginOcoOrderSchema])))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1MarginAllOrders: t.procedure
    .input(
      v.object({
        symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
        isIsolated: v.optional(v.picklist(['TRUE', 'FALSE'])),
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
    .output(v.array(MarginOrderDetailSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1MarginOrderOco: t.procedure
    .input(
      v.object({
        symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
        isIsolated: v.optional(v.picklist(['TRUE', 'FALSE'])),
        listClientOrderId: v.optional(v.string()),
        side: v.pipe(v.picklist(['SELL', 'BUY']), v.metadata({ examples: ['SELL'] })),
        quantity: v.pipe(v.number(), v.metadata({ examples: [1] })),
        limitClientOrderId: v.optional(v.string()),
        price: v.pipe(v.number(), v.metadata({ examples: [218] })),
        limitIcebergQty: v.optional(v.number()),
        stopClientOrderId: v.optional(v.string()),
        stopPrice: v.pipe(v.number(), v.metadata({ examples: [220] })),
        stopLimitPrice: v.optional(v.number()),
        stopIcebergQty: v.optional(v.number()),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1MarginOrderList: t.procedure
    .input(
      v.object({
        isIsolated: v.optional(v.picklist(['TRUE', 'FALSE'])),
        symbol: v.optional(v.string()),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSapiV1MarginOrderList: t.procedure
    .input(
      v.object({
        symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
        isIsolated: v.optional(v.picklist(['TRUE', 'FALSE'])),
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
    .output(MarginOcoOrderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1MarginAllOrderList: t.procedure
    .input(
      v.object({
        isIsolated: v.optional(v.picklist(['TRUE', 'FALSE'])),
        symbol: v.optional(v.string()),
        fromId: v.optional(v.string()),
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
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
  getSapiV1MarginOpenOrderList: t.procedure
    .input(
      v.object({
        isIsolated: v.optional(v.picklist(['TRUE', 'FALSE'])),
        symbol: v.optional(v.string()),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1MarginMyTrades: t.procedure
    .input(
      v.object({
        symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
        isIsolated: v.optional(v.picklist(['TRUE', 'FALSE'])),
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
    .output(v.array(MarginTradeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1MarginMaxBorrowable: t.procedure
    .input(
      v.object({
        asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
        isolatedSymbol: v.optional(v.string()),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1MarginMaxTransferable: t.procedure
    .input(
      v.object({
        asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
        isolatedSymbol: v.optional(v.string()),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1MarginTradeCoeff: t.procedure
    .input(
      v.object({
        email: v.pipe(v.string(), v.metadata({ examples: ['me@email.com'] })),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1MarginIsolatedAccount: t.procedure
    .input(
      v.object({
        symbols: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['BTCUSDT,BNBUSDT,ADAUSDT'] })),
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
    .output(IsolatedMarginAccountInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1MarginIsolatedAccount: t.procedure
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
    .output(
      v.object({
        success: v.boolean(),
        symbol: v.pipe(v.string(), v.metadata({ examples: ['BTCUSDT'] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSapiV1MarginIsolatedAccount: t.procedure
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
    .output(
      v.object({
        success: v.boolean(),
        symbol: v.pipe(v.string(), v.metadata({ examples: ['BTCUSDT'] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1MarginIsolatedAccountLimit: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1MarginIsolatedAllPairs: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1BnbBurn: t.procedure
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
    .output(BnbBurnStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1BnbBurn: t.procedure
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
    .output(BnbBurnStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1MarginInterestRateHistory: t.procedure
    .input(
      v.object({
        asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
        vipLevel: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [1] }),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1MarginCrossMarginData: t.procedure
    .input(
      v.object({
        vipLevel: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [1] }),
          ),
        ),
        coin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1MarginIsolatedMarginData: t.procedure
    .input(
      v.object({
        vipLevel: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [1] }),
          ),
        ),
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
                  v.object({
                    coin: v.string(),
                    dailyInterest: v.string(),
                    borrowLimit: v.string(),
                  }),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1MarginIsolatedMarginTier: t.procedure
    .input(
      v.object({
        symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
        tier: v.optional(v.pipe(v.string(), v.metadata({ examples: [1] }))),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1MarginRateLimitOrder: t.procedure
    .input(
      v.object({
        isIsolated: v.optional(v.string()),
        symbol: v.optional(v.string()),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1MarginCrossMarginCollateralRatio: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1MarginExchangeSmallLiability: t.procedure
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
          asset: v.pipe(v.string(), v.metadata({ examples: ['ETH'] })),
          interest: v.pipe(v.string(), v.metadata({ examples: ['0.00083334'] })),
          principal: v.pipe(v.string(), v.metadata({ examples: ['0.001'] })),
          liabilityAsset: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
          liabilityQty: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [0.3552] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1MarginExchangeSmallLiabilityHistory: t.procedure
    .input(
      v.object({
        current: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [1] }),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [100] }),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1MarginNextHourlyInterestRate: t.procedure
    .input(
      v.object({
        assets: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BTC,ETH'] }))),
        isIsolated: v.optional(
          v.pipe(v.picklist(['TRUE', 'FALSE']), v.metadata({ examples: ['TRUE'] })),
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
          asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
          nextHourlyInterestRate: v.pipe(v.string(), v.metadata({ examples: ['0.00000571'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1MarginCapitalFlow: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1MarginDelistSchedule: t.procedure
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
            isolatedMarginSymbols: v.array(
              v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1MarginAvailableInventory: t.procedure
    .input(
      v.object({
        type: v.picklist(['MARGIN', 'ISOLATED']),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1MarginManualLiquidation: t.procedure
    .input(
      v.object({
        type: v.picklist(['MARGIN', 'ISOLATED']),
        symbol: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BTCUSDT'] }))),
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
          asset: v.pipe(v.string(), v.metadata({ examples: ['ETH'] })),
          interest: v.pipe(v.string(), v.metadata({ examples: ['0.00083334'] })),
          principal: v.pipe(v.string(), v.metadata({ examples: ['0.001'] })),
          liabilityAsset: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
          liabilityQty: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [0.3552] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1MarginOrderOto: t.procedure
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
        autoRepayAtCancel: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
        workingType: v.picklist(['LIMIT', 'LIMIT_MAKER']),
        workingSide: v.picklist(['BUY', 'SELL']),
        workingClientOrderId: v.optional(v.string()),
        workingPrice: v.number(),
        workingQuantity: v.number(),
        workingIcebergQty: v.number(),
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
        pendingPrice: v.optional(v.number()),
        pendingStopPrice: v.optional(v.number()),
        pendingTrailingDelta: v.optional(v.number()),
        pendingQuantity: v.number(),
        pendingIcebergQty: v.optional(v.number()),
        pendingTimeInForce: v.optional(v.picklist(['GTC', 'IOC', 'FOK'])),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1MarginOrderOtoco: t.procedure
    .input(
      v.object({
        symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
        isIsolated: v.optional(v.picklist(['TRUE', 'FALSE'])),
        sideEffectType: v.optional(v.picklist(['NO_SIDE_EFFECT', 'MARGIN_BUY'])),
        autoRepayAtCancel: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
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
        pendingSide: v.picklist(['BUY', 'SELL']),
        pendingQuantity: v.number(),
        pendingAboveType: v.picklist(['LIMIT_MAKER', 'STOP_LOSS', 'STOP_LOSS_LIMIT']),
        pendingAboveClientOrderId: v.optional(v.string()),
        pendingAbovePrice: v.optional(v.number()),
        pendingAboveStopPrice: v.optional(v.number()),
        pendingAboveTrailingDelta: v.optional(v.number()),
        pendingAboveIcebergQty: v.optional(v.number()),
        pendingAboveTimeInForce: v.optional(v.picklist(['GTC', 'IOC', 'FOK'])),
        pendingBelowType: v.optional(v.picklist(['LIMIT_MAKER', 'STOP_LOSS', 'STOP_LOSS_LIMIT'])),
        pendingBelowClientOrderId: v.optional(v.string()),
        pendingBelowPrice: v.optional(v.number()),
        pendingBelowStopPrice: v.optional(v.number()),
        pendingBelowTrailingDelta: v.optional(v.number()),
        pendingBelowIcebergQty: v.optional(v.number()),
        pendingBelowTimeInForce: v.optional(v.picklist(['GTC', 'IOC', 'FOK'])),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1MarginMaxLeverage: t.procedure
    .input(
      v.object({
        maxLeverage: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [3] })),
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
    .output(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1MarginLeverageBracket: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1SystemStatus: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1CapitalConfigGetall: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1AccountSnapshot: t.procedure
    .input(
      v.object({
        type: v.picklist(['SPOT', 'MARGIN', 'FUTURES']),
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
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(7),
            v.maxValue(30),
          ),
          7,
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
    .output(v.union([SnapshotSpotSchema, SnapshotMarginSchema, SnapshotFuturesSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1AccountDisableFastWithdrawSwitch: t.procedure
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
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1AccountEnableFastWithdrawSwitch: t.procedure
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
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1CapitalWithdrawApply: t.procedure
    .input(
      v.object({
        coin: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
        withdrawOrderId: v.optional(v.string()),
        network: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BTC'] }))),
        address: v.string(),
        addressTag: v.optional(v.string()),
        amount: v.pipe(v.number(), v.metadata({ examples: ['1.01'] })),
        transactionFeeFlag: v.optional(v.boolean(), false),
        name: v.optional(v.string()),
        walletType: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
        id: v.pipe(v.string(), v.metadata({ examples: ['7213fea8e94b4a5593d507237e5a555b'] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1CapitalDepositHisrec: t.procedure
    .input(
      v.object({
        coin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
        status: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1CapitalWithdrawHistory: t.procedure
    .input(
      v.object({
        coin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
        withdrawOrderId: v.optional(v.string()),
        status: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(6),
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
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1CapitalDepositAddress: t.procedure
    .input(
      v.object({
        coin: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
        network: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BTC'] }))),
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
        address: v.pipe(
          v.string(),
          v.metadata({ examples: ['1HPn8Rx2y6nNSfagQBKy27GB99Vbzg89wv'] }),
        ),
        coin: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
        tag: v.pipe(v.string(), v.metadata({ examples: [''] })),
        url: v.pipe(
          v.string(),
          v.metadata({ examples: ['https://btc.com/1HPn8Rx2y6nNSfagQBKy27GB99Vbzg89wv'] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1AccountStatus: t.procedure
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
    .output(v.object({ data: v.pipe(v.string(), v.metadata({ examples: ['Normal'] })) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1AccountApiTradingStatus: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1AssetDribblet: t.procedure
    .input(
      v.object({
        accountType: v.optional(v.picklist(['SPOT', 'MARGIN'])),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1AssetDustBtc: t.procedure
    .input(
      v.object({
        accountType: v.optional(v.picklist(['SPOT', 'MARGIN'])),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1AssetDust: t.procedure
    .input(
      v.object({
        asset: v.array(v.string()),
        accountType: v.optional(v.picklist(['SPOT', 'MARGIN'])),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1AssetAssetDividend: t.procedure
    .input(
      v.object({
        asset: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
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
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.maxValue(500),
          ),
          20,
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1AssetAssetDetail: t.procedure
    .input(
      v.object({
        asset: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1AssetTradeFee: t.procedure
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
    .output(
      v.array(
        v.object({
          symbol: v.pipe(v.string(), v.metadata({ examples: ['ADABNB'] })),
          makerCommission: v.pipe(v.string(), v.metadata({ examples: ['0.001'] })),
          takerCommission: v.pipe(v.string(), v.metadata({ examples: ['0.001'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1AssetTransfer: t.procedure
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
        current: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [1] }),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [100] }),
          ),
        ),
        fromSymbol: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] }))),
        toSymbol: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] }))),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1AssetTransfer: t.procedure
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
        amount: v.pipe(v.number(), v.metadata({ examples: ['1.01'] })),
        fromSymbol: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] }))),
        toSymbol: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] }))),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1AssetGetFundingAsset: t.procedure
    .input(
      v.object({
        asset: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
        needBtcValuation: v.optional(v.picklist(['true', 'false'])),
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
          asset: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
          free: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
          locked: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
          freeze: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
          withdrawing: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
          btcValuation: v.pipe(v.string(), v.metadata({ examples: ['0.00000091'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV3AssetGetUserAsset: t.procedure
    .input(
      v.object({
        asset: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
        needBtcValuation: v.optional(v.picklist(['true', 'false'])),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1AssetConvertTransfer: t.procedure
    .input(
      v.object({
        clientTranId: v.string(),
        asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
        amount: v.pipe(v.number(), v.metadata({ examples: ['1.01'] })),
        targetAsset: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1AssetConvertTransferQueryByPage: t.procedure
    .input(
      v.object({
        tranId: v.optional(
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
            v.metadata({ examples: [118263615991] }),
          ),
        ),
        asset: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BTC'] }))),
        startTime: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        endTime: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        accountType: v.optional(v.picklist(['MAIN', 'CARD'])),
        current: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [1] }),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [100] }),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1AssetLedgerTransferCloudMiningQueryByPage: t.procedure
    .input(
      v.object({
        tranId: v.optional(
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
            v.metadata({ examples: [118263615991] }),
          ),
        ),
        clientTranId: v.optional(v.string()),
        asset: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BTC'] }))),
        startTime: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        endTime: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        current: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [1] }),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [100] }),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1AccountApiRestrictions: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1CapitalContractConvertibleCoins: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1CapitalContractConvertibleCoins: t.procedure
    .input(v.object({ coin: v.string(), enable: v.boolean() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1SubAccountVirtualSubAccount: t.procedure
    .input(
      v.object({
        subAccountString: v.string(),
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
        email: v.pipe(v.string(), v.metadata({ examples: ['addsdd_virtual@aasaixwqnoemail.com'] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1SubAccountList: t.procedure
    .input(
      v.object({
        email: v.optional(v.string()),
        isFreeze: v.optional(v.picklist(['true', 'false'])),
        page: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [1] }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [1] }),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1SubAccountSubTransferHistory: t.procedure
    .input(
      v.object({
        fromEmail: v.optional(v.string()),
        toEmail: v.optional(v.string()),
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
        page: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [1] }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [1] }),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1SubAccountFuturesInternalTransfer: t.procedure
    .input(
      v.object({
        email: v.string(),
        futuresType: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [2] }),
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
        page: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [1] }),
          ),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1SubAccountFuturesInternalTransfer: t.procedure
    .input(
      v.object({
        fromEmail: v.string(),
        toEmail: v.string(),
        futuresType: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [2] }),
        ),
        asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
        amount: v.pipe(v.number(), v.metadata({ examples: ['1.01'] })),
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
        success: v.boolean(),
        txnId: v.pipe(v.string(), v.metadata({ examples: ['2934662589'] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV3SubAccountAssets: t.procedure
    .input(
      v.object({
        email: v.string(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1SubAccountSpotSummary: t.procedure
    .input(
      v.object({
        email: v.optional(v.string()),
        page: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [1] }),
          ),
        ),
        size: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1CapitalDepositSubAddress: t.procedure
    .input(
      v.object({
        email: v.string(),
        coin: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
        network: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BTC'] }))),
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
        address: v.pipe(
          v.string(),
          v.metadata({ examples: ['TDunhSa7jkTNuKrusUTU1MUHtqXoBPKETV'] }),
        ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1CapitalDepositSubHisrec: t.procedure
    .input(
      v.object({
        email: v.string(),
        coin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
        status: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1CapitalDepositCreditApply: t.procedure
    .input(
      v.object({
        depositId: v.optional(
          v.pipe(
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
        txId: v.optional(v.string()),
        subAccountId: v.optional(
          v.pipe(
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
        subUserId: v.optional(
          v.pipe(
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
        code: v.pipe(v.string(), v.metadata({ examples: ['000000'] })),
        message: v.pipe(v.string(), v.metadata({ examples: ['success'] })),
        data: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
        success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1AssetWalletBalance: t.procedure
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
          activate: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          balance: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
          walletName: v.pipe(v.string(), v.metadata({ examples: ['Spot'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1AssetCustodyTransferHistory: t.procedure
    .input(
      v.object({
        email: v.pipe(v.string(), v.metadata({ examples: ['alice@test.com'] })),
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
          v.metadata({ examples: [1695205406000] }),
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
          v.metadata({ examples: [1695205396000] }),
        ),
        type: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Delegate'] }))),
        asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
        current: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [1] }),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [100] }),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1CapitalDepositAddressList: t.procedure
    .input(
      v.object({
        coin: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
        network: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BTC'] }))),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1SpotDelistSchedule: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1CapitalWithdrawAddressList: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1AccountInfo: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1SubAccountStatus: t.procedure
    .input(
      v.object({
        email: v.optional(v.string()),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1SubAccountMarginEnable: t.procedure
    .input(
      v.object({
        email: v.string(),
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
        email: v.pipe(v.string(), v.metadata({ examples: ['123@test.com'] })),
        isMarginEnabled: v.boolean(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1SubAccountMarginAccount: t.procedure
    .input(
      v.object({
        email: v.string(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1SubAccountMarginAccountSummary: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1SubAccountFuturesEnable: t.procedure
    .input(
      v.object({
        email: v.string(),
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
        email: v.pipe(v.string(), v.metadata({ examples: ['123@test.com'] })),
        isFuturesEnabled: v.boolean(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1SubAccountFuturesAccount: t.procedure
    .input(
      v.object({
        email: v.pipe(v.string(), v.metadata({ examples: ['alice@test.com'] })),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1SubAccountFuturesAccountSummary: t.procedure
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
            totalOpenOrderInitialMargin: v.pipe(
              v.string(),
              v.metadata({ examples: ['9.00000000'] }),
            ),
            totalPositionInitialMargin: v.pipe(
              v.string(),
              v.metadata({ examples: ['0.00000000'] }),
            ),
            totalUnrealizedProfit: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
            totalWalletBalance: v.pipe(v.string(), v.metadata({ examples: ['22.12659734'] })),
            asset: v.pipe(v.string(), v.metadata({ examples: ['USD'] })),
          }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1SubAccountFuturesPositionRisk: t.procedure
    .input(
      v.object({
        email: v.string(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1SubAccountFuturesTransfer: t.procedure
    .input(
      v.object({
        email: v.string(),
        asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
        amount: v.pipe(v.number(), v.metadata({ examples: ['1.01'] })),
        type: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(4),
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
    .output(v.object({ txnId: v.pipe(v.string(), v.metadata({ examples: ['2966662589'] })) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1SubAccountMarginTransfer: t.procedure
    .input(
      v.object({
        email: v.string(),
        asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
        amount: v.pipe(v.number(), v.metadata({ examples: ['1.01'] })),
        type: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(2),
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
    .output(v.object({ txnId: v.pipe(v.string(), v.metadata({ examples: ['2966662589'] })) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1SubAccountTransferSubToSub: t.procedure
    .input(
      v.object({
        toEmail: v.string(),
        asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
        amount: v.pipe(v.number(), v.metadata({ examples: ['1.01'] })),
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
    .output(v.object({ txnId: v.pipe(v.string(), v.metadata({ examples: ['2966662589'] })) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1SubAccountTransferSubToMaster: t.procedure
    .input(
      v.object({
        asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
        amount: v.pipe(v.number(), v.metadata({ examples: ['1.01'] })),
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
    .output(v.object({ txnId: v.pipe(v.string(), v.metadata({ examples: ['2966662589'] })) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1SubAccountTransferSubUserHistory: t.procedure
    .input(
      v.object({
        asset: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
        type: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1SubAccountUniversalTransfer: t.procedure
    .input(
      v.object({
        fromEmail: v.optional(v.string()),
        toEmail: v.optional(v.string()),
        clientTranId: v.optional(v.string()),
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
        page: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [1] }),
          ),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1SubAccountUniversalTransfer: t.procedure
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
        amount: v.pipe(v.number(), v.metadata({ examples: ['1.01'] })),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV2SubAccountFuturesAccount: t.procedure
    .input(
      v.object({
        email: v.string(),
        futuresType: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [1] }),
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
    .output(v.union([SubAccountUSDTFuturesDetailsSchema, SubAccountCOINFuturesDetailsSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV2SubAccountFuturesAccountSummary: t.procedure
    .input(
      v.object({
        futuresType: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [1] }),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [1] }),
          ),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
    .output(v.union([SubAccountUSDTFuturesSummarySchema, SubAccountCOINFuturesSummarySchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV2SubAccountFuturesPositionRisk: t.procedure
    .input(
      v.object({
        email: v.string(),
        futuresType: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [1] }),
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
      v.union([SubAccountUSDTFuturesPositionRiskSchema, SubAccountCOINFuturesPositionRiskSchema]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1SubAccountBlvtEnable: t.procedure
    .input(
      v.object({
        email: v.string(),
        enableBlvt: v.boolean(),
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
        email: v.pipe(v.string(), v.metadata({ examples: ['123@test.com'] })),
        enableBlvt: v.boolean(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1ManagedSubaccountDeposit: t.procedure
    .input(
      v.object({
        toEmail: v.string(),
        asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
        amount: v.pipe(v.number(), v.metadata({ examples: ['1.01'] })),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1ManagedSubaccountAsset: t.procedure
    .input(
      v.object({
        email: v.string(),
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
          coin: v.pipe(v.string(), v.metadata({ examples: ['INJ'] })),
          name: v.pipe(v.string(), v.metadata({ examples: ['Injective Protocol'] })),
          totalBalance: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
          availableBalance: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
          inOrder: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
          btcValue: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1ManagedSubaccountWithdraw: t.procedure
    .input(
      v.object({
        fromEmail: v.string(),
        asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
        amount: v.pipe(v.number(), v.metadata({ examples: ['1.01'] })),
        transferDate: v.optional(
          v.pipe(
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1ManagedSubaccountAccountSnapshot: t.procedure
    .input(
      v.object({
        email: v.string(),
        type: v.pipe(v.string(), v.metadata({ examples: ['SPOT'] })),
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
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1ManagedSubaccountQueryTransLogForInvestor: t.procedure
    .input(
      v.object({
        email: v.string(),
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
        page: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [1] }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1ManagedSubaccountQueryTransLogForTradeParent: t.procedure
    .input(
      v.object({
        email: v.string(),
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
        page: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [1] }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1ManagedSubaccountFetchFutureAsset: t.procedure
    .input(
      v.object({
        email: v.string(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1ManagedSubaccountMarginAsset: t.procedure
    .input(
      v.object({
        email: v.string(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1ManagedSubaccountInfo: t.procedure
    .input(
      v.object({
        email: v.string(),
        page: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
              v.pipe(
                v.string(),
                v.metadata({ examples: ['test_0_virtual@kq3kno9imanagedsub.com'] }),
              ),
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
            bindParentEmail: v.pipe(
              v.string(),
              v.metadata({ examples: ['wdyw8xsh8pey@test.com'] }),
            ),
            isSubUserEnabled: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
            isUserActive: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
            isMarginEnabled: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
            isFutureEnabled: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
            isSignedLVTRiskAgreement: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1ManagedSubaccountDepositAddress: t.procedure
    .input(
      v.object({
        email: v.string(),
        coin: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
        network: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BTC'] }))),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1ManagedSubaccountQueryTransLog: t.procedure
    .input(
      v.object({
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
        page: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [1] }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1SubAccountSubAccountApiIpRestriction: t.procedure
    .input(
      v.object({
        email: v.string(),
        subAccountApiKey: v.string(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSapiV1SubAccountSubAccountApiIpRestrictionIpList: t.procedure
    .input(
      v.object({
        email: v.string(),
        subAccountApiKey: v.string(),
        ipAddress: v.optional(v.string()),
        thirdPartyName: v.optional(v.string()),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1SubAccountTransactionStatistics: t.procedure
    .input(
      v.object({
        email: v.string(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1SubAccountEoptionsEnable: t.procedure
    .input(
      v.object({
        email: v.string(),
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
        email: v.pipe(v.string(), v.metadata({ examples: ['alice@test.com'] })),
        isEOptionsEnabled: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV2SubAccountSubAccountApiIpRestriction: t.procedure
    .input(
      v.object({
        email: v.string(),
        subAccountApiKey: v.string(),
        status: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
        thirdPartyName: v.optional(v.string()),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV4SubAccountAssets: t.procedure
    .input(
      v.object({
        email: v.string(),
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
        balances: v.array(
          v.object({
            asset: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
            free: v.pipe(v.string(), v.metadata({ examples: ['10000'] })),
            locked: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
          }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSapiV1UserDataStream: t.procedure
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
  postSapiV1UserDataStream: t.procedure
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
  deleteSapiV1UserDataStream: t.procedure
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
  putSapiV1UserDataStreamIsolated: t.procedure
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
  postSapiV1UserDataStreamIsolated: t.procedure
    .output(
      v.object({
        listenKey: v.pipe(
          v.string(),
          v.metadata({
            examples: ['T3ee22BIYuWqmvne0HNq2A2WsFlEtLhvWCtItw6ffhhdmjifQ2tRbuKkTHhr'],
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSapiV1UserDataStreamIsolated: t.procedure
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
  getSapiV1FiatOrders: t.procedure
    .input(
      v.object({
        transactionType: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
          v.maxValue(1),
        ),
        beginTime: v.optional(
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
            v.metadata({ examples: [1626144956000] }),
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
        page: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [1] }),
          ),
        ),
        rows: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [300] }),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1FiatPayments: t.procedure
    .input(
      v.object({
        transactionType: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
          v.maxValue(1),
        ),
        beginTime: v.optional(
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
            v.metadata({ examples: [1626144956000] }),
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
        page: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [1] }),
          ),
        ),
        rows: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [300] }),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1LendingProjectList: t.procedure
    .input(
      v.object({
        asset: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
        type: v.picklist(['ACTIVITY', 'CUSTOMIZED_FIXED']),
        status: v.optional(v.picklist(['ALL', 'SUBSCRIBABLE', 'UNSUBSCRIBABLE'])),
        isSortAsc: v.optional(v.boolean()),
        sortBy: v.optional(v.picklist(['START_TIME', 'LOT_SIZE', 'INTEREST_RATE', 'DURATION'])),
        current: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [1] }),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [100] }),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1LendingCustomizedFixedPurchase: t.procedure
    .input(
      v.object({
        projectId: v.string(),
        lot: v.string(),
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
    .output(v.object({ purchaseId: v.pipe(v.string(), v.metadata({ examples: ['18356'] })) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1LendingProjectPositionList: t.procedure
    .input(
      v.object({
        asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
        projectId: v.optional(v.string()),
        status: v.optional(v.picklist(['ALL', 'SUBSCRIBABLE', 'UNSUBSCRIBABLE'])),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1LendingPositionChanged: t.procedure
    .input(
      v.object({
        projectId: v.string(),
        lot: v.string(),
        positionId: v.optional(v.string()),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1MiningPubAlgoList: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1MiningPubCoinList: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1MiningWorkerDetail: t.procedure
    .input(
      v.object({
        algo: v.string(),
        userName: v.string(),
        workerName: v.string(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1MiningWorkerList: t.procedure
    .input(
      v.object({
        algo: v.string(),
        userName: v.string(),
        pageIndex: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        sort: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        sortColumn: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        workerStatus: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1MiningPaymentList: t.procedure
    .input(
      v.object({
        algo: v.string(),
        userName: v.string(),
        coin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
        startDate: v.optional(v.string()),
        endDate: v.optional(v.string()),
        pageIndex: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        pageSize: v.optional(v.string()),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1MiningPaymentOther: t.procedure
    .input(
      v.object({
        algo: v.string(),
        userName: v.string(),
        coin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
        startDate: v.optional(v.string()),
        endDate: v.optional(v.string()),
        pageIndex: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        pageSize: v.optional(v.string()),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1MiningHashTransferConfigDetailsList: t.procedure
    .input(
      v.object({
        pageIndex: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        pageSize: v.optional(v.string()),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1MiningHashTransferProfitDetails: t.procedure
    .input(
      v.object({
        configId: v.string(),
        userName: v.string(),
        pageIndex: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        pageSize: v.optional(v.string()),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1MiningHashTransferConfig: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1MiningHashTransferConfigCancel: t.procedure
    .input(
      v.object({
        configId: v.string(),
        userName: v.string(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1MiningStatisticsUserStatus: t.procedure
    .input(
      v.object({
        algo: v.string(),
        userName: v.string(),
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
          dayHashRate: v.pipe(
            v.string(),
            v.metadata({ examples: ['214289268068874127.65000000'] }),
          ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1MiningStatisticsUserList: t.procedure
    .input(
      v.object({
        algo: v.string(),
        userName: v.string(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1MiningPaymentUid: t.procedure
    .input(
      v.object({
        algo: v.string(),
        startDate: v.optional(v.string()),
        endDate: v.optional(v.string()),
        pageIndex: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        pageSize: v.optional(v.string()),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1FuturesTransfer: t.procedure
    .input(
      v.object({
        asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
        startTime: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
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
        current: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [1] }),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [100] }),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1FuturesTransfer: t.procedure
    .input(
      v.object({
        asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
        amount: v.pipe(v.number(), v.metadata({ examples: ['1.01'] })),
        type: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1FuturesHistDataLink: t.procedure
    .input(
      v.object({
        symbol: v.pipe(v.string(), v.metadata({ examples: ['BTCUSDT'] })),
        dataType: v.pipe(v.picklist(['T_DEPTH', 'S_DEPTH']), v.metadata({ examples: ['T_DEPTH'] })),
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
        data: v.array(
          v.object({
            day: v.pipe(v.string(), v.metadata({ examples: ['2023-06-30'] })),
            url: v.pipe(
              v.string(),
              v.metadata({
                examples: [
                  'https://bin-prod-user-rebate-bucket.s3.ap-northeast-1.amazonaws.com/xxx',
                ],
              }),
            ),
          }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1AlgoFuturesNewOrderVp: t.procedure
    .input(
      v.object({
        symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
        side: v.pipe(v.picklist(['SELL', 'BUY']), v.metadata({ examples: ['SELL'] })),
        positionSide: v.optional(
          v.pipe(v.picklist(['BOTH', 'LONG', 'SHORT']), v.metadata({ examples: ['BOTH'] })),
        ),
        quantity: v.number(),
        urgency: v.pipe(v.picklist(['LOW', 'MEDIUM', 'HIGH']), v.metadata({ examples: ['LOW'] })),
        clientAlgoId: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['00358ce6a268403398bd34eaa36dffe7'] })),
        ),
        reduceOnly: v.optional(v.boolean()),
        limitPrice: v.optional(v.number()),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1AlgoFuturesNewOrderTwap: t.procedure
    .input(
      v.object({
        symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
        side: v.pipe(v.picklist(['SELL', 'BUY']), v.metadata({ examples: ['SELL'] })),
        positionSide: v.optional(
          v.pipe(v.picklist(['BOTH', 'LONG', 'SHORT']), v.metadata({ examples: ['BOTH'] })),
        ),
        quantity: v.number(),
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
          v.metadata({ examples: [300] }),
        ),
        clientAlgoId: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['00358ce6a268403398bd34eaa36dffe7'] })),
        ),
        reduceOnly: v.optional(v.boolean()),
        limitPrice: v.optional(v.number()),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSapiV1AlgoFuturesOrder: t.procedure
    .input(
      v.object({
        algoId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1AlgoFuturesOpenOrders: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1AlgoFuturesHistoricalOrders: t.procedure
    .input(
      v.object({
        symbol: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] }))),
        side: v.optional(v.pipe(v.picklist(['SELL', 'BUY']), v.metadata({ examples: ['SELL'] }))),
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
        page: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [1] }),
          ),
        ),
        pageSize: v.optional(v.string()),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1AlgoFuturesSubOrders: t.procedure
    .input(
      v.object({
        algoId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [1] }),
          ),
        ),
        pageSize: v.optional(v.string()),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1AlgoSpotNewOrderTwap: t.procedure
    .input(
      v.object({
        symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
        side: v.pipe(v.picklist(['SELL', 'BUY']), v.metadata({ examples: ['SELL'] })),
        quantity: v.pipe(v.number(), v.metadata({ examples: [1] })),
        duration: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [300] }),
        ),
        clientAlgoId: v.optional(v.string()),
        limitPrice: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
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
        clientAlgoId: v.pipe(
          v.string(),
          v.metadata({ examples: ['65ce1630101a480b85915d7e11fd5078'] }),
        ),
        success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
        code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
        msg: v.pipe(v.string(), v.metadata({ examples: ['OK'] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSapiV1AlgoSpotOrder: t.procedure
    .input(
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
          v.metadata({ examples: [1] }),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1AlgoSpotOpenOrders: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1AlgoSpotHistoricalOrders: t.procedure
    .input(
      v.object({
        symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
        side: v.pipe(v.picklist(['SELL', 'BUY']), v.metadata({ examples: ['SELL'] })),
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
        page: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [1] }),
          ),
        ),
        pageSize: v.optional(v.string()),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1AlgoSpotSubOrders: t.procedure
    .input(
      v.object({
        algoId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [1] }),
          ),
        ),
        pageSize: v.optional(v.string()),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1PortfolioAccount: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1PortfolioCollateralRate: t.procedure
    .output(
      v.array(
        v.object({
          asset: v.pipe(v.string(), v.metadata({ examples: ['USDC'] })),
          collateralRate: v.pipe(v.string(), v.metadata({ examples: ['1.0000'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV2PortfolioCollateralRate: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1PortfolioPmLoan: t.procedure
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
      v.object({
        asset: v.pipe(v.string(), v.metadata({ examples: ['BUSD'] })),
        amount: v.pipe(v.string(), v.metadata({ examples: ['579.45'] })),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1PortfolioRepay: t.procedure
    .input(
      v.object({
        from: v.optional(v.pipe(v.string(), v.metadata({ examples: ['SPOT'] }))),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1PortfolioInterestHistory: t.procedure
    .input(
      v.object({
        asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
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
        size: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [100] }),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1PortfolioAssetIndexPrice: t.procedure
    .input(v.partial(v.object({ asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })) })))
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1PortfolioAutoCollection: t.procedure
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
    .output(v.object({ msg: v.pipe(v.string(), v.metadata({ examples: ['success'] })) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1PortfolioBnbTransfer: t.procedure
    .input(
      v.object({
        transferSide: v.pipe(v.picklist(['TO_UM', 'FROM_UM']), v.metadata({ examples: ['TO_UM'] })),
        amount: v.pipe(v.number(), v.metadata({ examples: ['1.01'] })),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1PortfolioRepayFuturesSwitch: t.procedure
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
    .output(v.object({ autoRepay: v.pipe(v.boolean(), v.metadata({ examples: [true] })) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1PortfolioRepayFuturesSwitch: t.procedure
    .input(
      v.object({
        autoRepay: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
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
    .output(v.object({ msg: v.pipe(v.string(), v.metadata({ examples: ['success'] })) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1PortfolioRepayFuturesNegativeBalance: t.procedure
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
    .output(v.object({ msg: v.pipe(v.string(), v.metadata({ examples: ['success'] })) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1PortfolioMarginAssetLeverage: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1PortfolioAssetCollection: t.procedure
    .input(
      v.object({
        asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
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
    .output(v.object({ msg: v.pipe(v.string(), v.metadata({ examples: ['success'] })) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1BlvtTokenInfo: t.procedure
    .input(v.partial(v.object({ tokenName: v.string() })))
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1BlvtSubscribe: t.procedure
    .input(
      v.object({
        tokenName: v.string(),
        cost: v.number(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1BlvtSubscribeRecord: t.procedure
    .input(
      v.object({
        tokenName: v.optional(v.string()),
        id: v.optional(
          v.pipe(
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1BlvtRedeem: t.procedure
    .input(
      v.object({
        tokenName: v.string(),
        amount: v.pipe(v.number(), v.metadata({ examples: ['1.01'] })),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1BlvtRedeemRecord: t.procedure
    .input(
      v.object({
        tokenName: v.optional(v.string()),
        id: v.optional(
          v.pipe(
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
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1BlvtUserLimit: t.procedure
    .input(
      v.object({
        tokenName: v.optional(v.string()),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1C2cOrderMatchListUserOrderHistory: t.procedure
    .input(
      v.object({
        tradeType: v.picklist(['BUY', 'SELL']),
        startTimestamp: v.optional(
          v.pipe(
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
        endTimestamp: v.optional(
          v.pipe(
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
        page: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [1] }),
          ),
        ),
        rows: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1LoanVipOngoingOrders: t.procedure
    .input(
      v.object({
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
        collateralAccountId: v.optional(
          v.pipe(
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
        loanCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BUSD'] }))),
        collateralCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
        current: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [1] }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [10] }),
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
            collateralAccountId: v.pipe(
              v.string(),
              v.metadata({ examples: ['12345678, 23456789'] }),
            ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1LoanVipRepay: t.procedure
    .input(
      v.object({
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
        amount: v.pipe(v.number(), v.metadata({ examples: ['1.01'] })),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1LoanVipRepayHistory: t.procedure
    .input(
      v.object({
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
        loanCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BUSD'] }))),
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
        current: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [1] }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [10] }),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1LoanVipCollateralAccount: t.procedure
    .input(
      v.object({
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
        collateralAccountId: v.optional(
          v.pipe(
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1LoanVipBorrow: t.procedure
    .input(
      v.object({
        loanAccountId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        loanCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BUSD'] }))),
        loanAmount: v.pipe(
          v.number(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        collateralAccountId: v.string(),
        collateralCoin: v.string(),
        isFlexibleRate: v.pipe(v.picklist(['TRUE', 'FALSE']), v.metadata({ examples: ['TRUE'] })),
        loanTerm: v.optional(v.pipe(v.number(), v.integer())),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1LoanVipLoanableData: t.procedure
    .input(
      v.object({
        loanCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BUSD'] }))),
        vipLevel: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [1] }),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1LoanVipCollateralData: t.procedure
    .input(
      v.object({
        collateralCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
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
        rows: v.array(
          v.object({
            collateralCoin: v.pipe(v.string(), v.metadata({ examples: ['BUSD'] })),
            _1stCollateralRatio: v.pipe(v.string(), v.metadata({ examples: ['100%'] })),
            _1stCollateralRange: v.pipe(v.string(), v.metadata({ examples: ['1-10000000'] })),
            _2ndCollateralRatio: v.pipe(v.string(), v.metadata({ examples: ['80%'] })),
            _2ndCollateralRange: v.pipe(
              v.string(),
              v.metadata({ examples: ['10000000-100000000'] }),
            ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1LoanVipRequestData: t.procedure
    .input(
      v.object({
        current: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1LoanVipRequestInterestRate: t.procedure
    .input(
      v.object({
        loanCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BUSD'] }))),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1LoanVipRenew: t.procedure
    .input(
      v.object({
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
        loanTerm: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [30] })),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1LoanIncome: t.procedure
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
            v.metadata({ examples: [20] }),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1LoanBorrow: t.procedure
    .input(
      v.object({
        loanCoin: v.pipe(v.string(), v.metadata({ examples: ['BUSD'] })),
        loanAmount: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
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
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [50.5] }),
          ),
        ),
        loanTerm: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [30] }),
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
        loanCoin: v.pipe(v.string(), v.metadata({ examples: ['BUSD'] })),
        loanAmount: v.pipe(v.string(), v.metadata({ examples: ['100.5'] })),
        collateralCoin: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
        collateralAmount: v.pipe(v.string(), v.metadata({ examples: ['50.5'] })),
        hourlyInterestRate: v.pipe(v.string(), v.metadata({ examples: ['0.001234'] })),
        orderId: v.pipe(v.string(), v.metadata({ examples: ['100000001'] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1LoanBorrowHistory: t.procedure
    .input(
      v.object({
        orderId: v.optional(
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
            v.metadata({ examples: [10] }),
          ),
        ),
        loanCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BUSD'] }))),
        collateralCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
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
        current: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [1] }),
          ),
        ),
        limit: v.optional(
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
            v.metadata({ examples: [10] }),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1LoanOngoingOrders: t.procedure
    .input(
      v.object({
        orderId: v.optional(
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
            v.metadata({ examples: [10] }),
          ),
        ),
        loanCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BUSD'] }))),
        collateralCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
        current: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [1] }),
          ),
        ),
        limit: v.optional(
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
            v.metadata({ examples: [10] }),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1LoanRepay: t.procedure
    .input(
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
          v.metadata({ examples: [123456789] }),
        ),
        amount: v.pipe(v.number(), v.metadata({ examples: [100.5] })),
        type: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [1] }),
          ),
        ),
        collateralReturn: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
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
    .output(v.union([RepaymentInfoSchema, RepaymentInfo2Schema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1LoanRepayHistory: t.procedure
    .input(
      v.object({
        orderId: v.optional(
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
            v.metadata({ examples: [10] }),
          ),
        ),
        loanCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BUSD'] }))),
        collateralCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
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
        current: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [1] }),
          ),
        ),
        limit: v.optional(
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
            v.metadata({ examples: [10] }),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1LoanAdjustLtv: t.procedure
    .input(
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
          v.metadata({ examples: [123456789] }),
        ),
        amount: v.pipe(v.number(), v.metadata({ examples: [100.5] })),
        direction: v.pipe(
          v.picklist(['ADDITIONAL', 'REDUCED']),
          v.metadata({ examples: ['ADDITIONAL'] }),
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
        loanCoin: v.pipe(v.string(), v.metadata({ examples: ['BUSD'] })),
        collateralCoin: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
        direction: v.pipe(v.string(), v.metadata({ examples: ['ADDITIONAL'] })),
        amount: v.pipe(v.string(), v.metadata({ examples: ['5.235'] })),
        currentLTV: v.pipe(v.string(), v.metadata({ examples: ['0.52'] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1LoanLtvAdjustmentHistory: t.procedure
    .input(
      v.object({
        orderId: v.optional(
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
            v.metadata({ examples: [10] }),
          ),
        ),
        loanCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BUSD'] }))),
        collateralCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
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
        current: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [1] }),
          ),
        ),
        limit: v.optional(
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
            v.metadata({ examples: [10] }),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1LoanLoanableData: t.procedure
    .input(
      v.object({
        loanCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BUSD'] }))),
        vipLevel: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [1] }),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1LoanCollateralData: t.procedure
    .input(
      v.object({
        collateralCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
        vipLevel: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [1] }),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1LoanRepayCollateralRate: t.procedure
    .input(
      v.object({
        loanCoin: v.pipe(v.string(), v.metadata({ examples: ['BUSD'] })),
        collateralCoin: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
        repayAmount: v.pipe(
          v.number(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1LoanCustomizeMarginCall: t.procedure
    .input(
      v.object({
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
        collateralCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
        marginCall: v.pipe(
          v.number(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV2LoanFlexibleBorrow: t.procedure
    .input(
      v.object({
        loanCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BUSD'] }))),
        loanAmount: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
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
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [50.5] }),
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
        loanCoin: v.pipe(v.string(), v.metadata({ examples: ['BUSD'] })),
        loanAmount: v.pipe(v.string(), v.metadata({ examples: ['100.5'] })),
        collateralCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
        collateralAmount: v.pipe(v.string(), v.metadata({ examples: ['50.5'] })),
        status: v.pipe(v.string(), v.metadata({ examples: ['Succeeds'] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV2LoanFlexibleOngoingOrders: t.procedure
    .input(
      v.object({
        loanCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BUSD'] }))),
        collateralCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
        current: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV2LoanFlexibleBorrowHistory: t.procedure
    .input(
      v.object({
        loanCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BUSD'] }))),
        collateralCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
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
        current: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV2LoanFlexibleRepay: t.procedure
    .input(
      v.object({
        loanCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BUSD'] }))),
        collateralCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
        repayAmount: v.pipe(
          v.number(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        collateralReturn: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
        fullRepayment: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV2LoanFlexibleRepayHistory: t.procedure
    .input(
      v.object({
        loanCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BUSD'] }))),
        collateralCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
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
        current: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV2LoanFlexibleAdjustLtv: t.procedure
    .input(
      v.object({
        loanCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BUSD'] }))),
        collateralCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
        adjustmentAmount: v.pipe(
          v.number(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        direction: v.picklist(['ADDITIONAL', 'REDUCED']),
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
        loanCoin: v.pipe(v.string(), v.metadata({ examples: ['BUSD'] })),
        collateralCoin: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
        direction: v.pipe(v.string(), v.metadata({ examples: ['ADDITIONAL'] })),
        adjustmentAmount: v.pipe(v.string(), v.metadata({ examples: ['5.235'] })),
        currentLTV: v.pipe(v.string(), v.metadata({ examples: ['0.235'] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV2LoanFlexibleLtvAdjustmentHistory: t.procedure
    .input(
      v.object({
        loanCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BUSD'] }))),
        collateralCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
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
        current: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV2LoanFlexibleLoanableData: t.procedure
    .input(
      v.object({
        loanCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BUSD'] }))),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV2LoanFlexibleCollateralData: t.procedure
    .input(
      v.object({
        collateralCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1PayTransactions: t.procedure
    .input(
      v.object({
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
            v.metadata({ examples: [100] }),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1ConvertExchangeInfo: t.procedure
    .input(
      v.partial(
        v.object({
          fromAsset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
          toAsset: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
        }),
      ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1ConvertAssetInfo: t.procedure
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
          asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
          fraction: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [8] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1ConvertGetQuote: t.procedure
    .input(
      v.object({
        fromAsset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
        toAsset: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
        fromAmount: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        toAmount: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1ConvertAcceptQuote: t.procedure
    .input(
      v.object({
        quoteId: v.pipe(v.string(), v.metadata({ examples: [1000] })),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1ConvertOrderStatus: t.procedure
    .input(
      v.object({
        orderId: v.optional(v.pipe(v.string(), v.metadata({ examples: [1000] }))),
        quoteId: v.optional(v.pipe(v.string(), v.metadata({ examples: [1000] }))),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1ConvertLimitPlaceOrder: t.procedure
    .input(
      v.object({
        baseAsset: v.pipe(v.string(), v.metadata({ examples: ['BUSD'] })),
        quoteAsset: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
        limitPrice: v.number(),
        baseAmount: v.optional(v.number()),
        quoteAmount: v.optional(v.number()),
        side: v.pipe(v.picklist(['SELL', 'BUY']), v.metadata({ examples: ['SELL'] })),
        walletType: v.optional(
          v.pipe(
            v.picklist(['SPOT', 'FUNDING', 'SPOT_FUNDING']),
            v.metadata({ examples: ['SPOT'] }),
          ),
        ),
        expiredType: v.optional(
          v.pipe(v.picklist(['1_D', '3_D', '7_D', '30_D']), v.metadata({ examples: ['1_D'] })),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1ConvertLimitCancelOrder: t.procedure
    .input(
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1ConvertLimitQueryOpenOrders: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1ConvertTradeFlow: t.procedure
    .input(
      v.object({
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
          v.metadata({ examples: [1624248872184] }),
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
          v.metadata({ examples: [1624248872185] }),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [100] }),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1RebateTaxQuery: t.procedure
    .input(
      v.object({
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
        page: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [1] }),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1NftHistoryTransactions: t.procedure
    .input(
      v.object({
        orderType: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [1] }),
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
            v.metadata({ examples: [50] }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [1] }),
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
                contractAddress: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['MYSTERY_BOX0000087'] }),
                ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1NftHistoryDeposit: t.procedure
    .input(
      v.object({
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
            v.metadata({ examples: [50] }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [1] }),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1NftHistoryWithdraw: t.procedure
    .input(
      v.object({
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
            v.metadata({ examples: [50] }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [1] }),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1NftUserGetAsset: t.procedure
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [50] }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [1] }),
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
        total: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [347] }),
        ),
        list: v.array(
          v.object({
            network: v.pipe(v.string(), v.metadata({ examples: ['BSC'] })),
            contractAddress: v.pipe(
              v.string(),
              v.metadata({ examples: ['REGULAR11234567891779'] }),
            ),
            tokenId: v.pipe(v.string(), v.metadata({ examples: ['100900000017'] })),
          }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1GiftcardCreateCode: t.procedure
    .input(
      v.object({
        token: v.string(),
        amount: v.number(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1GiftcardRedeemCode: t.procedure
    .input(
      v.object({
        code: v.string(),
        externalUid: v.optional(v.string()),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1GiftcardVerify: t.procedure
    .input(
      v.object({
        referenceNo: v.string(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1GiftcardCryptographyRsaPublicKey: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1GiftcardBuyCode: t.procedure
    .input(
      v.object({
        baseToken: v.string(),
        faceToken: v.string(),
        baseTokenAmount: v.number(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1GiftcardBuyCodeTokenLimit: t.procedure
    .input(
      v.object({
        baseToken: v.string(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1LendingAutoInvestTargetAssetList: t.procedure
    .input(
      v.object({
        targetAsset: v.optional(v.string()),
        size: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [100] }),
          ),
        ),
        current: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [1] }),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1LendingAutoInvestTargetAssetRoiList: t.procedure
    .input(
      v.object({
        targetAsset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
        hisRoiType: v.pipe(v.string(), v.metadata({ examples: ['FIVE_YEAR'] })),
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
          date: v.pipe(v.string(), v.metadata({ examples: ['1648378800000'] })),
          simulateRoi: v.pipe(v.string(), v.metadata({ examples: ['1.75'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1LendingAutoInvestAllAsset: t.procedure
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
      v.object({
        targetAssets: v.array(v.pipe(v.string(), v.metadata({ examples: [['BTC', 'BNB']] }))),
        sourceAssets: v.array(v.pipe(v.string(), v.metadata({ examples: [['BTC', 'BNB']] }))),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1LendingAutoInvestSourceAssetList: t.procedure
    .input(
      v.object({
        targetAsset: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BTC'] }))),
        indexId: v.optional(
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
        usageType: v.pipe(v.string(), v.metadata({ examples: ['RECURRING'] })),
        flexibleAllowedToUse: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1LendingAutoInvestPlanAdd: t.procedure
    .input(
      v.object({
        sourceType: v.pipe(
          v.picklist(['MAIN_SITE', 'TR']),
          v.metadata({ examples: ['MAIN_SITE'] }),
        ),
        requestId: v.optional(v.string()),
        planType: v.pipe(
          v.picklist(['SINGLE', 'PORTFOLIO', 'INDEX']),
          v.metadata({ examples: ['SINGLE'] }),
        ),
        IndexId: v.optional(
          v.pipe(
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
        subscriptionAmount: v.pipe(
          v.number(),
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
        subscriptionStartDay: v.optional(v.pipe(v.number(), v.integer())),
        subscriptionStartWeekday: v.optional(
          v.picklist(['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN']),
        ),
        subscriptionStartTime: v.pipe(v.number(), v.integer()),
        sourceAsset: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
        flexibleAllowedToUse: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
        details: v.array(
          v.partial(
            v.object({
              targetAsset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
              percentage: v.pipe(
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1LendingAutoInvestPlanEdit: t.procedure
    .input(
      v.object({
        planId: v.pipe(v.number(), v.integer()),
        subscriptionAmount: v.pipe(
          v.number(),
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
        subscriptionStartDay: v.optional(v.pipe(v.number(), v.integer())),
        subscriptionStartWeekday: v.optional(
          v.picklist(['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN']),
        ),
        subscriptionStartTime: v.pipe(v.number(), v.integer()),
        sourceAsset: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
        flexibleAllowedToUse: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
        details: v.optional(
          v.array(
            v.partial(
              v.object({
                targetAsset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
                percentage: v.pipe(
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1LendingAutoInvestPlanEditStatus: t.procedure
    .input(
      v.object({
        planId: v.pipe(v.number(), v.integer()),
        status: v.picklist(['ONGOING', 'PAUSED', 'REMOVED']),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1LendingAutoInvestPlanList: t.procedure
    .input(
      v.object({
        planType: v.string(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1LendingAutoInvestPlanId: t.procedure
    .input(
      v.object({
        planId: v.optional(
          v.pipe(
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
        requestId: v.optional(v.string()),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1LendingAutoInvestHistoryList: t.procedure
    .input(
      v.object({
        planId: v.optional(
          v.pipe(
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
        targetAsset: v.optional(v.number()),
        planType: v.optional(v.picklist(['SINGLE', 'PORTFOLIO', 'INDEX', 'ALL'])),
        size: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [100] }),
          ),
        ),
        current: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [1] }),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1LendingAutoInvestIndexInfo: t.procedure
    .input(
      v.object({
        indexId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1LendingAutoInvestIndexUserSummary: t.procedure
    .input(
      v.object({
        indexId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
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
              v.description(
                'total source asset invested for this target asset in equivilent of USD',
              ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1LendingAutoInvestOneOff: t.procedure
    .input(
      v.object({
        sourceType: v.pipe(v.string(), v.metadata({ examples: ['MAIN_SITE'] })),
        requestId: v.optional(v.pipe(v.string(), v.metadata({ examples: ['TR12354859'] }))),
        subscriptionAmount: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.metadata({ examples: [10.1] }),
        ),
        sourceAsset: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
        flexibleAllowedToUse: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
        planId: v.optional(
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
            v.metadata({ examples: [12345] }),
          ),
        ),
        indexId: v.optional(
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
        details: v.optional(
          v.array(
            v.partial(
              v.object({
                targetAsset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
                percentage: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [40] })),
              }),
            ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1LendingAutoInvestOneOffStatus: t.procedure
    .input(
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
        requestId: v.optional(v.pipe(v.string(), v.metadata({ examples: ['TR12354859'] }))),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1LendingAutoInvestRedeem: t.procedure
    .input(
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
          v.metadata({ examples: [123456] }),
        ),
        requestId: v.optional(v.pipe(v.string(), v.metadata({ examples: ['TR12354859'] }))),
        redemptionPercentage: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.metadata({ examples: [10] }),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1LendingAutoInvestRedeemHistory: t.procedure
    .input(
      v.object({
        requestId: v.pipe(
          v.pipe(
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
        current: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [1] }),
          ),
        ),
        asset: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BTC'] }))),
        size: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [100] }),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1LendingAutoInvestRebalanceHistory: t.procedure
    .input(
      v.object({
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
        current: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [1] }),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [100] }),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV2EthStakingEthStake: t.procedure
    .input(
      v.object({
        amount: v.number(),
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
        success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
        wbethAmount: v.pipe(v.string(), v.metadata({ examples: ['0.23092091'] })),
        conversionRatio: v.pipe(
          v.string(),
          v.description('ETH amount per 1 WBETH'),
          v.metadata({ examples: ['1.001212342342'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1EthStakingEthRedeem: t.procedure
    .input(
      v.object({
        asset: v.optional(v.string()),
        amount: v.number(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1EthStakingEthHistoryStakingHistory: t.procedure
    .input(
      v.object({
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
        current: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [1] }),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [100] }),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1EthStakingEthHistoryRedemptionHistory: t.procedure
    .input(
      v.object({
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
        current: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [1] }),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [100] }),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1EthStakingEthHistoryRewardsHistory: t.procedure
    .input(
      v.object({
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
        current: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [1] }),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [100] }),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1EthStakingEthQuota: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1EthStakingEthHistoryRateHistory: t.procedure
    .input(
      v.object({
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
        current: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [1] }),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [100] }),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV2EthStakingAccount: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1EthStakingWbethWrap: t.procedure
    .input(
      v.object({
        amount: v.number(),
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
        success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
        wbethAmount: v.pipe(v.string(), v.metadata({ examples: ['0.22330928'] })),
        exchangeRate: v.pipe(v.string(), v.metadata({ examples: ['1.001212343432'] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1EthStakingWbethHistoryWrapHistory: t.procedure
    .input(
      v.object({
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
        current: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [1] }),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [100] }),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1EthStakingWbethHistoryUnwrapHistory: t.procedure
    .input(
      v.object({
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
        current: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [1] }),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [100] }),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1EthStakingEthHistoryWbethRewardsHistory: t.procedure
    .input(
      v.object({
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
        current: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [1] }),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [100] }),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1CopyTradingFuturesUserStatus: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1CopyTradingFuturesLeadSymbol: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1SimpleEarnFlexibleList: t.procedure
    .input(
      v.object({
        asset: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BTC'] }))),
        current: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [1] }),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [100] }),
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
        rows: v.array(
          v.object({
            asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
            latestAnnualPercentageRate: v.pipe(
              v.string(),
              v.metadata({ examples: ['0.05000000'] }),
            ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1SimpleEarnLockedList: t.procedure
    .input(
      v.object({
        asset: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
        current: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [1] }),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [100] }),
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
              subscriptionStartTime: v.pipe(
                v.string(),
                v.metadata({ examples: ['1646182276000'] }),
              ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1SimpleEarnFlexibleSubscribe: t.procedure
    .input(
      v.object({
        productId: v.string(),
        amount: v.number(),
        autoSubscribe: v.optional(v.boolean()),
        sourceAccount: v.optional(v.string()),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1SimpleEarnLockedSubscribe: t.procedure
    .input(
      v.object({
        projectId: v.string(),
        amount: v.number(),
        autoSubscribe: v.optional(v.boolean()),
        sourceAccount: v.optional(v.string()),
        redeemTo: v.optional(v.picklist(['SPOT', 'FLEXIBLE'])),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1SimpleEarnFlexibleRedeem: t.procedure
    .input(
      v.object({
        productId: v.string(),
        redeemAll: v.optional(v.boolean()),
        amount: v.optional(v.number()),
        destAccount: v.optional(v.string()),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1SimpleEarnLockedRedeem: t.procedure
    .input(
      v.object({
        positionId: v.string(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1SimpleEarnFlexiblePosition: t.procedure
    .input(
      v.object({
        asset: v.optional(v.string()),
        productId: v.optional(v.string()),
        current: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [1] }),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [100] }),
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
        rows: v.array(
          v.object({
            totalAmount: v.pipe(v.string(), v.metadata({ examples: ['75.46000000'] })),
            tierAnnualPercentageRate: v.object({
              '0-5BTC': v.pipe(v.number(), v.metadata({ examples: [0.05] })),
              '5-10BTC': v.pipe(v.number(), v.metadata({ examples: [0.03] })),
            }),
            latestAnnualPercentageRate: v.pipe(
              v.string(),
              v.metadata({ examples: ['0.02599895'] }),
            ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1SimpleEarnLockedPosition: t.procedure
    .input(
      v.object({
        asset: v.optional(v.string()),
        positionId: v.optional(v.string()),
        projectId: v.optional(v.string()),
        current: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [1] }),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [100] }),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1SimpleEarnAccount: t.procedure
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
      v.object({
        totalAmountInBTC: v.pipe(v.string(), v.metadata({ examples: ['0.01067982'] })),
        totalAmountInUSDT: v.pipe(v.string(), v.metadata({ examples: ['77.13289230'] })),
        totalFlexibleAmountInBTC: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
        totalFlexibleAmountInUSDT: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
        totalLockedInBTC: v.pipe(v.string(), v.metadata({ examples: ['0.01067982'] })),
        totalLockedInUSDT: v.pipe(v.string(), v.metadata({ examples: ['77.13289230'] })),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1SimpleEarnFlexibleHistorySubscriptionRecord: t.procedure
    .input(
      v.object({
        productId: v.optional(v.string()),
        purchaseId: v.optional(v.string()),
        asset: v.optional(v.string()),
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
        current: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [1] }),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [100] }),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1SimpleEarnLockedHistorySubscriptionRecord: t.procedure
    .input(
      v.object({
        purchaseId: v.optional(v.string()),
        asset: v.optional(v.string()),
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
        current: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [1] }),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [100] }),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1SimpleEarnFlexibleHistoryRedemptionRecord: t.procedure
    .input(
      v.partial(
        v.object({
          productId: v.string(),
          redeemId: v.string(),
          asset: v.string(),
          startTime: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          endTime: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          current: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [1] }),
          ),
          size: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [100] }),
          ),
        }),
      ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1SimpleEarnLockedHistoryRedemptionRecord: t.procedure
    .input(
      v.object({
        positionId: v.optional(v.string()),
        redeemId: v.optional(v.string()),
        asset: v.optional(v.string()),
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
        current: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [1] }),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [100] }),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1SimpleEarnFlexibleHistoryRewardsRecord: t.procedure
    .input(
      v.object({
        productId: v.optional(v.string()),
        asset: v.optional(v.string()),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1SimpleEarnLockedHistoryRewardsRecord: t.procedure
    .input(
      v.object({
        positionId: v.optional(v.string()),
        asset: v.optional(v.string()),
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
        size: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [100] }),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1SimpleEarnFlexibleSetAutoSubscribe: t.procedure
    .input(
      v.object({
        productId: v.string(),
        autoSubscribe: v.boolean(),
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
    .output(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1SimpleEarnLockedSetAutoSubscribe: t.procedure
    .input(
      v.object({
        positionId: v.string(),
        autoSubscribe: v.boolean(),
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
    .output(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1SimpleEarnFlexiblePersonalLeftQuota: t.procedure
    .input(
      v.object({
        productId: v.string(),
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
    .output(v.object({ leftPersonalQuota: v.pipe(v.string(), v.metadata({ examples: ['1000'] })) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1SimpleEarnLockedPersonalLeftQuota: t.procedure
    .input(
      v.object({
        projectId: v.string(),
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
    .output(v.object({ leftPersonalQuota: v.pipe(v.string(), v.metadata({ examples: ['1000'] })) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1SimpleEarnFlexibleSubscriptionPreview: t.procedure
    .input(
      v.object({
        productId: v.string(),
        amount: v.number(),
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
        totalAmount: v.pipe(v.string(), v.metadata({ examples: ['1232.32230982'] })),
        rewardAsset: v.pipe(v.string(), v.metadata({ examples: ['BUSD'] })),
        airDropAsset: v.pipe(v.string(), v.metadata({ examples: ['BETH'] })),
        estDailyBonusRewards: v.pipe(v.string(), v.metadata({ examples: ['0.22759183'] })),
        estDailyRealTimeRewards: v.pipe(v.string(), v.metadata({ examples: ['0.22759183'] })),
        estDailyAirdropRewards: v.pipe(v.string(), v.metadata({ examples: ['0.22759183'] })),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1SimpleEarnLockedSubscriptionPreview: t.procedure
    .input(
      v.object({
        projectId: v.string(),
        amount: v.number(),
        autoSubscribe: v.optional(v.boolean()),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1SimpleEarnLockedSetRedeemOption: t.procedure
    .input(
      v.object({
        positionId: v.string(),
        redeemTo: v.optional(v.picklist(['SPOT', 'FLEXIBLE'])),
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
    .output(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1SimpleEarnFlexibleHistoryRateHistory: t.procedure
    .input(
      v.object({
        productId: v.string(),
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
        current: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [1] }),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [100] }),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1SimpleEarnFlexibleHistoryCollateralRecord: t.procedure
    .input(
      v.object({
        productId: v.optional(v.string()),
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
        current: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [1] }),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [100] }),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1DciProductList: t.procedure
    .input(
      v.object({
        optionType: v.picklist(['CALL', 'PUT']),
        exercisedCoin: v.string(),
        investCoin: v.string(),
        pageSize: v.optional(v.string()),
        pageIndex: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1DciProductSubscribe: t.procedure
    .input(
      v.object({
        id: v.string(),
        orderId: v.string(),
        depositAmount: v.number(),
        autoCompoundPlan: v.picklist(['NONE', 'STANDARD', 'ADVANCE']),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1DciProductPositions: t.procedure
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
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1DciProductAccounts: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1DciProductAutoCompoundEditStatus: t.procedure
    .input(
      v.object({
        positionId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        autoCompoundPlan: v.picklist(['NONE', 'STANDARD', 'ADVANCE']),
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
        positionId: v.pipe(v.string(), v.metadata({ examples: [123456789] })),
        autoCompoundPlan: v.pipe(
          v.string(),
          v.description('NONE, STANDARD, ADVANCED'),
          v.metadata({ examples: ['ADVANCED'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
