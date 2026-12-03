import * as z from 'zod'

export const AccountSchema = z.object({
  makerCommission: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [15] }),
  takerCommission: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [15] }),
  buyerCommission: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [0] }),
  sellerCommission: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [0] }),
  commissionRates: z.object({
    maker: z.string().meta({ examples: ['0.00150000'] }),
    taker: z.string().meta({ examples: ['0.00150000'] }),
    buyer: z.string().meta({ examples: ['0.00000000'] }),
    seller: z.string().meta({ examples: ['0.00000000'] }),
  }),
  canTrade: z.boolean(),
  canWithdraw: z.boolean(),
  canDeposit: z.boolean(),
  brokered: z.boolean().meta({ examples: [false] }),
  requireSelfTradePrevention: z.boolean().meta({ examples: [false] }),
  preventSor: z.boolean().meta({ examples: [false] }),
  updateTime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [123456789] }),
  accountType: z.string().meta({ examples: ['SPOT'] }),
  balances: z.array(
    z.object({
      asset: z.string().meta({ examples: ['BTC'] }),
      free: z.string().meta({ examples: ['4723846.89208129'] }),
      locked: z.string().meta({ examples: ['0.00000000'] }),
    }),
  ),
  permissions: z.array(z.string().meta({ examples: ['SPOT'] })),
  uid: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [354937868] }),
})

export type AccountSchema = z.infer<typeof AccountSchema>

export const OrderSchema = z.object({
  symbol: z.string().meta({ examples: ['BNBBTC'] }),
  origClientOrderId: z.string().meta({ examples: ['msXkySR3u5uYwpvRMFsi3u'] }),
  orderId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [28] }),
  orderListId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unless OCO, value will be -1', examples: [-1] }),
  clientOrderId: z.string().meta({ examples: ['6gCrw2kRUAF9CvJDGP16IP'] }),
  transactTime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1507725176595] }),
  price: z.string().meta({ examples: ['1.00000000'] }),
  origQty: z.string().meta({ examples: ['10.00000000'] }),
  executedQty: z.string().meta({ examples: ['10.00000000'] }),
  cummulativeQuoteQty: z.string().meta({ examples: ['10.00000000'] }),
  status: z.string().meta({ examples: ['FILLED'] }),
  timeInForce: z.string().meta({ examples: ['GTC'] }),
  type: z.string().meta({ examples: ['LIMIT'] }),
  side: z.string().meta({ examples: ['SELL'] }),
  selfTradePreventionMode: z.string().meta({ examples: ['NONE'] }),
})

export type OrderSchema = z.infer<typeof OrderSchema>

export const OcoOrderSchema = z.object({
  orderListId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1929] }),
  contingencyType: z.string().meta({ examples: ['OCO'] }),
  listStatusType: z.string().meta({ examples: ['ALL_DONE'] }),
  listOrderStatus: z.string().meta({ examples: ['ALL_DONE'] }),
  listClientOrderId: z.string().meta({ examples: ['C3wyj4WVEktd7u9aVBRXcN'] }),
  transactionTime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1574040868128] }),
  symbol: z.string().meta({ examples: ['BNBBTC'] }),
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
          { symbol: 'BNBBTC', orderId: 2, clientOrderId: 'pO9ufTiFGg3nw2fOdgeOXa' },
          { symbol: 'BNBBTC', orderId: 3, clientOrderId: 'TXOvglzXuaubXAaENpaRCB' },
        ],
      ],
    }),
  orderReports: z
    .array(
      z.object({
        symbol: z.string(),
        origClientOrderId: z.string(),
        orderId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        orderListId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        clientOrderId: z.string(),
        price: z.string(),
        origQty: z.string(),
        executedQty: z.string(),
        cummulativeQuoteQty: z.string(),
        status: z.string(),
        timeInForce: z.string(),
        type: z.string(),
        side: z.string(),
        stopPrice: z.string(),
        selfTradePreventionMode: z.string(),
        transactTime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .meta({
      examples: [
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

export type OcoOrderSchema = z.infer<typeof OcoOrderSchema>

export const MarginOcoOrderSchema = z.object({
  orderListId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [0] }),
  contingencyType: z.string().meta({ examples: ['OCO'] }),
  listStatusType: z.string().meta({ examples: ['ALL_DONE'] }),
  listOrderStatus: z.string().meta({ examples: ['ALL_DONE'] }),
  listClientOrderId: z.string().meta({ examples: ['C3wyj4WVEktd7u9aVBRXcN'] }),
  transactionTime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1574040868128] }),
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
            { symbol: 'BNBUSDT', orderId: 2, clientOrderId: 'pO9ufTiFGg3nw2fOdgeOXa' },
            { symbol: 'BNBUSDT', orderId: 3, clientOrderId: 'TXOvglzXuaubXAaENpaRCB' },
          ],
        ],
      }),
  ),
  orderReports: z.array(
    z
      .object({
        symbol: z.string(),
        origClientOrderId: z.string(),
        orderId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        orderListId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        clientOrderId: z.string(),
        price: z.string(),
        origQty: z.string(),
        executedQty: z.string(),
        cummulativeQuoteQty: z.string(),
        status: z.string(),
        timeInForce: z.string(),
        type: z.string(),
        side: z.string(),
        stopPrice: z.string(),
      })
      .meta({
        examples: [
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

export type MarginOcoOrderSchema = z.infer<typeof MarginOcoOrderSchema>

export const OrderDetailsSchema = z.object({
  symbol: z.string().meta({ examples: ['LTCBTC'] }),
  orderId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1] }),
  orderListId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unless OCO, value will be -1', examples: [-1] }),
  clientOrderId: z.string().meta({ examples: ['myOrder1'] }),
  price: z.string().meta({ examples: ['0.1'] }),
  origQty: z.string().meta({ examples: ['1.0'] }),
  executedQty: z.string().meta({ examples: ['0.0'] }),
  cummulativeQuoteQty: z.string().meta({ examples: ['0.0'] }),
  status: z.string().meta({ examples: ['NEW'] }),
  timeInForce: z.string().meta({ examples: ['GTC'] }),
  type: z.string().meta({ examples: ['LIMIT'] }),
  side: z.string().meta({ examples: ['BUY'] }),
  stopPrice: z.string().meta({ examples: ['0.0'] }),
  icebergQty: z.string().meta({ examples: ['0.0'] }),
  time: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1499827319559] }),
  updateTime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1499827319559] }),
  isWorking: z.boolean(),
  workingTime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1499827319559] }),
  origQuoteOrderQty: z.string().meta({ examples: ['0.00000000'] }),
  selfTradePreventionMode: z.string().meta({ examples: ['NONE'] }),
  preventedMatchId: z
    .int()
    .meta({ examples: [0] })
    .exactOptional(),
  preventedQuantity: z
    .string()
    .meta({ examples: ['1.200000'] })
    .exactOptional(),
})

export type OrderDetailsSchema = z.infer<typeof OrderDetailsSchema>

export const OrderResponseAckSchema = z.object({
  symbol: z.string().meta({ examples: ['BTCUSDT'] }),
  orderId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [28] }),
  orderListId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [-1] }),
  clientOrderId: z.string().meta({ examples: ['6gCrw2kRUAF9CvJDGP16IP'] }),
  transactTime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1507725176595] }),
})

export type OrderResponseAckSchema = z.infer<typeof OrderResponseAckSchema>

export const OrderResponseResultSchema = z.object({
  symbol: z.string().meta({ examples: ['BTCUSDT'] }),
  orderId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [28] }),
  orderListId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [-1] }),
  clientOrderId: z.string().meta({ examples: ['6gCrw2kRUAF9CvJDGP16IP'] }),
  transactTime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1507725176595] }),
  price: z.string().meta({ examples: ['0.00000000'] }),
  origQty: z.string().meta({ examples: ['10.00000000'] }),
  executedQty: z.string().meta({ examples: ['10.00000000'] }),
  cummulativeQuoteQty: z.string().meta({ examples: ['10.00000000'] }),
  status: z.string().meta({ examples: ['FILLED'] }),
  timeInForce: z.string().meta({ examples: ['GTC'] }),
  type: z.string().meta({ examples: ['MARKET'] }),
  side: z.string().meta({ examples: ['SELL'] }),
  strategyId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1] })
    .exactOptional(),
  strategyType: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1000000] })
    .exactOptional(),
  workingTime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1507725176595] }),
  selfTradePreventionMode: z.string().meta({ examples: ['NONE'] }),
})

export type OrderResponseResultSchema = z.infer<typeof OrderResponseResultSchema>

export const OrderResponseFullSchema = z.object({
  symbol: z.string().meta({ examples: ['BTCUSDT'] }),
  orderId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [28] }),
  orderListId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [-1] }),
  clientOrderId: z.string().meta({ examples: ['6gCrw2kRUAF9CvJDGP16IP'] }),
  transactTime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1507725176595] }),
  price: z.string().meta({ examples: ['0.00000000'] }),
  origQty: z.string().meta({ examples: ['10.00000000'] }),
  executedQty: z.string().meta({ examples: ['10.00000000'] }),
  cummulativeQuoteQty: z.string().meta({ examples: ['10.00000000'] }),
  status: z.string().meta({ examples: ['FILLED'] }),
  timeInForce: z.string().meta({ examples: ['GTC'] }),
  type: z.string().meta({ examples: ['MARKET'] }),
  side: z.string().meta({ examples: ['SELL'] }),
  strategyId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1] })
    .exactOptional(),
  strategyType: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1000000] })
    .exactOptional(),
  workingTime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1507725176595] }),
  selfTradePreventionMode: z.string().meta({ examples: ['NONE'] }),
  fills: z.array(
    z.object({
      price: z.string().meta({ examples: ['4000.00000000'] }),
      qty: z.string().meta({ examples: ['1.00000000'] }),
      commission: z.string().meta({ examples: ['4.00000000'] }),
      commissionAsset: z.string().meta({ examples: ['USDT'] }),
    }),
  ),
})

export type OrderResponseFullSchema = z.infer<typeof OrderResponseFullSchema>

export const MarginOrderSchema = z.object({
  symbol: z.string().meta({ examples: ['LTCBTC'] }),
  orderId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [28] }),
  origClientOrderId: z.string().meta({ examples: ['msXkySR3u5uYwpvRMFsi3u'] }),
  clientOrderId: z.string().meta({ examples: ['6gCrw2kRUAF9CvJDGP16IP'] }),
  price: z.string().meta({ examples: ['1.00000000'] }),
  origQty: z.string().meta({ examples: ['10.00000000'] }),
  executedQty: z.string().meta({ examples: ['8.00000000'] }),
  cummulativeQuoteQty: z.string().meta({ examples: ['8.00000000'] }),
  status: z.string().meta({ examples: ['CANCELED'] }),
  timeInForce: z.string().meta({ examples: ['GTC'] }),
  type: z.string().meta({ examples: ['LIMIT'] }),
  side: z.string().meta({ examples: ['SELL'] }),
})

export type MarginOrderSchema = z.infer<typeof MarginOrderSchema>

export const MarginOrderDetailSchema = z.object({
  clientOrderId: z.string().meta({ examples: ['ZwfQzuDIGpceVhKW5DvCmO'] }),
  cummulativeQuoteQty: z.string().meta({ examples: ['0.00000000'] }),
  executedQty: z.string().meta({ examples: ['0.00000000'] }),
  icebergQty: z.string().meta({ examples: ['0.00000000'] }),
  isWorking: z.boolean(),
  orderId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [213205622] }),
  origQty: z.string().meta({ examples: ['0.30000000'] }),
  price: z.string().meta({ examples: ['0.00493630'] }),
  side: z.string().meta({ examples: ['SELL'] }),
  status: z.string().meta({ examples: ['NEW'] }),
  stopPrice: z.string().meta({ examples: ['0.00000000'] }),
  symbol: z.string().meta({ examples: ['BNBBTC'] }),
  isIsolated: z.boolean(),
  time: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1562133008725] }),
  timeInForce: z.string().meta({ examples: ['GTC'] }),
  type: z.string().meta({ examples: ['LIMIT'] }),
  updateTime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1562133008725] }),
  selfTradePreventionMode: z.string().meta({ examples: ['NONE'] }),
})

export type MarginOrderDetailSchema = z.infer<typeof MarginOrderDetailSchema>

export const CanceledMarginOrderDetailSchema = z.object({
  symbol: z.string().meta({ examples: ['BNBUSDT'] }),
  isIsolated: z.boolean(),
  origClientOrderId: z.string().meta({ examples: ['E6APeyTJvkMvLMYMqu1KQ4'] }),
  orderId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [11] }),
  orderListId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [-1] }),
  clientOrderId: z.string().meta({ examples: ['pXLV6Hz6mprAcVYpVMTGgx'] }),
  price: z.string().meta({ examples: ['0.089853'] }),
  origQty: z.string().meta({ examples: ['0.178622'] }),
  executedQty: z.string().meta({ examples: ['0.000000'] }),
  cummulativeQuoteQty: z.string().meta({ examples: ['0.000000'] }),
  status: z.string().meta({ examples: ['CANCELED'] }),
  timeInForce: z.string().meta({ examples: ['GTC'] }),
  type: z.string().meta({ examples: ['LIMIT'] }),
  side: z.string().meta({ examples: ['BUY'] }),
})

export type CanceledMarginOrderDetailSchema = z.infer<typeof CanceledMarginOrderDetailSchema>

export const MarginOrderResponseAckSchema = z.object({
  symbol: z.string().meta({ examples: ['BTCUSDT'] }),
  orderId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [28] }),
  clientOrderId: z.string().meta({ examples: ['6gCrw2kRUAF9CvJDGP16IP'] }),
  isIsolated: z.boolean(),
  transactTime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1507725176595] }),
})

export type MarginOrderResponseAckSchema = z.infer<typeof MarginOrderResponseAckSchema>

export const MarginOrderResponseResultSchema = z.object({
  symbol: z.string().meta({ examples: ['BTCUSDT'] }),
  orderId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [28] }),
  clientOrderId: z.string().meta({ examples: ['6gCrw2kRUAF9CvJDGP16IP'] }),
  transactTime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1507725176595] }),
  price: z.string().meta({ examples: ['1.00000000'] }),
  origQty: z.string().meta({ examples: ['10.00000000'] }),
  executedQty: z.string().meta({ examples: ['10.00000000'] }),
  cummulativeQuoteQty: z.string().meta({ examples: ['10.00000000'] }),
  status: z.string().meta({ examples: ['FILLED'] }),
  timeInForce: z.string().meta({ examples: ['GTC'] }),
  type: z.string().meta({ examples: ['MARKET'] }),
  isIsolated: z.boolean(),
  side: z.string().meta({ examples: ['SELL'] }),
})

export type MarginOrderResponseResultSchema = z.infer<typeof MarginOrderResponseResultSchema>

export const MarginOrderResponseFullSchema = z.object({
  symbol: z.string().meta({ examples: ['BTCUSDT'] }),
  orderId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [28] }),
  clientOrderId: z.string().meta({ examples: ['6gCrw2kRUAF9CvJDGP16IP'] }),
  transactTime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1507725176595] }),
  price: z.string().meta({ examples: ['1.00000000'] }),
  origQty: z.string().meta({ examples: ['10.00000000'] }),
  executedQty: z.string().meta({ examples: ['10.00000000'] }),
  cummulativeQuoteQty: z.string().meta({ examples: ['10.00000000'] }),
  status: z.string().meta({ examples: ['FILLED'] }),
  timeInForce: z.string().meta({ examples: ['GTC'] }),
  type: z.string().meta({ examples: ['MARKET'] }),
  side: z.string().meta({ examples: ['SELL'] }),
  marginBuyBorrowAmount: z
    .number()
    .meta({ description: 'will not return if no margin trade happens', examples: [5] }),
  marginBuyBorrowAsset: z
    .string()
    .meta({ description: 'will not return if no margin trade happens', examples: ['BTC'] }),
  isIsolated: z.boolean(),
  fills: z.array(
    z.object({
      price: z.string().meta({ examples: ['4000.00000000'] }),
      qty: z.string().meta({ examples: ['1.00000000'] }),
      commission: z.string().meta({ examples: ['4.00000000'] }),
      commissionAsset: z.string().meta({ examples: ['USDT'] }),
    }),
  ),
})

export type MarginOrderResponseFullSchema = z.infer<typeof MarginOrderResponseFullSchema>

export const MarginTradeSchema = z.object({
  commission: z.string().meta({ examples: ['0.00006000'] }),
  commissionAsset: z.string().meta({ examples: ['BTC'] }),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [28] }),
  isBestMatch: z.boolean(),
  isBuyer: z.boolean(),
  isMaker: z.boolean(),
  orderId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [28] }),
  price: z.string().meta({ examples: ['0.02000000'] }),
  qty: z.string().meta({ examples: ['1.02000000'] }),
  symbol: z.string().meta({ examples: ['BNBBTC'] }),
  isIsolated: z.boolean().meta({ examples: [false] }),
  time: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1507725176595] }),
})

export type MarginTradeSchema = z.infer<typeof MarginTradeSchema>

export const MarginTransferDetailsSchema = z.object({
  rows: z.array(
    z.object({
      amount: z.string().meta({ examples: ['0.10000000'] }),
      asset: z.string().meta({ examples: ['BNB'] }),
      status: z.string().meta({ examples: ['CONFIRMED'] }),
      timestamp: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ examples: [1566898617000] }),
      txId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ examples: [5240372201] }),
      type: z
        .string()
        .meta({ examples: ['ROLL_IN'] })
        .exactOptional(),
      transFrom: z.string().meta({ examples: ['SPOT'] }),
      transTo: z.string().meta({ examples: ['ISOLATED_MARGIN'] }),
    }),
  ),
  total: z.int32().meta({ examples: [1] }),
})

export type MarginTransferDetailsSchema = z.infer<typeof MarginTransferDetailsSchema>

export const IsolatedMarginAccountInfoSchema = z.object({
  assets: z.array(
    z.object({
      baseAsset: z.object({
        asset: z.string().meta({ examples: ['BTC'] }),
        borrowEnabled: z.boolean(),
        borrowed: z.string().meta({ examples: ['0.00000000'] }),
        free: z.string().meta({ examples: ['0.00000000'] }),
        interest: z.string().meta({ examples: ['0.00000000'] }),
        locked: z.string().meta({ examples: ['0.00000000'] }),
        netAsset: z.string().meta({ examples: ['0.00000000'] }),
        netAssetOfBtc: z.string().meta({ examples: ['0.00000000'] }),
        repayEnabled: z.boolean(),
        totalAsset: z.string().meta({ examples: ['0.00000000'] }),
      }),
      quoteAsset: z.object({
        asset: z.string().meta({ examples: ['USDT'] }),
        borrowEnabled: z.boolean(),
        borrowed: z.string().meta({ examples: ['0.00000000'] }),
        free: z.string().meta({ examples: ['0.00000000'] }),
        interest: z.string().meta({ examples: ['0.00000000'] }),
        locked: z.string().meta({ examples: ['0.00000000'] }),
        netAsset: z.string().meta({ examples: ['0.00000000'] }),
        netAssetOfBtc: z.string().meta({ examples: ['0.00000000'] }),
        repayEnabled: z.boolean(),
        totalAsset: z.string().meta({ examples: ['0.00000000'] }),
      }),
      symbol: z.string().meta({ examples: ['BTCUSDT'] }),
      isolatedCreated: z.boolean(),
      enabled: z.boolean().meta({ description: 'true-enabled, false-disabled' }),
      marginLevel: z.string().meta({ examples: ['0.00000000'] }),
      marginLevelStatus: z
        .string()
        .meta({
          description:
            '"EXCESSIVE", "NORMAL", "MARGIN_CALL", "PRE_LIQUIDATION", "FORCE_LIQUIDATION"',
          examples: ['EXCESSIVE'],
        }),
      marginRatio: z.string().meta({ examples: ['0.00000000'] }),
      indexPrice: z.string().meta({ examples: ['10000.00000000'] }),
      liquidatePrice: z.string().meta({ examples: ['1000.00000000'] }),
      liquidateRate: z.string().meta({ examples: ['1.00000000'] }),
      tradeEnabled: z.boolean(),
    }),
  ),
  totalAssetOfBtc: z.string().meta({ examples: ['0.00000000'] }),
  totalLiabilityOfBtc: z.string().meta({ examples: ['0.00000000'] }),
  totalNetAssetOfBtc: z.string().meta({ examples: ['0.00000000'] }),
})

export type IsolatedMarginAccountInfoSchema = z.infer<typeof IsolatedMarginAccountInfoSchema>

export const BookTickerSchema = z.object({
  symbol: z.string().meta({ examples: ['BNBBTC'] }),
  bidPrice: z.string().meta({ examples: ['16.36240000'] }),
  bidQty: z.string().meta({ examples: ['256.78000000'] }),
  askPrice: z.string().meta({ examples: ['16.36450000'] }),
  askQty: z.string().meta({ examples: ['12.56000000'] }),
})

export type BookTickerSchema = z.infer<typeof BookTickerSchema>

export const BookTickerListSchema = z.array(BookTickerSchema)

export type BookTickerListSchema = z.infer<typeof BookTickerListSchema>

export const PriceTickerSchema = z.object({
  symbol: z.string().meta({ examples: ['BNBBTC'] }),
  price: z.string().meta({ examples: ['0.17160000'] }),
})

export type PriceTickerSchema = z.infer<typeof PriceTickerSchema>

export const PriceTickerListSchema = z.array(PriceTickerSchema)

export type PriceTickerListSchema = z.infer<typeof PriceTickerListSchema>

export const RepaymentInfoSchema = z.object({
  loanCoin: z.string().meta({ examples: ['BUSD'] }),
  remainingPrincipal: z.string().meta({ examples: ['100.5'] }),
  remainingInterest: z.string().meta({ examples: ['0'] }),
  collateralCoin: z.string().meta({ examples: ['BNB'] }),
  remainingCollateral: z.string().meta({ examples: ['5.253'] }),
  currentLTV: z.string().meta({ examples: ['0.25'] }),
  repayStatus: z.string().meta({ examples: ['Repaying'] }),
})

export type RepaymentInfoSchema = z.infer<typeof RepaymentInfoSchema>

export const RepaymentInfo2Schema = z.object({
  loanCoin: z.string().meta({ examples: ['BUSD'] }),
  collateralCoin: z.string().meta({ examples: ['BNB'] }),
  repayStatus: z.string().meta({ examples: ['Repaying'] }),
})

export type RepaymentInfo2Schema = z.infer<typeof RepaymentInfo2Schema>

export const TickerSchema = z.object({
  symbol: z.string().meta({ examples: ['BNBBTC'] }),
  priceChange: z.string().meta({ examples: ['0.17160000'] }),
  priceChangePercent: z.string().meta({ examples: ['1.060'] }),
  prevClosePrice: z.string().meta({ examples: ['16.35920000'] }),
  lastPrice: z.string().meta({ examples: ['27.84000000'] }),
  bidPrice: z.string().meta({ examples: ['16.34488284'] }),
  bidQty: z.string().meta({ examples: ['16.34488284'] }),
  askPrice: z.string().meta({ examples: ['16.35920000'] }),
  askQty: z.string().meta({ examples: ['25.06000000'] }),
  openPrice: z.string().meta({ examples: ['16.18760000'] }),
  highPrice: z.string().meta({ examples: ['16.55000000'] }),
  lowPrice: z.string().meta({ examples: ['16.16940000'] }),
  volume: z.string().meta({ examples: ['1678279.95000000'] }),
  quoteVolume: z.string().meta({ examples: ['27431289.14792300'] }),
  openTime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1592808788637] }),
  closeTime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1592895188637] }),
  firstId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [62683296] }),
  lastId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [62739253] }),
  count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [55958] }),
})

export type TickerSchema = z.infer<typeof TickerSchema>

export const TickerListSchema = z.array(TickerSchema)

export type TickerListSchema = z.infer<typeof TickerListSchema>

export const DayTickerSchema = z.object({
  symbol: z.string().meta({ examples: ['BTCUSDT'] }),
  priceChange: z
    .string()
    .meta({ description: 'Absolute price change', examples: ['-83.13000000'] }),
  priceChangePercent: z
    .string()
    .meta({ description: 'Relative price change in percent', examples: ['-0.317'] }),
  weightedAvgPrice: z
    .string()
    .meta({ description: 'quoteVolume / volume', examples: ['26234.58803036'] }),
  openPrice: z.string().meta({ examples: ['26304.80000000'] }),
  highPrice: z.string().meta({ examples: ['26397.46000000'] }),
  lowPrice: z.string().meta({ examples: ['26088.34000000'] }),
  lastPrice: z.string().meta({ examples: ['26221.67000000'] }),
  volume: z.string().meta({ description: 'Volume in base asset', examples: ['18495.35066000'] }),
  quoteVolume: z
    .string()
    .meta({ description: 'Volume in quote asset', examples: ['485217905.04210480'] }),
  openTime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1695686400000] }),
  closeTime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1695772799999] }),
  firstId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Trade ID of the first trade in the interval', examples: [3220151555] }),
  lastId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Trade ID of the last trade in the interval', examples: [3220849281] }),
  count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Number of trades in the interval', examples: [697727] }),
})

export type DayTickerSchema = z.infer<typeof DayTickerSchema>

export const DayTickerListSchema = z.array(DayTickerSchema)

export type DayTickerListSchema = z.infer<typeof DayTickerListSchema>

export const MyTradeSchema = z.object({
  symbol: z.string().meta({ examples: ['BNBBTC'] }),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Trade id', examples: [28457] }),
  orderId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [100234] }),
  orderListId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [-1] }),
  price: z.string().meta({ description: 'Price', examples: ['4.00000100'] }),
  qty: z.string().meta({ description: 'Amount of base asset', examples: ['12.00000000'] }),
  quoteQty: z.string().meta({ description: 'Amount of quote asset', examples: ['48.000012'] }),
  commission: z.string().meta({ examples: ['10.10000000'] }),
  commissionAsset: z.string().meta({ examples: ['BNB'] }),
  time: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Trade timestamp', examples: [1499865549590] }),
  isBuyer: z.boolean().meta({ examples: [false] }),
  isMaker: z.boolean().meta({ examples: [false] }),
  isBestMatch: z.boolean(),
})

export type MyTradeSchema = z.infer<typeof MyTradeSchema>

export const TransactionSchema = z.object({
  tranId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'transaction id', examples: [345196462] }),
})

export type TransactionSchema = z.infer<typeof TransactionSchema>

export const TradeSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'trade id', examples: [345196462] }),
  price: z.string().meta({ description: 'price', examples: ['9638.99000000'] }),
  qty: z.string().meta({ description: 'amount of base asset', examples: ['0.02077200'] }),
  quoteQty: z.string().meta({ description: 'amount of quote asset', examples: ['0.02077200'] }),
  time: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description: 'Trade executed timestamp, as same as `T` in the stream',
      examples: [1592887772684],
    }),
  isBuyerMaker: z.boolean(),
  isBestMatch: z.boolean(),
})

export type TradeSchema = z.infer<typeof TradeSchema>

export const AggTradeSchema = z.object({
  a: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Aggregate tradeId', examples: [26129] }),
  p: z.string().meta({ description: 'Price', examples: ['0.01633102'] }),
  q: z.string().meta({ description: 'Quantity', examples: ['4.70443515'] }),
  f: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'First tradeId', examples: [27781] }),
  l: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Last tradeId', examples: [27781] }),
  T: z.boolean().meta({ description: 'Timestamp', examples: [1498793709153] }),
  m: z.boolean().meta({ description: 'Was the buyer the maker?' }),
  M: z.boolean().meta({ description: 'Was the trade the best price match?' }),
})

export type AggTradeSchema = z.infer<typeof AggTradeSchema>

export const BnbBurnStatusSchema = z.object({
  spotBNBBurn: z.boolean(),
  interestBNBBurn: z.boolean().meta({ examples: [false] }),
})

export type BnbBurnStatusSchema = z.infer<typeof BnbBurnStatusSchema>

export const SnapshotSpotSchema = z.object({
  code: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [200] }),
  msg: z.string().meta({ examples: [''] }),
  snapshotVos: z.array(
    z.object({
      data: z.object({
        balances: z.array(
          z.object({
            asset: z.string().meta({ examples: ['BTC'] }),
            free: z.string().meta({ examples: ['0.2'] }),
            locked: z.string().meta({ examples: ['0.001'] }),
          }),
        ),
        totalAssetOfBtc: z.string().meta({ examples: ['0.09905021'] }),
      }),
      type: z.string().meta({ examples: ['spot'] }),
      updateTime: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ examples: [1576281599000] }),
    }),
  ),
})

export type SnapshotSpotSchema = z.infer<typeof SnapshotSpotSchema>

export const SnapshotMarginSchema = z.object({
  code: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [200] }),
  msg: z.string().meta({ examples: [''] }),
  snapshotVos: z.array(
    z.object({
      data: z.object({
        marginLevel: z.string().meta({ examples: ['2748.02909813'] }),
        totalAssetOfBtc: z.string().meta({ examples: ['0.00274803'] }),
        totalLiabilityOfBtc: z.string().meta({ examples: ['0.00000100'] }),
        totalNetAssetOfBtc: z.string().meta({ examples: ['0.00274750'] }),
        userAssets: z.array(
          z.object({
            asset: z.string().meta({ examples: ['XRP'] }),
            borrowed: z.string().meta({ examples: ['0.00000000'] }),
            free: z.string().meta({ examples: ['1.00000000'] }),
            interest: z.string().meta({ examples: ['0.00000000'] }),
            locked: z.string().meta({ examples: ['0.00000000'] }),
            netAsset: z.string().meta({ examples: ['1.00000000'] }),
          }),
        ),
      }),
      type: z.string().meta({ examples: ['margin'] }),
      updateTime: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ examples: [1576281599000] }),
    }),
  ),
})

export type SnapshotMarginSchema = z.infer<typeof SnapshotMarginSchema>

export const SnapshotFuturesSchema = z.object({
  code: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [200] }),
  msg: z.string().meta({ examples: [''] }),
  snapshotVos: z.array(
    z.object({
      data: z.object({
        assets: z.array(
          z.object({
            asset: z.string().meta({ examples: ['USDT'] }),
            marginBalance: z.string().meta({ examples: ['118.99782335'] }),
            walletBalance: z.string().meta({ examples: ['120.23811389'] }),
          }),
        ),
        position: z.array(
          z.object({
            entryPrice: z.string().meta({ examples: ['7130.41000000'] }),
            markPrice: z.string().meta({ examples: ['7257.66239673'] }),
            positionAmt: z.string().meta({ examples: ['0.01000000'] }),
            symbol: z.string().meta({ examples: ['BTCUSDT'] }),
            unRealizedProfit: z.string().meta({ examples: ['1.24029054'] }),
          }),
        ),
      }),
      type: z.string().meta({ examples: ['futures'] }),
      updateTime: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ examples: [1576281599000] }),
    }),
  ),
})

export type SnapshotFuturesSchema = z.infer<typeof SnapshotFuturesSchema>

export const SubAccountUSDTFuturesDetailsSchema = z.object({
  futureAccountResp: z.object({
    email: z.string().meta({ examples: ['abc@test.com'] }),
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
})

export type SubAccountUSDTFuturesDetailsSchema = z.infer<typeof SubAccountUSDTFuturesDetailsSchema>

export const SubAccountCOINFuturesDetailsSchema = z.object({
  email: z.string().meta({ examples: ['abc@test.com'] }),
  assets: z.array(
    z.object({
      asset: z.string().meta({ examples: ['BTC'] }),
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
  updateTime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1598959682001] }),
})

export type SubAccountCOINFuturesDetailsSchema = z.infer<typeof SubAccountCOINFuturesDetailsSchema>

export const SubAccountUSDTFuturesSummarySchema = z.object({
  futureAccountSummaryResp: z.object({
    totalInitialMargin: z.string().meta({ examples: ['9.83137400'] }),
    totalMaintenanceMargin: z.string().meta({ examples: ['0.41568700'] }),
    totalMarginBalance: z.string().meta({ examples: ['23.03235621'] }),
    totalOpenOrderInitialMargin: z.string().meta({ examples: ['9.00000000'] }),
    totalPositionInitialMargin: z.string().meta({ examples: ['0.83137400'] }),
    totalUnrealizedProfit: z.string().meta({ examples: ['0.03219710'] }),
    totalWalletBalance: z.string().meta({ examples: ['22.15879444'] }),
    asset: z.string().meta({ description: 'The sum of BUSD and USDT', examples: ['USD'] }),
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
        asset: z.string().meta({ description: 'The sum of BUSD and USDT', examples: ['USD'] }),
      }),
    ),
  }),
})

export type SubAccountUSDTFuturesSummarySchema = z.infer<typeof SubAccountUSDTFuturesSummarySchema>

export const SubAccountCOINFuturesSummarySchema = z.object({
  deliveryAccountSummaryResp: z.object({
    totalMarginBalanceOfBTC: z.string().meta({ examples: [25.03221121] }),
    totalUnrealizedProfitOfBTC: z.string().meta({ examples: [0.1223341] }),
    totalWalletBalanceOfBTC: z.string().meta({ examples: [22.15879444] }),
    asset: z.string().meta({ examples: ['BTC'] }),
    subAccountList: z.array(
      z.object({
        email: z.string().meta({ examples: ['123@test.com'] }),
        totalMarginBalance: z.string().meta({ examples: [22.12659734] }),
        totalUnrealizedProfit: z.string().meta({ examples: [0] }),
        totalWalletBalance: z.string().meta({ examples: [22.12659734] }),
        asset: z.string().meta({ examples: ['BTC'] }),
      }),
    ),
  }),
})

export type SubAccountCOINFuturesSummarySchema = z.infer<typeof SubAccountCOINFuturesSummarySchema>

export const SubAccountUSDTFuturesPositionRiskSchema = z.object({
  futurePositionRiskVos: z.array(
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
})

export type SubAccountUSDTFuturesPositionRiskSchema = z.infer<
  typeof SubAccountUSDTFuturesPositionRiskSchema
>

export const SubAccountCOINFuturesPositionRiskSchema = z.object({
  deliveryPositionRiskVos: z.array(
    z.object({
      entryPrice: z.string().meta({ examples: ['9975.12000'] }),
      markPrice: z.string().meta({ examples: ['9973.50770517'] }),
      leverage: z.string().meta({ examples: ['20'] }),
      isolated: z.string().meta({ examples: [false] }),
      isolatedWallet: z.string().meta({ examples: ['9973.50770517'] }),
      isolatedMargin: z.string().meta({ examples: ['0.00000000'] }),
      isAutoAddMargin: z.string().meta({ examples: ['false'] }),
      positionSide: z.string().meta({ examples: ['BOTH'] }),
      positionAmount: z.string().meta({ examples: ['1.230'] }),
      symbol: z.string().meta({ examples: ['BTCUSD_201225'] }),
      unrealizedProfit: z.string().meta({ examples: ['-0.01612295'] }),
    }),
  ),
})

export type SubAccountCOINFuturesPositionRiskSchema = z.infer<
  typeof SubAccountCOINFuturesPositionRiskSchema
>

export const ErrorSchema = z.object({
  code: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Error code' }),
  msg: z.string().meta({ description: 'Error message', examples: ['error message'] }),
})

export type ErrorSchema = z.infer<typeof ErrorSchema>
