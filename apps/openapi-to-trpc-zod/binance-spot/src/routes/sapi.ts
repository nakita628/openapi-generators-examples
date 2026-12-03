import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        asset: z.string().meta({ examples: ['BTC'] }),
        isolatedSymbol: z.string().exactOptional(),
        txId: z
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
        current: z
          .int32()
          .meta({ examples: [1] })
          .exactOptional(),
        size: z
          .int32()
          .meta({ examples: [100] })
          .exactOptional(),
        type: z.string(),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1MarginBorrowRepay: t.procedure
    .input(
      z.object({
        asset: z.string().meta({ examples: ['BTC'] }),
        isIsolated: z.string(),
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        amount: z.number().meta({ examples: ['1.01'] }),
        type: z.string(),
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
        tranId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [100000001] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1MarginTransfer: t.procedure
    .input(
      z.object({
        asset: z
          .string()
          .meta({ examples: ['BNB'] })
          .exactOptional(),
        type: z.enum(['ROLL_IN', 'ROLL_OUT']).exactOptional(),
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
        current: z
          .int32()
          .meta({ examples: [1] })
          .exactOptional(),
        size: z
          .int32()
          .meta({ examples: [100] })
          .exactOptional(),
        isolatedSymbol: z.string().exactOptional(),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1MarginAllAssets: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1MarginAllPairs: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1MarginPriceIndex: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1MarginOrder: t.procedure
    .input(
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        isIsolated: z.enum(['TRUE', 'FALSE']).exactOptional(),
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
    .output(MarginOrderDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1MarginOrder: t.procedure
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
        quantity: z.number().meta({ examples: [1] }),
        quoteOrderQty: z.number().exactOptional(),
        price: z
          .number()
          .meta({ examples: [219] })
          .exactOptional(),
        stopPrice: z
          .number()
          .meta({ examples: [221.01] })
          .exactOptional(),
        newClientOrderId: z.string().exactOptional(),
        icebergQty: z.number().exactOptional(),
        newOrderRespType: z.enum(['ACK', 'RESULT', 'FULL']).exactOptional(),
        sideEffectType: z.enum(['NO_SIDE_EFFECT', 'MARGIN_BUY', 'AUTO_REPAY']).exactOptional(),
        timeInForce: z
          .enum(['GTC', 'IOC', 'FOK'])
          .meta({ examples: ['GTC'] })
          .exactOptional(),
        autoRepayAtCancel: z.boolean().meta({ examples: [true] }),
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
      z.xor([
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
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        isIsolated: z.enum(['TRUE', 'FALSE']).exactOptional(),
        orderId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        origClientOrderId: z.string().exactOptional(),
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
    .output(MarginOrderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1MarginInterestHistory: t.procedure
    .input(
      z.object({
        asset: z
          .string()
          .meta({ examples: ['BNB'] })
          .exactOptional(),
        isolatedSymbol: z.string().exactOptional(),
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
        current: z
          .int32()
          .meta({ examples: [1] })
          .exactOptional(),
        size: z
          .int32()
          .meta({ examples: [100] })
          .exactOptional(),
        archived: z.string().exactOptional(),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1MarginForceLiquidationRec: t.procedure
    .input(
      z.object({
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
        isolatedSymbol: z.string().exactOptional(),
        current: z
          .int32()
          .meta({ examples: [1] })
          .exactOptional(),
        size: z
          .int32()
          .meta({ examples: [100] })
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1MarginAccount: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1MarginOpenOrders: t.procedure
    .input(
      z.object({
        symbol: z
          .string()
          .meta({ examples: ['BNBUSDT'] })
          .exactOptional(),
        isIsolated: z.enum(['TRUE', 'FALSE']).exactOptional(),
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
    .output(z.array(MarginOrderDetailSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSapiV1MarginOpenOrders: t.procedure
    .input(
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        isIsolated: z.enum(['TRUE', 'FALSE']).exactOptional(),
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
    .output(z.array(z.union([CanceledMarginOrderDetailSchema, MarginOcoOrderSchema])))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1MarginAllOrders: t.procedure
    .input(
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        isIsolated: z.enum(['TRUE', 'FALSE']).exactOptional(),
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
    .output(z.array(MarginOrderDetailSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1MarginOrderOco: t.procedure
    .input(
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        isIsolated: z.enum(['TRUE', 'FALSE']).exactOptional(),
        listClientOrderId: z.string().exactOptional(),
        side: z.enum(['SELL', 'BUY']).meta({ examples: ['SELL'] }),
        quantity: z.number().meta({ examples: [1] }),
        limitClientOrderId: z.string().exactOptional(),
        price: z.number().meta({ examples: [218] }),
        limitIcebergQty: z.number().exactOptional(),
        stopClientOrderId: z.string().exactOptional(),
        stopPrice: z.number().meta({ examples: [220] }),
        stopLimitPrice: z.number().exactOptional(),
        stopIcebergQty: z.number().exactOptional(),
        stopLimitTimeInForce: z.enum(['GTC', 'FOK', 'IOC']).exactOptional(),
        newOrderRespType: z.enum(['ACK', 'RESULT', 'FULL']).exactOptional(),
        sideEffectType: z.enum(['NO_SIDE_EFFECT', 'MARGIN_BUY', 'AUTO_REPAY']).exactOptional(),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1MarginOrderList: t.procedure
    .input(
      z.object({
        isIsolated: z.enum(['TRUE', 'FALSE']).exactOptional(),
        symbol: z.string().exactOptional(),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSapiV1MarginOrderList: t.procedure
    .input(
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        isIsolated: z.enum(['TRUE', 'FALSE']).exactOptional(),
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
    .output(MarginOcoOrderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1MarginAllOrderList: t.procedure
    .input(
      z.object({
        isIsolated: z.enum(['TRUE', 'FALSE']).exactOptional(),
        symbol: z.string().exactOptional(),
        fromId: z.string().exactOptional(),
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
        limit: z.int32().exactOptional(),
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
  getSapiV1MarginOpenOrderList: t.procedure
    .input(
      z.object({
        isIsolated: z.enum(['TRUE', 'FALSE']).exactOptional(),
        symbol: z.string().exactOptional(),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1MarginMyTrades: t.procedure
    .input(
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        isIsolated: z.enum(['TRUE', 'FALSE']).exactOptional(),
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
    .output(z.array(MarginTradeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1MarginMaxBorrowable: t.procedure
    .input(
      z.object({
        asset: z.string().meta({ examples: ['BTC'] }),
        isolatedSymbol: z.string().exactOptional(),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1MarginMaxTransferable: t.procedure
    .input(
      z.object({
        asset: z.string().meta({ examples: ['BTC'] }),
        isolatedSymbol: z.string().exactOptional(),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1MarginTradeCoeff: t.procedure
    .input(
      z.object({
        email: z.string().meta({ examples: ['me@email.com'] }),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1MarginIsolatedAccount: t.procedure
    .input(
      z.object({
        symbols: z
          .string()
          .meta({ examples: ['BTCUSDT,BNBUSDT,ADAUSDT'] })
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
    .output(IsolatedMarginAccountInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1MarginIsolatedAccount: t.procedure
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
    .output(z.object({ success: z.boolean(), symbol: z.string().meta({ examples: ['BTCUSDT'] }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSapiV1MarginIsolatedAccount: t.procedure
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
    .output(z.object({ success: z.boolean(), symbol: z.string().meta({ examples: ['BTCUSDT'] }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1MarginIsolatedAccountLimit: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1MarginIsolatedAllPairs: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1BnbBurn: t.procedure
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
    .output(BnbBurnStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1BnbBurn: t.procedure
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
    .output(BnbBurnStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1MarginInterestRateHistory: t.procedure
    .input(
      z.object({
        asset: z.string().meta({ examples: ['BTC'] }),
        vipLevel: z
          .int32()
          .meta({ examples: [1] })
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1MarginCrossMarginData: t.procedure
    .input(
      z.object({
        vipLevel: z
          .int32()
          .meta({ examples: [1] })
          .exactOptional(),
        coin: z
          .string()
          .meta({ examples: ['BNB'] })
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1MarginIsolatedMarginData: t.procedure
    .input(
      z.object({
        vipLevel: z
          .int32()
          .meta({ examples: [1] })
          .exactOptional(),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1MarginIsolatedMarginTier: t.procedure
    .input(
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        tier: z
          .string()
          .meta({ examples: [1] })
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1MarginRateLimitOrder: t.procedure
    .input(
      z.object({
        isIsolated: z.string().exactOptional(),
        symbol: z.string().exactOptional(),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1MarginCrossMarginCollateralRatio: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1MarginExchangeSmallLiability: t.procedure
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
          asset: z.string().meta({ examples: ['ETH'] }),
          interest: z.string().meta({ examples: ['0.00083334'] }),
          principal: z.string().meta({ examples: ['0.001'] }),
          liabilityAsset: z.string().meta({ examples: ['USDT'] }),
          liabilityQty: z.float32().meta({ examples: [0.3552] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1MarginExchangeSmallLiabilityHistory: t.procedure
    .input(
      z.object({
        current: z
          .int32()
          .meta({ examples: [1] })
          .exactOptional(),
        size: z
          .int32()
          .meta({ examples: [100] })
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1MarginNextHourlyInterestRate: t.procedure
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
          asset: z.string().meta({ examples: ['BTC'] }),
          nextHourlyInterestRate: z.string().meta({ examples: ['0.00000571'] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1MarginCapitalFlow: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1MarginDelistSchedule: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1MarginAvailableInventory: t.procedure
    .input(
      z.object({
        type: z.enum(['MARGIN', 'ISOLATED']),
        timestamp: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1MarginManualLiquidation: t.procedure
    .input(
      z.object({
        type: z.enum(['MARGIN', 'ISOLATED']),
        symbol: z
          .string()
          .meta({ examples: ['BTCUSDT'] })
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
          asset: z.string().meta({ examples: ['ETH'] }),
          interest: z.string().meta({ examples: ['0.00083334'] }),
          principal: z.string().meta({ examples: ['0.001'] }),
          liabilityAsset: z.string().meta({ examples: ['USDT'] }),
          liabilityQty: z.float32().meta({ examples: [0.3552] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1MarginOrderOto: t.procedure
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
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        workingType: z.enum(['LIMIT', 'LIMIT_MAKER']),
        workingSide: z.enum(['BUY', 'SELL']),
        workingClientOrderId: z.string().exactOptional(),
        workingPrice: z.number(),
        workingQuantity: z.number(),
        workingIcebergQty: z.number(),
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
        pendingPrice: z.number().exactOptional(),
        pendingStopPrice: z.number().exactOptional(),
        pendingTrailingDelta: z.number().exactOptional(),
        pendingQuantity: z.number(),
        pendingIcebergQty: z.number().exactOptional(),
        pendingTimeInForce: z.enum(['GTC', 'IOC', 'FOK']).exactOptional(),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1MarginOrderOtoco: t.procedure
    .input(
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        isIsolated: z.enum(['TRUE', 'FALSE']).exactOptional(),
        sideEffectType: z.enum(['NO_SIDE_EFFECT', 'MARGIN_BUY']).exactOptional(),
        autoRepayAtCancel: z
          .boolean()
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
        workingPrice: z.number(),
        workingQuantity: z.number(),
        workingIcebergQty: z.number(),
        workingTimeInForce: z.enum(['GTC', 'IOC', 'FOK']).exactOptional(),
        pendingSide: z.enum(['BUY', 'SELL']),
        pendingQuantity: z.number(),
        pendingAboveType: z.enum(['LIMIT_MAKER', 'STOP_LOSS', 'STOP_LOSS_LIMIT']),
        pendingAboveClientOrderId: z.string().exactOptional(),
        pendingAbovePrice: z.number().exactOptional(),
        pendingAboveStopPrice: z.number().exactOptional(),
        pendingAboveTrailingDelta: z.number().exactOptional(),
        pendingAboveIcebergQty: z.number().exactOptional(),
        pendingAboveTimeInForce: z.enum(['GTC', 'IOC', 'FOK']).exactOptional(),
        pendingBelowType: z.enum(['LIMIT_MAKER', 'STOP_LOSS', 'STOP_LOSS_LIMIT']).exactOptional(),
        pendingBelowClientOrderId: z.string().exactOptional(),
        pendingBelowPrice: z.number().exactOptional(),
        pendingBelowStopPrice: z.number().exactOptional(),
        pendingBelowTrailingDelta: z.number().exactOptional(),
        pendingBelowIcebergQty: z.number().exactOptional(),
        pendingBelowTimeInForce: z.enum(['GTC', 'IOC', 'FOK']).exactOptional(),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1MarginMaxLeverage: t.procedure
    .input(
      z.object({
        maxLeverage: z.int().meta({ examples: [3] }),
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
    .output(z.object({ success: z.boolean().meta({ examples: [true] }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1MarginLeverageBracket: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1SystemStatus: t.procedure
    .output(
      z.object({
        status: z.int32().meta({ description: '0: normal, 1：system maintenance', examples: [0] }),
        msg: z
          .string()
          .meta({ description: '"normal", "system_maintenance"', examples: ['normal'] }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1CapitalConfigGetall: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1AccountSnapshot: t.procedure
    .input(
      z.object({
        type: z.enum(['SPOT', 'MARGIN', 'FUTURES']),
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
        limit: z.int32().min(7).max(30).default(7).exactOptional(),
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
    .output(z.xor([SnapshotSpotSchema, SnapshotMarginSchema, SnapshotFuturesSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1AccountDisableFastWithdrawSwitch: t.procedure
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
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1AccountEnableFastWithdrawSwitch: t.procedure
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
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1CapitalWithdrawApply: t.procedure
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
        amount: z.number().meta({ examples: ['1.01'] }),
        transactionFeeFlag: z.boolean().default(false).exactOptional(),
        name: z.string().exactOptional(),
        walletType: z.int32().exactOptional(),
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
    .output(z.object({ id: z.string().meta({ examples: ['7213fea8e94b4a5593d507237e5a555b'] }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1CapitalDepositHisrec: t.procedure
    .input(
      z.object({
        coin: z
          .string()
          .meta({ examples: ['BNB'] })
          .exactOptional(),
        status: z.int32().exactOptional(),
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
        offset: z.int32().exactOptional(),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1CapitalWithdrawHistory: t.procedure
    .input(
      z.object({
        coin: z
          .string()
          .meta({ examples: ['BNB'] })
          .exactOptional(),
        withdrawOrderId: z.string().exactOptional(),
        status: z.int32().min(0).max(6).exactOptional(),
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
        offset: z.int32().exactOptional(),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1CapitalDepositAddress: t.procedure
    .input(
      z.object({
        coin: z.string().meta({ examples: ['BNB'] }),
        network: z
          .string()
          .meta({ examples: ['BTC'] })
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
        address: z.string().meta({ examples: ['1HPn8Rx2y6nNSfagQBKy27GB99Vbzg89wv'] }),
        coin: z.string().meta({ examples: ['BTC'] }),
        tag: z.string().meta({ examples: [''] }),
        url: z.string().meta({ examples: ['https://btc.com/1HPn8Rx2y6nNSfagQBKy27GB99Vbzg89wv'] }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1AccountStatus: t.procedure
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
    .output(z.object({ data: z.string().meta({ examples: ['Normal'] }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1AccountApiTradingStatus: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1AssetDribblet: t.procedure
    .input(
      z.object({
        accountType: z.enum(['SPOT', 'MARGIN']).exactOptional(),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1AssetDustBtc: t.procedure
    .input(
      z.object({
        accountType: z.enum(['SPOT', 'MARGIN']).exactOptional(),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1AssetDust: t.procedure
    .input(
      z.object({
        asset: z.array(z.string()),
        accountType: z.enum(['SPOT', 'MARGIN']).exactOptional(),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1AssetAssetDividend: t.procedure
    .input(
      z.object({
        asset: z
          .string()
          .meta({ examples: ['BNB'] })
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
        limit: z.int32().max(500).default(20).exactOptional(),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1AssetAssetDetail: t.procedure
    .input(
      z.object({
        asset: z
          .string()
          .meta({ examples: ['BNB'] })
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1AssetTradeFee: t.procedure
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
    .output(
      z.array(
        z.object({
          symbol: z.string().meta({ examples: ['ADABNB'] }),
          makerCommission: z.string().meta({ examples: ['0.001'] }),
          takerCommission: z.string().meta({ examples: ['0.001'] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1AssetTransfer: t.procedure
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
        current: z
          .int32()
          .meta({ examples: [1] })
          .exactOptional(),
        size: z
          .int32()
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1AssetTransfer: t.procedure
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
        amount: z.number().meta({ examples: ['1.01'] }),
        fromSymbol: z
          .string()
          .meta({ examples: ['BNBUSDT'] })
          .exactOptional(),
        toSymbol: z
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
    .output(
      z.object({
        tranId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [13526853623] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1AssetGetFundingAsset: t.procedure
    .input(
      z.object({
        asset: z
          .string()
          .meta({ examples: ['BNB'] })
          .exactOptional(),
        needBtcValuation: z.enum(['true', 'false']).exactOptional(),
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
          asset: z.string().meta({ examples: ['USDT'] }),
          free: z.string().meta({ examples: ['1'] }),
          locked: z.string().meta({ examples: ['0'] }),
          freeze: z.string().meta({ examples: ['0'] }),
          withdrawing: z.string().meta({ examples: ['0'] }),
          btcValuation: z.string().meta({ examples: ['0.00000091'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV3AssetGetUserAsset: t.procedure
    .input(
      z.object({
        asset: z
          .string()
          .meta({ examples: ['BNB'] })
          .exactOptional(),
        needBtcValuation: z.enum(['true', 'false']).exactOptional(),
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
          asset: z.string().meta({ examples: ['AVAX'] }),
          free: z.string().meta({ examples: ['1'] }),
          locked: z.string().meta({ examples: ['0'] }),
          freeze: z.string().meta({ examples: ['0'] }),
          withdrawing: z.string().meta({ examples: ['0'] }),
          ipoable: z.string().meta({ examples: ['0'] }),
          btcValuation: z.string().meta({ examples: ['0'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1AssetConvertTransfer: t.procedure
    .input(
      z.object({
        clientTranId: z.string(),
        asset: z.string().meta({ examples: ['BTC'] }),
        amount: z.number().meta({ examples: ['1.01'] }),
        targetAsset: z.string().meta({ examples: ['BNB'] }),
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
        tranId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [118263407119] }),
        status: z.string().meta({ examples: ['S'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1AssetConvertTransferQueryByPage: t.procedure
    .input(
      z.object({
        tranId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [118263615991] })
          .exactOptional(),
        asset: z
          .string()
          .meta({ examples: ['BTC'] })
          .exactOptional(),
        startTime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        endTime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        accountType: z.enum(['MAIN', 'CARD']).exactOptional(),
        current: z
          .int32()
          .meta({ examples: [1] })
          .exactOptional(),
        size: z
          .int32()
          .meta({ examples: [100] })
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1AssetLedgerTransferCloudMiningQueryByPage: t.procedure
    .input(
      z.object({
        tranId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [118263615991] })
          .exactOptional(),
        clientTranId: z.string().exactOptional(),
        asset: z
          .string()
          .meta({ examples: ['BTC'] })
          .exactOptional(),
        startTime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        endTime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        current: z
          .int32()
          .meta({ examples: [1] })
          .exactOptional(),
        size: z
          .int32()
          .meta({ examples: [100] })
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1AccountApiRestrictions: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1CapitalContractConvertibleCoins: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1CapitalContractConvertibleCoins: t.procedure
    .input(z.object({ coin: z.string(), enable: z.boolean() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1SubAccountVirtualSubAccount: t.procedure
    .input(
      z.object({
        subAccountString: z.string(),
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
      z.object({ email: z.string().meta({ examples: ['addsdd_virtual@aasaixwqnoemail.com'] }) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1SubAccountList: t.procedure
    .input(
      z.object({
        email: z.string().exactOptional(),
        isFreeze: z.enum(['true', 'false']).exactOptional(),
        page: z
          .int32()
          .meta({ examples: [1] })
          .exactOptional(),
        limit: z
          .int32()
          .meta({ examples: [1] })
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1SubAccountSubTransferHistory: t.procedure
    .input(
      z.object({
        fromEmail: z.string().exactOptional(),
        toEmail: z.string().exactOptional(),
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
        page: z
          .int32()
          .meta({ examples: [1] })
          .exactOptional(),
        limit: z
          .int32()
          .meta({ examples: [1] })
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1SubAccountFuturesInternalTransfer: t.procedure
    .input(
      z.object({
        email: z.string(),
        futuresType: z.int32().meta({ examples: [2] }),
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
        page: z
          .int32()
          .meta({ examples: [1] })
          .exactOptional(),
        limit: z.int32().exactOptional(),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1SubAccountFuturesInternalTransfer: t.procedure
    .input(
      z.object({
        fromEmail: z.string(),
        toEmail: z.string(),
        futuresType: z.int32().meta({ examples: [2] }),
        asset: z.string().meta({ examples: ['BTC'] }),
        amount: z.number().meta({ examples: ['1.01'] }),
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
      z.object({ success: z.boolean(), txnId: z.string().meta({ examples: ['2934662589'] }) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV3SubAccountAssets: t.procedure
    .input(
      z.object({
        email: z.string(),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1SubAccountSpotSummary: t.procedure
    .input(
      z.object({
        email: z.string().exactOptional(),
        page: z
          .int32()
          .meta({ examples: [1] })
          .exactOptional(),
        size: z.int32().exactOptional(),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1CapitalDepositSubAddress: t.procedure
    .input(
      z.object({
        email: z.string(),
        coin: z.string().meta({ examples: ['BNB'] }),
        network: z
          .string()
          .meta({ examples: ['BTC'] })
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
        address: z.string().meta({ examples: ['TDunhSa7jkTNuKrusUTU1MUHtqXoBPKETV'] }),
        coin: z.string().meta({ examples: ['USDT'] }),
        tag: z.string().meta({ examples: [''] }),
        url: z
          .string()
          .meta({
            examples: ['https://tronscan.org/#/address/TDunhSa7jkTNuKrusUTU1MUHtqXoBPKETV'],
          }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1CapitalDepositSubHisrec: t.procedure
    .input(
      z.object({
        email: z.string(),
        coin: z
          .string()
          .meta({ examples: ['BNB'] })
          .exactOptional(),
        status: z.int32().exactOptional(),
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
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        offset: z.int32().exactOptional(),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1CapitalDepositCreditApply: t.procedure
    .input(
      z.object({
        depositId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        txId: z.string().exactOptional(),
        subAccountId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        subUserId: z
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
        code: z.string().meta({ examples: ['000000'] }),
        message: z.string().meta({ examples: ['success'] }),
        data: z.boolean().meta({ examples: [true] }),
        success: z.boolean().meta({ examples: [true] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1AssetWalletBalance: t.procedure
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
          activate: z.boolean().meta({ examples: [true] }),
          balance: z.string().meta({ examples: ['0'] }),
          walletName: z.string().meta({ examples: ['Spot'] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1AssetCustodyTransferHistory: t.procedure
    .input(
      z.object({
        email: z.string().meta({ examples: ['alice@test.com'] }),
        startTime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1695205406000] }),
        endTime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1695205396000] }),
        type: z
          .string()
          .meta({ examples: ['Delegate'] })
          .exactOptional(),
        asset: z.string().meta({ examples: ['BTC'] }),
        current: z
          .int32()
          .meta({ examples: [1] })
          .exactOptional(),
        size: z
          .int32()
          .meta({ examples: [100] })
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1CapitalDepositAddressList: t.procedure
    .input(
      z.object({
        coin: z.string().meta({ examples: ['BTC'] }),
        network: z
          .string()
          .meta({ examples: ['BTC'] })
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
          coin: z.string().meta({ examples: ['ETH'] }),
          address: z.string().meta({ examples: ['0xD316E95Fd9E8E237Cb11f8200Babbc5D8D177BA4'] }),
          isDefault: z.int32().meta({ examples: [1] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1SpotDelistSchedule: t.procedure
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
          delistTime: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ examples: [1686161202000] }),
          symbol: z.array(z.string()).meta({ examples: [['ADAUSDT', 'BNBUSDT']] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1CapitalWithdrawAddressList: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1AccountInfo: t.procedure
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
      z.object({
        vipLevel: z.int32().meta({ examples: [0] }),
        isMarginEnabled: z
          .boolean()
          .meta({ description: 'true or false for margin.', examples: [true] }),
        isFutureEnabled: z
          .boolean()
          .meta({ description: 'true or false for futures.', examples: [true] }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1SubAccountStatus: t.procedure
    .input(
      z.object({
        email: z.string().exactOptional(),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1SubAccountMarginEnable: t.procedure
    .input(
      z.object({
        email: z.string(),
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
        email: z.string().meta({ examples: ['123@test.com'] }),
        isMarginEnabled: z.boolean(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1SubAccountMarginAccount: t.procedure
    .input(
      z.object({
        email: z.string(),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1SubAccountMarginAccountSummary: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1SubAccountFuturesEnable: t.procedure
    .input(
      z.object({
        email: z.string(),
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
        email: z.string().meta({ examples: ['123@test.com'] }),
        isFuturesEnabled: z.boolean(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1SubAccountFuturesAccount: t.procedure
    .input(
      z.object({
        email: z.string().meta({ examples: ['alice@test.com'] }),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1SubAccountFuturesAccountSummary: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1SubAccountFuturesPositionRisk: t.procedure
    .input(
      z.object({
        email: z.string(),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1SubAccountFuturesTransfer: t.procedure
    .input(
      z.object({
        email: z.string(),
        asset: z.string().meta({ examples: ['BTC'] }),
        amount: z.number().meta({ examples: ['1.01'] }),
        type: z.int32().min(1).max(4),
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
    .output(z.object({ txnId: z.string().meta({ examples: ['2966662589'] }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1SubAccountMarginTransfer: t.procedure
    .input(
      z.object({
        email: z.string(),
        asset: z.string().meta({ examples: ['BTC'] }),
        amount: z.number().meta({ examples: ['1.01'] }),
        type: z.int32().min(1).max(2),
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
    .output(z.object({ txnId: z.string().meta({ examples: ['2966662589'] }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1SubAccountTransferSubToSub: t.procedure
    .input(
      z.object({
        toEmail: z.string(),
        asset: z.string().meta({ examples: ['BTC'] }),
        amount: z.number().meta({ examples: ['1.01'] }),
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
    .output(z.object({ txnId: z.string().meta({ examples: ['2966662589'] }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1SubAccountTransferSubToMaster: t.procedure
    .input(
      z.object({
        asset: z.string().meta({ examples: ['BTC'] }),
        amount: z.number().meta({ examples: ['1.01'] }),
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
    .output(z.object({ txnId: z.string().meta({ examples: ['2966662589'] }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1SubAccountTransferSubUserHistory: t.procedure
    .input(
      z.object({
        asset: z
          .string()
          .meta({ examples: ['BNB'] })
          .exactOptional(),
        type: z.int32().exactOptional(),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1SubAccountUniversalTransfer: t.procedure
    .input(
      z.object({
        fromEmail: z.string().exactOptional(),
        toEmail: z.string().exactOptional(),
        clientTranId: z.string().exactOptional(),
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
        page: z
          .int32()
          .meta({ examples: [1] })
          .exactOptional(),
        limit: z.int32().exactOptional(),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1SubAccountUniversalTransfer: t.procedure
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
        amount: z.number().meta({ examples: ['1.01'] }),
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
        tranId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [11945860693] }),
        clientTranId: z.string().meta({ examples: ['11945860694'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV2SubAccountFuturesAccount: t.procedure
    .input(
      z.object({
        email: z.string(),
        futuresType: z.int32().meta({ examples: [1] }),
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
    .output(z.xor([SubAccountUSDTFuturesDetailsSchema, SubAccountCOINFuturesDetailsSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV2SubAccountFuturesAccountSummary: t.procedure
    .input(
      z.object({
        futuresType: z.int32().meta({ examples: [1] }),
        page: z
          .int32()
          .meta({ examples: [1] })
          .exactOptional(),
        limit: z.int32().exactOptional(),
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
    .output(z.xor([SubAccountUSDTFuturesSummarySchema, SubAccountCOINFuturesSummarySchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV2SubAccountFuturesPositionRisk: t.procedure
    .input(
      z.object({
        email: z.string(),
        futuresType: z.int32().meta({ examples: [1] }),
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
      z.xor([SubAccountUSDTFuturesPositionRiskSchema, SubAccountCOINFuturesPositionRiskSchema]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1SubAccountBlvtEnable: t.procedure
    .input(
      z.object({
        email: z.string(),
        enableBlvt: z.boolean(),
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
      z.object({ email: z.string().meta({ examples: ['123@test.com'] }), enableBlvt: z.boolean() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1ManagedSubaccountDeposit: t.procedure
    .input(
      z.object({
        toEmail: z.string(),
        asset: z.string().meta({ examples: ['BTC'] }),
        amount: z.number().meta({ examples: ['1.01'] }),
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
        tranId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [66157362489] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1ManagedSubaccountAsset: t.procedure
    .input(
      z.object({
        email: z.string(),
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
          coin: z.string().meta({ examples: ['INJ'] }),
          name: z.string().meta({ examples: ['Injective Protocol'] }),
          totalBalance: z.string().meta({ examples: ['0'] }),
          availableBalance: z.string().meta({ examples: ['0'] }),
          inOrder: z.string().meta({ examples: ['0'] }),
          btcValue: z.string().meta({ examples: ['0'] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1ManagedSubaccountWithdraw: t.procedure
    .input(
      z.object({
        fromEmail: z.string(),
        asset: z.string().meta({ examples: ['BTC'] }),
        amount: z.number().meta({ examples: ['1.01'] }),
        transferDate: z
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
        tranId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [66157362489] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1ManagedSubaccountAccountSnapshot: t.procedure
    .input(
      z.object({
        email: z.string(),
        type: z.string().meta({ examples: ['SPOT'] }),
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
        limit: z.int32().exactOptional(),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1ManagedSubaccountQueryTransLogForInvestor: t.procedure
    .input(
      z.object({
        email: z.string(),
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
        page: z
          .int32()
          .meta({ examples: [1] })
          .exactOptional(),
        limit: z
          .int32()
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1ManagedSubaccountQueryTransLogForTradeParent: t.procedure
    .input(
      z.object({
        email: z.string(),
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
        page: z
          .int32()
          .meta({ examples: [1] })
          .exactOptional(),
        limit: z
          .int32()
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1ManagedSubaccountFetchFutureAsset: t.procedure
    .input(
      z.object({
        email: z.string(),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1ManagedSubaccountMarginAsset: t.procedure
    .input(
      z.object({
        email: z.string(),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1ManagedSubaccountInfo: t.procedure
    .input(
      z.object({
        email: z.string(),
        page: z
          .int32()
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1ManagedSubaccountDepositAddress: t.procedure
    .input(
      z.object({
        email: z.string(),
        coin: z.string().meta({ examples: ['BNB'] }),
        network: z
          .string()
          .meta({ examples: ['BTC'] })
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
        coin: z.string().meta({ examples: ['USDT'] }),
        address: z.string().meta({ examples: ['0x206c22d833bb0bb2102da6b7c7d4c3eb14bcf73d'] }),
        tag: z.string(),
        url: z
          .string()
          .meta({
            examples: ['https://etherscan.io/address/0x206c22d833bb0bb2102da6b7c7d4c3eb14bcf73d'],
          }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1ManagedSubaccountQueryTransLog: t.procedure
    .input(
      z.object({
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
        page: z
          .int32()
          .meta({ examples: [1] })
          .exactOptional(),
        limit: z
          .int32()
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1SubAccountSubAccountApiIpRestriction: t.procedure
    .input(
      z.object({
        email: z.string(),
        subAccountApiKey: z.string(),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSapiV1SubAccountSubAccountApiIpRestrictionIpList: t.procedure
    .input(
      z.object({
        email: z.string(),
        subAccountApiKey: z.string(),
        ipAddress: z.string().exactOptional(),
        thirdPartyName: z.string().exactOptional(),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1SubAccountTransactionStatistics: t.procedure
    .input(
      z.object({
        email: z.string(),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1SubAccountEoptionsEnable: t.procedure
    .input(
      z.object({
        email: z.string(),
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
        email: z.string().meta({ examples: ['alice@test.com'] }),
        isEOptionsEnabled: z.boolean().meta({ examples: [true] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV2SubAccountSubAccountApiIpRestriction: t.procedure
    .input(
      z.object({
        email: z.string(),
        subAccountApiKey: z.string(),
        status: z.string().meta({ examples: ['1'] }),
        thirdPartyName: z.string().exactOptional(),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV4SubAccountAssets: t.procedure
    .input(
      z.object({
        email: z.string(),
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
        balances: z.array(
          z.object({
            asset: z.string().meta({ examples: ['BNB'] }),
            free: z.string().meta({ examples: ['10000'] }),
            locked: z.string().meta({ examples: ['0'] }),
          }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSapiV1UserDataStream: t.procedure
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
  postSapiV1UserDataStream: t.procedure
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
  deleteSapiV1UserDataStream: t.procedure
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
  putSapiV1UserDataStreamIsolated: t.procedure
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
  postSapiV1UserDataStreamIsolated: t.procedure
    .output(
      z.object({
        listenKey: z
          .string()
          .meta({ examples: ['T3ee22BIYuWqmvne0HNq2A2WsFlEtLhvWCtItw6ffhhdmjifQ2tRbuKkTHhr'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSapiV1UserDataStreamIsolated: t.procedure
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
  getSapiV1FiatOrders: t.procedure
    .input(
      z.object({
        transactionType: z.int32().min(0).max(1),
        beginTime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1626144956000] })
          .exactOptional(),
        endTime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        page: z
          .int32()
          .meta({ examples: [1] })
          .exactOptional(),
        rows: z
          .int32()
          .meta({ examples: [300] })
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1FiatPayments: t.procedure
    .input(
      z.object({
        transactionType: z.int32().min(0).max(1),
        beginTime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1626144956000] })
          .exactOptional(),
        endTime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        page: z
          .int32()
          .meta({ examples: [1] })
          .exactOptional(),
        rows: z
          .int32()
          .meta({ examples: [300] })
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1LendingProjectList: t.procedure
    .input(
      z.object({
        asset: z
          .string()
          .meta({ examples: ['BNB'] })
          .exactOptional(),
        type: z.enum(['ACTIVITY', 'CUSTOMIZED_FIXED']),
        status: z.enum(['ALL', 'SUBSCRIBABLE', 'UNSUBSCRIBABLE']).exactOptional(),
        isSortAsc: z.boolean().exactOptional(),
        sortBy: z.enum(['START_TIME', 'LOT_SIZE', 'INTEREST_RATE', 'DURATION']).exactOptional(),
        current: z
          .int32()
          .meta({ examples: [1] })
          .exactOptional(),
        size: z
          .int32()
          .meta({ examples: [100] })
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1LendingCustomizedFixedPurchase: t.procedure
    .input(
      z.object({
        projectId: z.string(),
        lot: z.string(),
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
    .output(z.object({ purchaseId: z.string().meta({ examples: ['18356'] }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1LendingProjectPositionList: t.procedure
    .input(
      z.object({
        asset: z.string().meta({ examples: ['BTC'] }),
        projectId: z.string().exactOptional(),
        status: z.enum(['ALL', 'SUBSCRIBABLE', 'UNSUBSCRIBABLE']).exactOptional(),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1LendingPositionChanged: t.procedure
    .input(
      z.object({
        projectId: z.string(),
        lot: z.string(),
        positionId: z.string().exactOptional(),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1MiningPubAlgoList: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1MiningPubCoinList: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1MiningWorkerDetail: t.procedure
    .input(
      z.object({
        algo: z.string(),
        userName: z.string(),
        workerName: z.string(),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1MiningWorkerList: t.procedure
    .input(
      z.object({
        algo: z.string(),
        userName: z.string(),
        pageIndex: z.int32().exactOptional(),
        sort: z.int32().exactOptional(),
        sortColumn: z.int32().exactOptional(),
        workerStatus: z.int32().exactOptional(),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1MiningPaymentList: t.procedure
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
        pageIndex: z.int32().exactOptional(),
        pageSize: z.string().exactOptional(),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1MiningPaymentOther: t.procedure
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
        pageIndex: z.int32().exactOptional(),
        pageSize: z.string().exactOptional(),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1MiningHashTransferConfigDetailsList: t.procedure
    .input(
      z.object({
        pageIndex: z.int32().exactOptional(),
        pageSize: z.string().exactOptional(),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1MiningHashTransferProfitDetails: t.procedure
    .input(
      z.object({
        configId: z.string(),
        userName: z.string(),
        pageIndex: z.int32().exactOptional(),
        pageSize: z.string().exactOptional(),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1MiningHashTransferConfig: t.procedure
    .input(
      z.object({
        userName: z.string(),
        algo: z.string(),
        startDate: z.string().exactOptional(),
        endDate: z.string().exactOptional(),
        toPoolUser: z.string(),
        hashRate: z.string(),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1MiningHashTransferConfigCancel: t.procedure
    .input(
      z.object({
        configId: z.string(),
        userName: z.string(),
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
        code: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [0] }),
        msg: z.string().meta({ examples: [''] }),
        data: z.boolean(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1MiningStatisticsUserStatus: t.procedure
    .input(
      z.object({
        algo: z.string(),
        userName: z.string(),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1MiningStatisticsUserList: t.procedure
    .input(
      z.object({
        algo: z.string(),
        userName: z.string(),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1MiningPaymentUid: t.procedure
    .input(
      z.object({
        algo: z.string(),
        startDate: z.string().exactOptional(),
        endDate: z.string().exactOptional(),
        pageIndex: z.int32().exactOptional(),
        pageSize: z.string().exactOptional(),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1FuturesTransfer: t.procedure
    .input(
      z.object({
        asset: z.string().meta({ examples: ['BTC'] }),
        startTime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        endTime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        current: z
          .int32()
          .meta({ examples: [1] })
          .exactOptional(),
        size: z
          .int32()
          .meta({ examples: [100] })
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1FuturesTransfer: t.procedure
    .input(
      z.object({
        asset: z.string().meta({ examples: ['BTC'] }),
        amount: z.number().meta({ examples: ['1.01'] }),
        type: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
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
        tranId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [100000001] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1FuturesHistDataLink: t.procedure
    .input(
      z.object({
        symbol: z.string().meta({ examples: ['BTCUSDT'] }),
        dataType: z.enum(['T_DEPTH', 'S_DEPTH']).meta({ examples: ['T_DEPTH'] }),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1AlgoFuturesNewOrderVp: t.procedure
    .input(
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        side: z.enum(['SELL', 'BUY']).meta({ examples: ['SELL'] }),
        positionSide: z
          .enum(['BOTH', 'LONG', 'SHORT'])
          .meta({ examples: ['BOTH'] })
          .exactOptional(),
        quantity: z.number(),
        urgency: z.enum(['LOW', 'MEDIUM', 'HIGH']).meta({ examples: ['LOW'] }),
        clientAlgoId: z
          .string()
          .meta({ examples: ['00358ce6a268403398bd34eaa36dffe7'] })
          .exactOptional(),
        reduceOnly: z.boolean().exactOptional(),
        limitPrice: z.number().exactOptional(),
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
        clientAlgoId: z.string().meta({ examples: ['00358ce6a268403398bd34eaa36dffe7'] }),
        success: z.boolean().meta({ examples: [true] }),
        code: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [0] }),
        msg: z.string().meta({ examples: ['OK'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1AlgoFuturesNewOrderTwap: t.procedure
    .input(
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        side: z.enum(['SELL', 'BUY']).meta({ examples: ['SELL'] }),
        positionSide: z
          .enum(['BOTH', 'LONG', 'SHORT'])
          .meta({ examples: ['BOTH'] })
          .exactOptional(),
        quantity: z.number(),
        duration: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [300] }),
        clientAlgoId: z
          .string()
          .meta({ examples: ['00358ce6a268403398bd34eaa36dffe7'] })
          .exactOptional(),
        reduceOnly: z.boolean().exactOptional(),
        limitPrice: z.number().exactOptional(),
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
        clientAlgoId: z.string().meta({ examples: ['00358ce6a268403398bd34eaa36dffe7'] }),
        success: z.boolean().meta({ examples: [true] }),
        code: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [0] }),
        msg: z.string().meta({ examples: ['OK'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSapiV1AlgoFuturesOrder: t.procedure
    .input(
      z.object({
        algoId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1AlgoFuturesOpenOrders: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1AlgoFuturesHistoricalOrders: t.procedure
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
        page: z
          .int32()
          .meta({ examples: [1] })
          .exactOptional(),
        pageSize: z.string().exactOptional(),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1AlgoFuturesSubOrders: t.procedure
    .input(
      z.object({
        algoId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        page: z
          .int32()
          .meta({ examples: [1] })
          .exactOptional(),
        pageSize: z.string().exactOptional(),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1AlgoSpotNewOrderTwap: t.procedure
    .input(
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        side: z.enum(['SELL', 'BUY']).meta({ examples: ['SELL'] }),
        quantity: z.number().meta({ examples: [1] }),
        duration: z.int32().meta({ examples: [300] }),
        clientAlgoId: z.string().exactOptional(),
        limitPrice: z.float32().exactOptional(),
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
        clientAlgoId: z.string().meta({ examples: ['65ce1630101a480b85915d7e11fd5078'] }),
        success: z.boolean().meta({ examples: [true] }),
        code: z.int().meta({ examples: [0] }),
        msg: z.string().meta({ examples: ['OK'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSapiV1AlgoSpotOrder: t.procedure
    .input(
      z.object({
        algoId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1] }),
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
        algoId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [14511] }),
        success: z.boolean().meta({ examples: [true] }),
        code: z.int().meta({ examples: [0] }),
        msg: z.string().meta({ examples: ['OK'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1AlgoSpotOpenOrders: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1AlgoSpotHistoricalOrders: t.procedure
    .input(
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        side: z.enum(['SELL', 'BUY']).meta({ examples: ['SELL'] }),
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
        page: z
          .int32()
          .meta({ examples: [1] })
          .exactOptional(),
        pageSize: z.string().exactOptional(),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1AlgoSpotSubOrders: t.procedure
    .input(
      z.object({
        algoId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        page: z
          .int32()
          .meta({ examples: [1] })
          .exactOptional(),
        pageSize: z.string().exactOptional(),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1PortfolioAccount: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1PortfolioCollateralRate: t.procedure
    .output(
      z.array(
        z.object({
          asset: z.string().meta({ examples: ['USDC'] }),
          collateralRate: z.string().meta({ examples: ['1.0000'] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV2PortfolioCollateralRate: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1PortfolioPmLoan: t.procedure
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
      z.object({
        asset: z.string().meta({ examples: ['BUSD'] }),
        amount: z.string().meta({ examples: ['579.45'] }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1PortfolioRepay: t.procedure
    .input(
      z.object({
        from: z
          .string()
          .meta({ examples: ['SPOT'] })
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
        tranId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [58203331886213500] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1PortfolioInterestHistory: t.procedure
    .input(
      z.object({
        asset: z.string().meta({ examples: ['BTC'] }),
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
        size: z
          .int32()
          .meta({ examples: [100] })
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1PortfolioAssetIndexPrice: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1PortfolioAutoCollection: t.procedure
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
    .output(z.object({ msg: z.string().meta({ examples: ['success'] }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1PortfolioBnbTransfer: t.procedure
    .input(
      z.object({
        transferSide: z.enum(['TO_UM', 'FROM_UM']).meta({ examples: ['TO_UM'] }),
        amount: z.number().meta({ examples: ['1.01'] }),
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
        tranId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [100000001] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1PortfolioRepayFuturesSwitch: t.procedure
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
    .output(z.object({ autoRepay: z.boolean().meta({ examples: [true] }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1PortfolioRepayFuturesSwitch: t.procedure
    .input(
      z.object({
        autoRepay: z.boolean().meta({ examples: [true] }),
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
    .output(z.object({ msg: z.string().meta({ examples: ['success'] }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1PortfolioRepayFuturesNegativeBalance: t.procedure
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
    .output(z.object({ msg: z.string().meta({ examples: ['success'] }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1PortfolioMarginAssetLeverage: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1PortfolioAssetCollection: t.procedure
    .input(
      z.object({
        asset: z.string().meta({ examples: ['BTC'] }),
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
    .output(z.object({ msg: z.string().meta({ examples: ['success'] }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1BlvtTokenInfo: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1BlvtSubscribe: t.procedure
    .input(
      z.object({
        tokenName: z.string(),
        cost: z.number(),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1BlvtSubscribeRecord: t.procedure
    .input(
      z.object({
        tokenName: z.string().exactOptional(),
        id: z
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1BlvtRedeem: t.procedure
    .input(
      z.object({
        tokenName: z.string(),
        amount: z.number().meta({ examples: ['1.01'] }),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1BlvtRedeemRecord: t.procedure
    .input(
      z.object({
        tokenName: z.string().exactOptional(),
        id: z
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
        limit: z.int32().exactOptional(),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1BlvtUserLimit: t.procedure
    .input(
      z.object({
        tokenName: z.string().exactOptional(),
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
          tokenName: z.string().meta({ examples: ['LINKUP'] }),
          userDailyTotalPurchaseLimit: z.string().meta({ description: 'USDT', examples: ['1000'] }),
          userDailyTotalRedeemLimit: z.string().meta({ description: 'USDT', examples: ['1000'] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1C2cOrderMatchListUserOrderHistory: t.procedure
    .input(
      z.object({
        tradeType: z.enum(['BUY', 'SELL']),
        startTimestamp: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        endTimestamp: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        page: z
          .int32()
          .meta({ examples: [1] })
          .exactOptional(),
        rows: z.int32().exactOptional(),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1LoanVipOngoingOrders: t.procedure
    .input(
      z.object({
        orderId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        collateralAccountId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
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
          .int32()
          .meta({ examples: [1] })
          .exactOptional(),
        limit: z
          .int32()
          .meta({ examples: [10] })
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1LoanVipRepay: t.procedure
    .input(
      z.object({
        orderId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        amount: z.number().meta({ examples: ['1.01'] }),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1LoanVipRepayHistory: t.procedure
    .input(
      z.object({
        orderId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        loanCoin: z
          .string()
          .meta({ examples: ['BUSD'] })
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
        current: z
          .int32()
          .meta({ examples: [1] })
          .exactOptional(),
        limit: z
          .int32()
          .meta({ examples: [10] })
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1LoanVipCollateralAccount: t.procedure
    .input(
      z.object({
        orderId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        collateralAccountId: z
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1LoanVipBorrow: t.procedure
    .input(
      z.object({
        loanAccountId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        loanCoin: z
          .string()
          .meta({ examples: ['BUSD'] })
          .exactOptional(),
        loanAmount: z.float32(),
        collateralAccountId: z.string(),
        collateralCoin: z.string(),
        isFlexibleRate: z.enum(['TRUE', 'FALSE']).meta({ examples: ['TRUE'] }),
        loanTerm: z.int().exactOptional(),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1LoanVipLoanableData: t.procedure
    .input(
      z.object({
        loanCoin: z
          .string()
          .meta({ examples: ['BUSD'] })
          .exactOptional(),
        vipLevel: z
          .int32()
          .meta({ examples: [1] })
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1LoanVipCollateralData: t.procedure
    .input(
      z.object({
        collateralCoin: z
          .string()
          .meta({ examples: ['BNB'] })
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1LoanVipRequestData: t.procedure
    .input(
      z.object({
        current: z
          .int32()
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1LoanVipRequestInterestRate: t.procedure
    .input(
      z.object({
        loanCoin: z
          .string()
          .meta({ examples: ['BUSD'] })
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1LoanVipRenew: t.procedure
    .input(
      z.object({
        orderId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        loanTerm: z
          .int()
          .meta({ examples: [30] })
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
        loanAccountId: z.string().meta({ examples: ['12345678'] }),
        loanCoin: z.string().meta({ examples: ['BTC'] }),
        loanAmount: z.string().meta({ examples: ['100.55'] }),
        collateralAccountId: z.string().meta({ examples: ['12345677,12345678,12345679'] }),
        collateralCoin: z.string().meta({ examples: ['BUSD,USDT,ETH'] }),
        loanTerm: z.string().meta({ examples: ['30'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1LoanIncome: t.procedure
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
          .meta({ examples: [20] })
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1LoanBorrow: t.procedure
    .input(
      z.object({
        loanCoin: z.string().meta({ examples: ['BUSD'] }),
        loanAmount: z
          .float32()
          .meta({ examples: [100.1] })
          .exactOptional(),
        collateralCoin: z.string().meta({ examples: ['BNB'] }),
        collateralAmount: z
          .float32()
          .meta({ examples: [50.5] })
          .exactOptional(),
        loanTerm: z.int32().meta({ examples: [30] }),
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
        loanCoin: z.string().meta({ examples: ['BUSD'] }),
        loanAmount: z.string().meta({ examples: ['100.5'] }),
        collateralCoin: z.string().meta({ examples: ['BNB'] }),
        collateralAmount: z.string().meta({ examples: ['50.5'] }),
        hourlyInterestRate: z.string().meta({ examples: ['0.001234'] }),
        orderId: z.string().meta({ examples: ['100000001'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1LoanBorrowHistory: t.procedure
    .input(
      z.object({
        orderId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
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
        current: z
          .int32()
          .meta({ examples: [1] })
          .exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [10] })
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1LoanOngoingOrders: t.procedure
    .input(
      z.object({
        orderId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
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
          .int32()
          .meta({ examples: [1] })
          .exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [10] })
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1LoanRepay: t.procedure
    .input(
      z.object({
        orderId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [123456789] }),
        amount: z.number().meta({ examples: [100.5] }),
        type: z
          .int32()
          .meta({ examples: [1] })
          .exactOptional(),
        collateralReturn: z
          .boolean()
          .meta({ examples: [true] })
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
    .output(z.xor([RepaymentInfoSchema, RepaymentInfo2Schema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1LoanRepayHistory: t.procedure
    .input(
      z.object({
        orderId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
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
        current: z
          .int32()
          .meta({ examples: [1] })
          .exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [10] })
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1LoanAdjustLtv: t.procedure
    .input(
      z.object({
        orderId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [123456789] }),
        amount: z.number().meta({ examples: [100.5] }),
        direction: z.enum(['ADDITIONAL', 'REDUCED']).meta({ examples: ['ADDITIONAL'] }),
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
        loanCoin: z.string().meta({ examples: ['BUSD'] }),
        collateralCoin: z.string().meta({ examples: ['BNB'] }),
        direction: z.string().meta({ examples: ['ADDITIONAL'] }),
        amount: z.string().meta({ examples: ['5.235'] }),
        currentLTV: z.string().meta({ examples: ['0.52'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1LoanLtvAdjustmentHistory: t.procedure
    .input(
      z.object({
        orderId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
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
        current: z
          .int32()
          .meta({ examples: [1] })
          .exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [10] })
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1LoanLoanableData: t.procedure
    .input(
      z.object({
        loanCoin: z
          .string()
          .meta({ examples: ['BUSD'] })
          .exactOptional(),
        vipLevel: z
          .int32()
          .meta({ examples: [1] })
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1LoanCollateralData: t.procedure
    .input(
      z.object({
        collateralCoin: z
          .string()
          .meta({ examples: ['BNB'] })
          .exactOptional(),
        vipLevel: z
          .int32()
          .meta({ examples: [1] })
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1LoanRepayCollateralRate: t.procedure
    .input(
      z.object({
        loanCoin: z.string().meta({ examples: ['BUSD'] }),
        collateralCoin: z.string().meta({ examples: ['BNB'] }),
        repayAmount: z.float32(),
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
        loanCoin: z.string().meta({ examples: ['BUSD'] }),
        collateralCoin: z.string().meta({ examples: ['BUSD'] }),
        repayAmount: z.string().meta({ examples: ['1000'] }),
        rate: z
          .string()
          .meta({ description: 'rate of collateral coin/loan coin', examples: ['300.36781234'] }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1LoanCustomizeMarginCall: t.procedure
    .input(
      z.object({
        orderId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        collateralCoin: z
          .string()
          .meta({ examples: ['BNB'] })
          .exactOptional(),
        marginCall: z.float32(),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV2LoanFlexibleBorrow: t.procedure
    .input(
      z.object({
        loanCoin: z
          .string()
          .meta({ examples: ['BUSD'] })
          .exactOptional(),
        loanAmount: z
          .float32()
          .meta({ examples: [100.1] })
          .exactOptional(),
        collateralCoin: z
          .string()
          .meta({ examples: ['BNB'] })
          .exactOptional(),
        collateralAmount: z
          .float32()
          .meta({ examples: [50.5] })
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
        loanCoin: z.string().meta({ examples: ['BUSD'] }),
        loanAmount: z.string().meta({ examples: ['100.5'] }),
        collateralCoin: z
          .string()
          .meta({ examples: ['BNB'] })
          .exactOptional(),
        collateralAmount: z.string().meta({ examples: ['50.5'] }),
        status: z.string().meta({ examples: ['Succeeds'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV2LoanFlexibleOngoingOrders: t.procedure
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
          .int32()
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV2LoanFlexibleBorrowHistory: t.procedure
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
        current: z
          .int32()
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV2LoanFlexibleRepay: t.procedure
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
        repayAmount: z.float32(),
        collateralReturn: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        fullRepayment: z
          .boolean()
          .meta({ examples: [true] })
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV2LoanFlexibleRepayHistory: t.procedure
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
        current: z
          .int32()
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV2LoanFlexibleAdjustLtv: t.procedure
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
        adjustmentAmount: z.float32(),
        direction: z.enum(['ADDITIONAL', 'REDUCED']),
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
        loanCoin: z.string().meta({ examples: ['BUSD'] }),
        collateralCoin: z.string().meta({ examples: ['BNB'] }),
        direction: z.string().meta({ examples: ['ADDITIONAL'] }),
        adjustmentAmount: z.string().meta({ examples: ['5.235'] }),
        currentLTV: z.string().meta({ examples: ['0.235'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV2LoanFlexibleLtvAdjustmentHistory: t.procedure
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
        current: z
          .int32()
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV2LoanFlexibleLoanableData: t.procedure
    .input(
      z.object({
        loanCoin: z
          .string()
          .meta({ examples: ['BUSD'] })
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV2LoanFlexibleCollateralData: t.procedure
    .input(
      z.object({
        collateralCoin: z
          .string()
          .meta({ examples: ['BNB'] })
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1PayTransactions: t.procedure
    .input(
      z.object({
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
          .meta({ examples: [100] })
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1ConvertExchangeInfo: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1ConvertAssetInfo: t.procedure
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
          asset: z.string().meta({ examples: ['BTC'] }),
          fraction: z.int32().meta({ examples: [8] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1ConvertGetQuote: t.procedure
    .input(
      z.object({
        fromAsset: z.string().meta({ examples: ['BTC'] }),
        toAsset: z.string().meta({ examples: ['USDT'] }),
        fromAmount: z
          .float32()
          .meta({ examples: [1] })
          .exactOptional(),
        toAmount: z
          .float32()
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1ConvertAcceptQuote: t.procedure
    .input(
      z.object({
        quoteId: z.string().meta({ examples: [1000] }),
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
        orderId: z.string().meta({ examples: ['933256278426274426'] }),
        createTime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1623381330472] }),
        orderStatus: z.string().meta({ examples: ['PROCESS'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1ConvertOrderStatus: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1ConvertLimitPlaceOrder: t.procedure
    .input(
      z.object({
        baseAsset: z.string().meta({ examples: ['BUSD'] }),
        quoteAsset: z.string().meta({ examples: ['USDT'] }),
        limitPrice: z.number(),
        baseAmount: z.number().exactOptional(),
        quoteAmount: z.number().exactOptional(),
        side: z.enum(['SELL', 'BUY']).meta({ examples: ['SELL'] }),
        walletType: z
          .enum(['SPOT', 'FUNDING', 'SPOT_FUNDING'])
          .meta({ examples: ['SPOT'] })
          .exactOptional(),
        expiredType: z
          .enum(['1_D', '3_D', '7_D', '30_D'])
          .meta({ examples: ['1_D'] })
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
        orderId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: ['1603680255057330400'] }),
        status: z.string().meta({ examples: ['PROCESS'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1ConvertLimitCancelOrder: t.procedure
    .input(
      z.object({
        orderId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1603680255057330400] }),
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
        orderId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1603680255057330400] }),
        status: z.string().meta({ examples: ['CANCELED'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1ConvertLimitQueryOpenOrders: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1ConvertTradeFlow: t.procedure
    .input(
      z.object({
        startTime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1624248872184] }),
        endTime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1624248872185] }),
        limit: z
          .int32()
          .meta({ examples: [100] })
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1RebateTaxQuery: t.procedure
    .input(
      z.object({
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
        page: z
          .int32()
          .meta({ examples: [1] })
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1NftHistoryTransactions: t.procedure
    .input(
      z.object({
        orderType: z.int32().meta({ examples: [1] }),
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
          .meta({ examples: [50] })
          .exactOptional(),
        page: z
          .int32()
          .meta({ examples: [1] })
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1NftHistoryDeposit: t.procedure
    .input(
      z.object({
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
          .meta({ examples: [50] })
          .exactOptional(),
        page: z
          .int32()
          .meta({ examples: [1] })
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1NftHistoryWithdraw: t.procedure
    .input(
      z.object({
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
          .meta({ examples: [50] })
          .exactOptional(),
        page: z
          .int32()
          .meta({ examples: [1] })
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1NftUserGetAsset: t.procedure
    .input(
      z.object({
        limit: z
          .int32()
          .meta({ examples: [50] })
          .exactOptional(),
        page: z
          .int32()
          .meta({ examples: [1] })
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
        total: z.int32().meta({ examples: [347] }),
        list: z.array(
          z.object({
            network: z.string().meta({ examples: ['BSC'] }),
            contractAddress: z.string().meta({ examples: ['REGULAR11234567891779'] }),
            tokenId: z.string().meta({ examples: ['100900000017'] }),
          }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1GiftcardCreateCode: t.procedure
    .input(
      z.object({
        token: z.string(),
        amount: z.number(),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1GiftcardRedeemCode: t.procedure
    .input(
      z.object({
        code: z.string(),
        externalUid: z.string().exactOptional(),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1GiftcardVerify: t.procedure
    .input(
      z.object({
        referenceNo: z.string(),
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
        code: z.string().meta({ examples: ['000000'] }),
        message: z.string().meta({ examples: ['success'] }),
        data: z.object({
          valid: z.boolean(),
          token: z.string().meta({ examples: ['BNB'] }),
          amount: z.string().meta({ examples: ['0.00000001'] }),
        }),
        success: z.boolean(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1GiftcardCryptographyRsaPublicKey: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1GiftcardBuyCode: t.procedure
    .input(
      z.object({
        baseToken: z.string(),
        faceToken: z.string(),
        baseTokenAmount: z.number(),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1GiftcardBuyCodeTokenLimit: t.procedure
    .input(
      z.object({
        baseToken: z.string(),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1LendingAutoInvestTargetAssetList: t.procedure
    .input(
      z.object({
        targetAsset: z.string().exactOptional(),
        size: z
          .int32()
          .meta({ examples: [100] })
          .exactOptional(),
        current: z
          .int32()
          .meta({ examples: [1] })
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1LendingAutoInvestTargetAssetRoiList: t.procedure
    .input(
      z.object({
        targetAsset: z.string().meta({ examples: ['BTC'] }),
        hisRoiType: z.string().meta({ examples: ['FIVE_YEAR'] }),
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
          date: z.string().meta({ examples: ['1648378800000'] }),
          simulateRoi: z.string().meta({ examples: ['1.75'] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1LendingAutoInvestAllAsset: t.procedure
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
      z.object({
        targetAssets: z.array(z.string().meta({ examples: [['BTC', 'BNB']] })),
        sourceAssets: z.array(z.string().meta({ examples: [['BTC', 'BNB']] })),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1LendingAutoInvestSourceAssetList: t.procedure
    .input(
      z.object({
        targetAsset: z
          .string()
          .meta({ examples: ['BTC'] })
          .exactOptional(),
        indexId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1] })
          .exactOptional(),
        usageType: z.string().meta({ examples: ['RECURRING'] }),
        flexibleAllowedToUse: z
          .boolean()
          .meta({ examples: [true] })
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1LendingAutoInvestPlanAdd: t.procedure
    .input(
      z.object({
        sourceType: z.enum(['MAIN_SITE', 'TR']).meta({ examples: ['MAIN_SITE'] }),
        requestId: z.string().exactOptional(),
        planType: z.enum(['SINGLE', 'PORTFOLIO', 'INDEX']).meta({ examples: ['SINGLE'] }),
        IndexId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        subscriptionAmount: z.float32(),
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
        subscriptionStartDay: z.int().exactOptional(),
        subscriptionStartWeekday: z
          .enum(['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'])
          .exactOptional(),
        subscriptionStartTime: z.int(),
        sourceAsset: z.string().meta({ examples: ['USDT'] }),
        flexibleAllowedToUse: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        details: z.array(
          z.object({
            targetAsset: z
              .string()
              .meta({ examples: ['BTC'] })
              .exactOptional(),
            percentage: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .exactOptional(),
          }),
        ),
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
        planId: z.int().meta({ examples: [12345] }),
        nextExecutionDateTime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1648378800000] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1LendingAutoInvestPlanEdit: t.procedure
    .input(
      z.object({
        planId: z.int(),
        subscriptionAmount: z.float32(),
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
        subscriptionStartDay: z.int().exactOptional(),
        subscriptionStartWeekday: z
          .enum(['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'])
          .exactOptional(),
        subscriptionStartTime: z.int(),
        sourceAsset: z.string().meta({ examples: ['USDT'] }),
        flexibleAllowedToUse: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        details: z
          .array(
            z.object({
              targetAsset: z
                .string()
                .meta({ examples: ['BTC'] })
                .exactOptional(),
              percentage: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .exactOptional(),
            }),
          )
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
        planId: z.int().meta({ examples: [12345] }),
        nextExecutionDateTime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1648378800000] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1LendingAutoInvestPlanEditStatus: t.procedure
    .input(
      z.object({
        planId: z.int(),
        status: z.enum(['ONGOING', 'PAUSED', 'REMOVED']),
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
        planId: z.int().meta({ examples: [12345] }),
        nextExecutionDateTime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1648378800000] }),
        status: z.string().meta({ examples: ['ONGOING'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1LendingAutoInvestPlanList: t.procedure
    .input(
      z.object({
        planType: z.string(),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1LendingAutoInvestPlanId: t.procedure
    .input(
      z.object({
        planId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        requestId: z.string().exactOptional(),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1LendingAutoInvestHistoryList: t.procedure
    .input(
      z.object({
        planId: z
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
        targetAsset: z.number().exactOptional(),
        planType: z.enum(['SINGLE', 'PORTFOLIO', 'INDEX', 'ALL']).exactOptional(),
        size: z
          .int32()
          .meta({ examples: [100] })
          .exactOptional(),
        current: z
          .int32()
          .meta({ examples: [1] })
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1LendingAutoInvestIndexInfo: t.procedure
    .input(
      z.object({
        indexId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1LendingAutoInvestIndexUserSummary: t.procedure
    .input(
      z.object({
        indexId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1LendingAutoInvestOneOff: t.procedure
    .input(
      z.object({
        sourceType: z.string().meta({ examples: ['MAIN_SITE'] }),
        requestId: z
          .string()
          .meta({ examples: ['TR12354859'] })
          .exactOptional(),
        subscriptionAmount: z.float32().meta({ examples: [10.1] }),
        sourceAsset: z.string().meta({ examples: ['USDT'] }),
        flexibleAllowedToUse: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        planId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [12345] })
          .exactOptional(),
        indexId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1] })
          .exactOptional(),
        details: z
          .array(
            z.object({
              targetAsset: z
                .string()
                .meta({ examples: ['BTC'] })
                .exactOptional(),
              percentage: z
                .int()
                .meta({ examples: [40] })
                .exactOptional(),
            }),
          )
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
        transactionId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [12345] }),
        waitSecond: z.int32().meta({ examples: [5] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1LendingAutoInvestOneOffStatus: t.procedure
    .input(
      z.object({
        transactionId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [12345] }),
        requestId: z
          .string()
          .meta({ examples: ['TR12354859'] })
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
        transactionId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [12345] }),
        status: z.string().meta({ examples: ['SUCCESS'] }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1LendingAutoInvestRedeem: t.procedure
    .input(
      z.object({
        indexId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [123456] }),
        requestId: z
          .string()
          .meta({ examples: ['TR12354859'] })
          .exactOptional(),
        redemptionPercentage: z.int().meta({ examples: [10] }),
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
        redemptionId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [12345] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1LendingAutoInvestRedeemHistory: t.procedure
    .input(
      z.object({
        requestId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [12345] }),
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
        current: z
          .int32()
          .meta({ examples: [1] })
          .exactOptional(),
        asset: z
          .string()
          .meta({ examples: ['BTC'] })
          .exactOptional(),
        size: z
          .int32()
          .meta({ examples: [100] })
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1LendingAutoInvestRebalanceHistory: t.procedure
    .input(
      z.object({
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
        current: z
          .int32()
          .meta({ examples: [1] })
          .exactOptional(),
        size: z
          .int32()
          .meta({ examples: [100] })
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV2EthStakingEthStake: t.procedure
    .input(
      z.object({
        amount: z.number(),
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
        success: z.boolean().meta({ examples: [true] }),
        wbethAmount: z.string().meta({ examples: ['0.23092091'] }),
        conversionRatio: z
          .string()
          .meta({ description: 'ETH amount per 1 WBETH', examples: ['1.001212342342'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1EthStakingEthRedeem: t.procedure
    .input(
      z.object({
        asset: z.string().exactOptional(),
        amount: z.number(),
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
        success: z.boolean().meta({ examples: [true] }),
        arrivalTime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1575018510000] }),
        ethAmount: z.string().meta({ examples: ['0.23092091'] }),
        conversionRatio: z.string().meta({ examples: ['1.00121234'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1EthStakingEthHistoryStakingHistory: t.procedure
    .input(
      z.object({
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
        current: z
          .int32()
          .meta({ examples: [1] })
          .exactOptional(),
        size: z
          .int32()
          .meta({ examples: [100] })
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1EthStakingEthHistoryRedemptionHistory: t.procedure
    .input(
      z.object({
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
        current: z
          .int32()
          .meta({ examples: [1] })
          .exactOptional(),
        size: z
          .int32()
          .meta({ examples: [100] })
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1EthStakingEthHistoryRewardsHistory: t.procedure
    .input(
      z.object({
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
        current: z
          .int32()
          .meta({ examples: [1] })
          .exactOptional(),
        size: z
          .int32()
          .meta({ examples: [100] })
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1EthStakingEthQuota: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1EthStakingEthHistoryRateHistory: t.procedure
    .input(
      z.object({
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
        current: z
          .int32()
          .meta({ examples: [1] })
          .exactOptional(),
        size: z
          .int32()
          .meta({ examples: [100] })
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV2EthStakingAccount: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1EthStakingWbethWrap: t.procedure
    .input(
      z.object({
        amount: z.number(),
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
        success: z.boolean().meta({ examples: [true] }),
        wbethAmount: z.string().meta({ examples: ['0.22330928'] }),
        exchangeRate: z.string().meta({ examples: ['1.001212343432'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1EthStakingWbethHistoryWrapHistory: t.procedure
    .input(
      z.object({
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
        current: z
          .int32()
          .meta({ examples: [1] })
          .exactOptional(),
        size: z
          .int32()
          .meta({ examples: [100] })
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1EthStakingWbethHistoryUnwrapHistory: t.procedure
    .input(
      z.object({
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
        current: z
          .int32()
          .meta({ examples: [1] })
          .exactOptional(),
        size: z
          .int32()
          .meta({ examples: [100] })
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1EthStakingEthHistoryWbethRewardsHistory: t.procedure
    .input(
      z.object({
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
        current: z
          .int32()
          .meta({ examples: [1] })
          .exactOptional(),
        size: z
          .int32()
          .meta({ examples: [100] })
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1CopyTradingFuturesUserStatus: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1CopyTradingFuturesLeadSymbol: t.procedure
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
      z.object({
        code: z.string().meta({ examples: ['000000'] }),
        message: z.string().meta({ examples: ['success'] }),
        data: z.object({
          symbol: z.string().meta({ examples: ['BTCUSDT'] }),
          baseAsset: z.string().meta({ examples: ['BTC'] }),
          quoteAsset: z.string().meta({ examples: ['USDT'] }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1SimpleEarnFlexibleList: t.procedure
    .input(
      z.object({
        asset: z
          .string()
          .meta({ examples: ['BTC'] })
          .exactOptional(),
        current: z
          .int32()
          .meta({ examples: [1] })
          .exactOptional(),
        size: z
          .int32()
          .meta({ examples: [100] })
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1SimpleEarnLockedList: t.procedure
    .input(
      z.object({
        asset: z
          .string()
          .meta({ examples: ['BNB'] })
          .exactOptional(),
        current: z
          .int32()
          .meta({ examples: [1] })
          .exactOptional(),
        size: z
          .int32()
          .meta({ examples: [100] })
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1SimpleEarnFlexibleSubscribe: t.procedure
    .input(
      z.object({
        productId: z.string(),
        amount: z.number(),
        autoSubscribe: z.boolean().exactOptional(),
        sourceAccount: z.string().exactOptional(),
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
        purchaseId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [40607] }),
        success: z.boolean().meta({ examples: [true] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1SimpleEarnLockedSubscribe: t.procedure
    .input(
      z.object({
        projectId: z.string(),
        amount: z.number(),
        autoSubscribe: z.boolean().exactOptional(),
        sourceAccount: z.string().exactOptional(),
        redeemTo: z.enum(['SPOT', 'FLEXIBLE']).exactOptional(),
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
        purchaseId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [40607] }),
        positionId: z.string().meta({ examples: ['12345'] }),
        success: z.boolean().meta({ examples: [true] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1SimpleEarnFlexibleRedeem: t.procedure
    .input(
      z.object({
        productId: z.string(),
        redeemAll: z.boolean().exactOptional(),
        amount: z.number().exactOptional(),
        destAccount: z.string().exactOptional(),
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
        redeemId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [40607] }),
        success: z.boolean().meta({ examples: [true] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1SimpleEarnLockedRedeem: t.procedure
    .input(
      z.object({
        positionId: z.string(),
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
        redeemId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [40607] }),
        success: z.boolean().meta({ examples: [true] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1SimpleEarnFlexiblePosition: t.procedure
    .input(
      z.object({
        asset: z.string().exactOptional(),
        productId: z.string().exactOptional(),
        current: z
          .int32()
          .meta({ examples: [1] })
          .exactOptional(),
        size: z
          .int32()
          .meta({ examples: [100] })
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1SimpleEarnLockedPosition: t.procedure
    .input(
      z.object({
        asset: z.string().exactOptional(),
        positionId: z.string().exactOptional(),
        projectId: z.string().exactOptional(),
        current: z
          .int32()
          .meta({ examples: [1] })
          .exactOptional(),
        size: z
          .int32()
          .meta({ examples: [100] })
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1SimpleEarnAccount: t.procedure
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
      z.object({
        totalAmountInBTC: z.string().meta({ examples: ['0.01067982'] }),
        totalAmountInUSDT: z.string().meta({ examples: ['77.13289230'] }),
        totalFlexibleAmountInBTC: z.string().meta({ examples: ['0.00000000'] }),
        totalFlexibleAmountInUSDT: z.string().meta({ examples: ['0.00000000'] }),
        totalLockedInBTC: z.string().meta({ examples: ['0.01067982'] }),
        totalLockedInUSDT: z.string().meta({ examples: ['77.13289230'] }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1SimpleEarnFlexibleHistorySubscriptionRecord: t.procedure
    .input(
      z.object({
        productId: z.string().exactOptional(),
        purchaseId: z.string().exactOptional(),
        asset: z.string().exactOptional(),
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
        current: z
          .int32()
          .meta({ examples: [1] })
          .exactOptional(),
        size: z
          .int32()
          .meta({ examples: [100] })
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1SimpleEarnLockedHistorySubscriptionRecord: t.procedure
    .input(
      z.object({
        purchaseId: z.string().exactOptional(),
        asset: z.string().exactOptional(),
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
        current: z
          .int32()
          .meta({ examples: [1] })
          .exactOptional(),
        size: z
          .int32()
          .meta({ examples: [100] })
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1SimpleEarnFlexibleHistoryRedemptionRecord: t.procedure
    .input(
      z.object({
        productId: z.string().exactOptional(),
        redeemId: z.string().exactOptional(),
        asset: z.string().exactOptional(),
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
        current: z
          .int32()
          .meta({ examples: [1] })
          .exactOptional(),
        size: z
          .int32()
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1SimpleEarnLockedHistoryRedemptionRecord: t.procedure
    .input(
      z.object({
        positionId: z.string().exactOptional(),
        redeemId: z.string().exactOptional(),
        asset: z.string().exactOptional(),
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
        current: z
          .int32()
          .meta({ examples: [1] })
          .exactOptional(),
        size: z
          .int32()
          .meta({ examples: [100] })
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1SimpleEarnFlexibleHistoryRewardsRecord: t.procedure
    .input(
      z.object({
        productId: z.string().exactOptional(),
        asset: z.string().exactOptional(),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1SimpleEarnLockedHistoryRewardsRecord: t.procedure
    .input(
      z.object({
        positionId: z.string().exactOptional(),
        asset: z.string().exactOptional(),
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
        size: z
          .int32()
          .meta({ examples: [100] })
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1SimpleEarnFlexibleSetAutoSubscribe: t.procedure
    .input(
      z.object({
        productId: z.string(),
        autoSubscribe: z.boolean(),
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
    .output(z.object({ success: z.boolean().meta({ examples: [true] }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1SimpleEarnLockedSetAutoSubscribe: t.procedure
    .input(
      z.object({
        positionId: z.string(),
        autoSubscribe: z.boolean(),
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
    .output(z.object({ success: z.boolean().meta({ examples: [true] }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1SimpleEarnFlexiblePersonalLeftQuota: t.procedure
    .input(
      z.object({
        productId: z.string(),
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
    .output(z.object({ leftPersonalQuota: z.string().meta({ examples: ['1000'] }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1SimpleEarnLockedPersonalLeftQuota: t.procedure
    .input(
      z.object({
        projectId: z.string(),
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
    .output(z.object({ leftPersonalQuota: z.string().meta({ examples: ['1000'] }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1SimpleEarnFlexibleSubscriptionPreview: t.procedure
    .input(
      z.object({
        productId: z.string(),
        amount: z.number(),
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
        totalAmount: z.string().meta({ examples: ['1232.32230982'] }),
        rewardAsset: z.string().meta({ examples: ['BUSD'] }),
        airDropAsset: z.string().meta({ examples: ['BETH'] }),
        estDailyBonusRewards: z.string().meta({ examples: ['0.22759183'] }),
        estDailyRealTimeRewards: z.string().meta({ examples: ['0.22759183'] }),
        estDailyAirdropRewards: z.string().meta({ examples: ['0.22759183'] }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1SimpleEarnLockedSubscriptionPreview: t.procedure
    .input(
      z.object({
        projectId: z.string(),
        amount: z.number(),
        autoSubscribe: z.boolean().exactOptional(),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1SimpleEarnLockedSetRedeemOption: t.procedure
    .input(
      z.object({
        positionId: z.string(),
        redeemTo: z.enum(['SPOT', 'FLEXIBLE']).exactOptional(),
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
    .output(z.object({ success: z.boolean().meta({ examples: [true] }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1SimpleEarnFlexibleHistoryRateHistory: t.procedure
    .input(
      z.object({
        productId: z.string(),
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
        current: z
          .int32()
          .meta({ examples: [1] })
          .exactOptional(),
        size: z
          .int32()
          .meta({ examples: [100] })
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1SimpleEarnFlexibleHistoryCollateralRecord: t.procedure
    .input(
      z.object({
        productId: z.string().exactOptional(),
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
        current: z
          .int32()
          .meta({ examples: [1] })
          .exactOptional(),
        size: z
          .int32()
          .meta({ examples: [100] })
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1DciProductList: t.procedure
    .input(
      z.object({
        optionType: z.enum(['CALL', 'PUT']),
        exercisedCoin: z.string(),
        investCoin: z.string(),
        pageSize: z.string().exactOptional(),
        pageIndex: z.int32().exactOptional(),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1DciProductSubscribe: t.procedure
    .input(
      z.object({
        id: z.string(),
        orderId: z.string(),
        depositAmount: z.number(),
        autoCompoundPlan: z.enum(['NONE', 'STANDARD', 'ADVANCE']),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1DciProductPositions: t.procedure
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
        pageIndex: z.int32().exactOptional(),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSapiV1DciProductAccounts: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSapiV1DciProductAutoCompoundEditStatus: t.procedure
    .input(
      z.object({
        positionId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        autoCompoundPlan: z.enum(['NONE', 'STANDARD', 'ADVANCE']),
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
        positionId: z.string().meta({ examples: [123456789] }),
        autoCompoundPlan: z
          .string()
          .meta({ description: 'NONE, STANDARD, ADVANCED', examples: ['ADVANCED'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
