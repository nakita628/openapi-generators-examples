import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Estimate: t.procedure
    .input(
      z.object({
        amount: z
          .string()
          .meta({ examples: ['3999.5000'] })
          .exactOptional(),
        currency_from: z
          .string()
          .meta({ examples: ['usd'] })
          .exactOptional(),
        currency_to: z
          .string()
          .meta({ examples: ['btc'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        amount_from: z
          .number()
          .meta({ examples: [3999.5] })
          .exactOptional(),
        currency_from: z
          .string()
          .meta({ examples: ['usd'] })
          .exactOptional(),
        currency_to: z
          .string()
          .meta({ examples: ['btc'] })
          .exactOptional(),
        estimated_amount: z
          .number()
          .meta({ examples: [0.17061637] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1MinAmount: t.procedure
    .input(
      z.object({
        currency_from: z
          .string()
          .meta({ examples: ['eth'] })
          .exactOptional(),
        currency_to: z
          .string()
          .meta({ examples: ['trx'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        currency_from: z
          .string()
          .meta({ examples: ['eth'] })
          .exactOptional(),
        currency_to: z
          .string()
          .meta({ examples: ['trx'] })
          .exactOptional(),
        fiat_equivalent: z
          .number()
          .meta({ examples: [35.40626584] })
          .exactOptional(),
        min_amount: z
          .number()
          .meta({ examples: [0.0078999] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Payment: t.procedure
    .input(
      z.object({
        limit: z
          .string()
          .meta({ examples: ['10'] })
          .exactOptional(),
        page: z
          .string()
          .meta({ examples: ['0'] })
          .exactOptional(),
        sortBy: z
          .string()
          .meta({ examples: ['created_at'] })
          .exactOptional(),
        orderBy: z
          .string()
          .meta({ examples: ['asc'] })
          .exactOptional(),
        dateFrom: z
          .string()
          .meta({ examples: ['2020-01-01'] })
          .exactOptional(),
        dateTo: z
          .string()
          .meta({ examples: ['2021-01-01'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z
          .array(
            z.object({
              actually_paid: z
                .number()
                .meta({ examples: [180] })
                .exactOptional(),
              order_description: z
                .string()
                .meta({ examples: ['Apple Macbook Pro 2019 x 1'] })
                .exactOptional(),
              order_id: z
                .string()
                .meta({ examples: ['RGDBP-21314'] })
                .exactOptional(),
              outcome_amount: z
                .number()
                .meta({ examples: [178.9005] })
                .exactOptional(),
              outcome_currency: z
                .string()
                .meta({ examples: ['trx'] })
                .exactOptional(),
              pay_address: z
                .string()
                .meta({ examples: ['TNDFkiSmBQorNFacb3735q8MnT29sn8BLn'] })
                .exactOptional(),
              pay_amount: z
                .number()
                .meta({ examples: [165.652609] })
                .exactOptional(),
              pay_currency: z
                .string()
                .meta({ examples: ['trx'] })
                .exactOptional(),
              payment_id: z
                .number()
                .meta({ examples: [5524759814] })
                .exactOptional(),
              payment_status: z
                .string()
                .meta({ examples: ['finished'] })
                .exactOptional(),
              price_amount: z
                .number()
                .meta({ examples: [5] })
                .exactOptional(),
              price_currency: z
                .string()
                .meta({ examples: ['usd'] })
                .exactOptional(),
              purchase_id: z
                .string()
                .meta({ examples: ['4944856743'] })
                .exactOptional(),
            }),
          )
          .meta({
            examples: [
              [
                {
                  actually_paid: 180,
                  order_description: 'Apple Macbook Pro 2019 x 1',
                  order_id: 'RGDBP-21314',
                  outcome_amount: 178.9005,
                  outcome_currency: 'trx',
                  pay_address: 'TNDFkiSmBQorNFacb3735q8MnT29sn8BLn',
                  pay_amount: 165.652609,
                  pay_currency: 'trx',
                  payment_id: 5524759814,
                  payment_status: 'finished',
                  price_amount: 5,
                  price_currency: 'usd',
                  purchase_id: '4944856743',
                },
                {
                  actually_paid: 0,
                  order_description: 'Apple Macbook Pro 2019 x 1',
                  order_id: 'RGDBP-21314',
                  outcome_amount: 164.6248468,
                  outcome_currency: 'trx',
                  pay_address: 'TVKHbLc47BnMbdE7QN4X5Q1FtyZLGGiTo8',
                  pay_amount: 165.652609,
                  pay_currency: 'trx',
                  payment_id: 5867063509,
                  payment_status: 'expired',
                  price_amount: 5,
                  price_currency: 'usd',
                  purchase_id: '5057851130',
                },
                {
                  actually_paid: 0,
                  order_description: 'Apple Macbook Pro 2019 x 1',
                  order_id: 'RGDBP-21314',
                  outcome_amount: 0.1687052,
                  outcome_currency: 'btc',
                  pay_address: '3EZ2uTdVDAMFXTfc6uLDDKR6o8qKBZXVkj',
                  pay_amount: 0.17070286,
                  pay_currency: 'btc',
                  payment_id: 5745459419,
                  payment_status: 'waiting',
                  price_amount: 3999.5,
                  price_currency: 'usd',
                  purchase_id: '5837122679',
                },
                {
                  actually_paid: 0,
                  order_description: 'Apple Macbook Pro 2019 x 1',
                  order_id: 'RGDBP-21314',
                  outcome_amount: 0.8019402,
                  outcome_currency: 'btc',
                  pay_address: '394UZCUdx3NN8VDsCZW8c6AzP7cXEXA8Xq',
                  pay_amount: 0.8102725,
                  pay_currency: 'btc',
                  payment_id: 4650948408,
                  payment_status: 'waiting',
                  price_amount: 3999.5,
                  price_currency: 'usd',
                  purchase_id: '5094859409',
                },
                {
                  actually_paid: 0,
                  order_description: 'Apple Macbook Pro 2019 x 1',
                  order_id: 'RGDBP-21314',
                  outcome_amount: 988.9016296,
                  outcome_currency: 'bcd',
                  pay_address: '3EWJaZBaRWbPjSBTpgFcvxpnXLJzFDCHqW',
                  pay_amount: 993.87178656,
                  pay_currency: 'bcd',
                  payment_id: 5605634688,
                  payment_status: 'expired',
                  price_amount: 500,
                  price_currency: 'usd',
                  purchase_id: '5817305007',
                },
                {
                  actually_paid: 0,
                  order_description: 'Apple Macbook Pro 2019 x 1',
                  order_id: 'RGDBP-21314',
                  outcome_amount: 1.8451261,
                  outcome_currency: 'bch',
                  pay_address: 'qzkshdh94vhdcyuejjf8ltcy2cl246hw0c68t36z69',
                  pay_amount: 1.85459941,
                  pay_currency: 'bch',
                  payment_id: 5241856814,
                  payment_status: 'expired',
                  price_amount: 500,
                  price_currency: 'usd',
                  purchase_id: '5941190675',
                },
                {
                  actually_paid: 0,
                  order_description: 'Apple Macbook Pro 2019 x 1',
                  order_id: 'RGDBP-21314',
                  outcome_amount: 56.151958,
                  outcome_currency: 'btg',
                  pay_address: 'AYyecr8WKVpj2PNonjyUpn9sCHFyFMLdN1',
                  pay_amount: 56.4344495,
                  pay_currency: 'btg',
                  payment_id: 5751462089,
                  payment_status: 'expired',
                  price_amount: 500,
                  price_currency: 'usd',
                  purchase_id: '6229667127',
                },
                {
                  actually_paid: 0,
                  order_description: 'Apple Macbook Pro 2019 x 1',
                  order_id: 'RGDBP-21314',
                  outcome_amount: 489.9433465,
                  outcome_currency: 'dai',
                  pay_address: '0x6C3E920D0fdAF45c75b6c00f25Aa6a58429d4efB',
                  pay_amount: 496.84604252,
                  pay_currency: 'dai',
                  payment_id: 6100223670,
                  payment_status: 'expired',
                  price_amount: 500,
                  price_currency: 'usd',
                  purchase_id: '5376931412',
                },
                {
                  actually_paid: 0,
                  order_description: 'Apple Macbook Pro 2019 x 1',
                  order_id: 'RGDBP-21314',
                  outcome_amount: 0.025819,
                  outcome_currency: 'btc',
                  pay_address: '3C85TUuBKEkoZZsTawiJhYZtVVLgE4GWqj',
                  pay_amount: 0.02596608,
                  pay_currency: 'btc',
                  payment_id: 4460859238,
                  payment_status: 'expired',
                  price_amount: 500,
                  price_currency: 'usd',
                  purchase_id: '5652098489',
                },
                {
                  actually_paid: 0,
                  order_description: 'Apple Macbook Pro 2019 x 1',
                  order_id: 'RGDBP-21314',
                  outcome_amount: 153789.0997188,
                  outcome_currency: 'doge',
                  pay_address: 'DLmK6vLURgHoWVZrQztthSqV71CBePG5k5',
                  pay_amount: 154569.92936569,
                  pay_currency: 'doge',
                  payment_id: 4948632928,
                  payment_status: 'expired',
                  price_amount: 500,
                  price_currency: 'usd',
                  purchase_id: '4811984625',
                },
              ],
            ],
          })
          .exactOptional(),
        limit: z
          .number()
          .meta({ examples: [10] })
          .exactOptional(),
        page: z
          .number()
          .meta({ examples: [0] })
          .exactOptional(),
        pagesCount: z
          .number()
          .meta({ examples: [6] })
          .exactOptional(),
        total: z
          .number()
          .meta({ examples: [59] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PaymentIdUpdateMerchantEstimate: t.procedure
    .input(z.object({ id: z.string() }))
    .output(
      z.object({
        expiration_estimate_date: z
          .string()
          .meta({ examples: ['2022-08-12T13:14:28.536Z'] })
          .exactOptional(),
        id: z
          .string()
          .meta({ examples: ['4455667788'] })
          .exactOptional(),
        pay_amount: z
          .number()
          .meta({ examples: [0.04671013] })
          .exactOptional(),
        token_id: z
          .string()
          .meta({ examples: ['5566778899'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PaymentPaymentId: t.procedure
    .input(z.object({ payment_id: z.string() }))
    .output(
      z.object({
        actually_paid: z
          .number()
          .meta({ examples: [180] })
          .exactOptional(),
        created_at: z
          .string()
          .meta({ examples: ['2020-12-16T14:30:43.306Z'] })
          .exactOptional(),
        order_description: z
          .string()
          .meta({ examples: ['Apple Macbook Pro 2019 x 1'] })
          .exactOptional(),
        order_id: z
          .string()
          .meta({ examples: ['RGDBP-21314'] })
          .exactOptional(),
        outcome_amount: z
          .number()
          .meta({ examples: [178.9005] })
          .exactOptional(),
        outcome_currency: z
          .string()
          .meta({ examples: ['trx'] })
          .exactOptional(),
        pay_address: z
          .string()
          .meta({ examples: ['TNDFkiSmBQorNFacb3735q8MnT29sn8BLn'] })
          .exactOptional(),
        pay_amount: z
          .number()
          .meta({ examples: [165.652609] })
          .exactOptional(),
        pay_currency: z
          .string()
          .meta({ examples: ['trx'] })
          .exactOptional(),
        payment_id: z
          .number()
          .meta({ examples: [5524759814] })
          .exactOptional(),
        payment_status: z
          .string()
          .meta({ examples: ['finished'] })
          .exactOptional(),
        price_amount: z
          .number()
          .meta({ examples: [5] })
          .exactOptional(),
        price_currency: z
          .string()
          .meta({ examples: ['usd'] })
          .exactOptional(),
        purchase_id: z
          .string()
          .meta({ examples: ['4944856743'] })
          .exactOptional(),
        updated_at: z
          .string()
          .meta({ examples: ['2020-12-16T14:40:46.523Z'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PayoutWithdrawalsIdVerify: t.procedure
    .input(
      z.object({
        'withdrawals-id': z.string().meta({ examples: ['5000000191'] }),
        verification_code: z
          .string()
          .meta({ examples: ['123456'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SubPartner: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .meta({ examples: ['111'] })
          .exactOptional(),
        offset: z
          .string()
          .meta({ examples: ['0'] })
          .exactOptional(),
        limit: z
          .string()
          .meta({ examples: ['10'] })
          .exactOptional(),
        order: z
          .string()
          .meta({ examples: ['DESC'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SubPartnerBalanceId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(
      z.object({
        result: z
          .object({
            balances: z
              .object({
                usddtrc20: z
                  .object({
                    amount: z
                      .number()
                      .meta({ examples: [0.7] })
                      .exactOptional(),
                    pendingAmount: z
                      .number()
                      .meta({ examples: [0] })
                      .exactOptional(),
                  })
                  .exactOptional(),
                usdtbsc: z
                  .object({
                    amount: z
                      .number()
                      .meta({ examples: [1.0001341847350678] })
                      .exactOptional(),
                    pendingAmount: z
                      .number()
                      .meta({ examples: [0] })
                      .exactOptional(),
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            subPartnerId: z
              .string()
              .meta({ examples: ['111394288'] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SubPartnerTransferId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(
      z.object({
        result: z
          .object({
            amount: z
              .string()
              .meta({ examples: ['1'] })
              .exactOptional(),
            created_at: z
              .string()
              .meta({ examples: ['2022-10-09T22:09:02.181Z'] })
              .exactOptional(),
            currency: z
              .string()
              .meta({ examples: ['usdtbsc'] })
              .exactOptional(),
            from_sub_id: z
              .string()
              .meta({ examples: ['111394288'] })
              .exactOptional(),
            id: z
              .string()
              .meta({ examples: ['327209161'] })
              .exactOptional(),
            status: z
              .string()
              .meta({ examples: ['FINISHED'] })
              .exactOptional(),
            to_sub_id: z
              .string()
              .meta({ examples: ['1515573197'] })
              .exactOptional(),
            updated_at: z
              .string()
              .meta({ examples: ['2022-10-09T22:10:01.853Z'] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SubPartnerTransfers: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .meta({ examples: ['111'] })
          .exactOptional(),
        status: z
          .string()
          .meta({ examples: ['CREATED'] })
          .exactOptional(),
        limit: z
          .string()
          .meta({ examples: ['10'] })
          .exactOptional(),
        offset: z
          .string()
          .meta({ examples: ['0'] })
          .exactOptional(),
        order: z
          .string()
          .meta({ examples: ['ASC'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z
          .number()
          .meta({ examples: [7] })
          .exactOptional(),
        result: z
          .array(
            z.object({
              amount: z
                .string()
                .meta({ examples: ['1'] })
                .exactOptional(),
              created_at: z
                .string()
                .meta({ examples: ['2022-10-09T18:53:21.975Z'] })
                .exactOptional(),
              currency: z
                .string()
                .meta({ examples: ['usdtbsc'] })
                .exactOptional(),
              from_sub_id: z
                .string()
                .meta({ examples: ['5209391548'] })
                .exactOptional(),
              id: z
                .string()
                .meta({ examples: ['111394288'] })
                .exactOptional(),
              status: z
                .string()
                .meta({ examples: ['FINISHED'] })
                .exactOptional(),
              to_sub_id: z
                .string()
                .meta({ examples: ['111394288'] })
                .exactOptional(),
              updated_at: z
                .string()
                .meta({ examples: ['2022-10-09T18:55:00.696Z'] })
                .exactOptional(),
            }),
          )
          .meta({
            examples: [
              [
                {
                  amount: '1',
                  created_at: '2022-10-09T18:53:21.975Z',
                  currency: 'usdtbsc',
                  from_sub_id: '5209391548',
                  id: '111394288',
                  status: 'FINISHED',
                  to_sub_id: '111394288',
                  updated_at: '2022-10-09T18:55:00.696Z',
                },
                {
                  amount: '1',
                  created_at: '2022-10-09T19:08:32.440Z',
                  currency: 'usdtbsc',
                  from_sub_id: '111394288',
                  id: '148427051',
                  status: 'FINISHED',
                  to_sub_id: '5209391548',
                  updated_at: '2022-10-09T19:10:01.209Z',
                },
                {
                  amount: '2',
                  created_at: '2022-10-09T21:19:51.936Z',
                  currency: 'usdtbsc',
                  from_sub_id: '5209391548',
                  id: '1631380403',
                  status: 'FINISHED',
                  to_sub_id: '111394288',
                  updated_at: '2022-10-09T21:21:00.671Z',
                },
                {
                  amount: '2',
                  created_at: '2022-10-09T21:22:17.125Z',
                  currency: 'usdtbsc',
                  from_sub_id: '5209391548',
                  id: '1167886259',
                  status: 'FINISHED',
                  to_sub_id: '111394288',
                  updated_at: '2022-10-09T21:24:00.662Z',
                },
                {
                  amount: '1',
                  created_at: '2022-10-09T21:25:29.231Z',
                  currency: 'usdtbsc',
                  from_sub_id: '111394288',
                  id: '48471014',
                  status: 'FINISHED',
                  to_sub_id: '5209391548',
                  updated_at: '2022-10-09T21:27:00.676Z',
                },
                {
                  amount: '1',
                  created_at: '2022-10-09T21:54:57.713Z',
                  currency: 'usdtbsc',
                  from_sub_id: '111394288',
                  id: '1304149238',
                  status: 'FINISHED',
                  to_sub_id: '5209391548',
                  updated_at: '2022-10-09T21:56:01.056Z',
                },
                {
                  amount: '1',
                  created_at: '2022-10-09T22:09:02.181Z',
                  currency: 'usdtbsc',
                  from_sub_id: '111394288',
                  id: '327209161',
                  status: 'FINISHED',
                  to_sub_id: '1515573197',
                  updated_at: '2022-10-09T22:10:01.853Z',
                },
              ],
            ],
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Subscriptions: t.procedure
    .input(
      z.object({
        status: z
          .string()
          .meta({ examples: ['PARTIALLY_PAID'] })
          .exactOptional(),
        subscription_plan_id: z
          .string()
          .meta({ examples: ['111394288'] })
          .exactOptional(),
        is_active: z
          .string()
          .meta({ examples: ['false'] })
          .exactOptional(),
        limit: z
          .string()
          .meta({ examples: ['10'] })
          .exactOptional(),
        offset: z
          .string()
          .meta({ examples: ['0'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z
          .number()
          .meta({ examples: [2] })
          .exactOptional(),
        result: z
          .array(
            z.object({
              created_at: z
                .string()
                .meta({ examples: ['2022-10-09T22:15:50.808Z'] })
                .exactOptional(),
              expire_date: z
                .string()
                .meta({ examples: ['2022-10-11T00:02:00.025Z'] })
                .exactOptional(),
              id: z
                .string()
                .meta({ examples: ['1515573197'] })
                .exactOptional(),
              is_active: z
                .boolean()
                .meta({ examples: [true] })
                .exactOptional(),
              status: z
                .string()
                .meta({ examples: ['PAID'] })
                .exactOptional(),
              subscriber: z
                .object({
                  email: z
                    .string()
                    .meta({ examples: ['mikhail.s@changenow.io'] })
                    .exactOptional(),
                  sub_partner_id: z
                    .string()
                    .meta({ examples: ['111394288'] })
                    .exactOptional(),
                })
                .exactOptional(),
              subscription_plan_id: z
                .string()
                .meta({ examples: ['111394288'] })
                .exactOptional(),
              updated_at: z
                .string()
                .meta({ examples: ['2022-10-09T22:15:50.808Z'] })
                .exactOptional(),
            }),
          )
          .meta({
            examples: [
              [
                {
                  created_at: '2022-10-09T22:15:50.808Z',
                  expire_date: '2022-10-11T00:02:00.025Z',
                  id: '1515573197',
                  is_active: true,
                  status: 'PAID',
                  subscriber: { sub_partner_id: '111394288' },
                  subscription_plan_id: '111394288',
                  updated_at: '2022-10-09T22:15:50.808Z',
                },
                {
                  created_at: '2022-10-06T16:40:28.880Z',
                  expire_date: '2022-10-07T16:46:00.910Z',
                  id: '111394288',
                  is_active: false,
                  status: 'WAITING_PAY',
                  subscriber: { email: 'mikhail.s@changenow.io' },
                  subscription_plan_id: '111394288',
                  updated_at: '2022-10-06T16:40:28.880Z',
                },
              ],
            ],
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SubscriptionsPlans: t.procedure
    .input(
      z.object({
        limit: z
          .string()
          .meta({ examples: ['10'] })
          .exactOptional(),
        offset: z
          .string()
          .meta({ examples: ['3'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z
          .number()
          .meta({ examples: [2] })
          .exactOptional(),
        result: z
          .array(
            z.object({
              amount: z
                .number()
                .meta({ examples: [0.1] })
                .exactOptional(),
              cancel_url: z
                .any()
                .nullable()
                .meta({ examples: [null] })
                .exactOptional(),
              created_at: z
                .string()
                .meta({ examples: ['2022-10-04T16:10:06.214Z'] })
                .exactOptional(),
              currency: z
                .string()
                .meta({ examples: ['USD'] })
                .exactOptional(),
              id: z
                .string()
                .meta({ examples: ['76215585'] })
                .exactOptional(),
              interval_day: z
                .string()
                .meta({ examples: ['3'] })
                .exactOptional(),
              ipn_callback_url: z
                .any()
                .nullable()
                .meta({ examples: [null] })
                .exactOptional(),
              partially_paid_url: z
                .any()
                .nullable()
                .meta({ examples: [null] })
                .exactOptional(),
              success_url: z
                .any()
                .nullable()
                .meta({ examples: [null] })
                .exactOptional(),
              title: z
                .string()
                .meta({ examples: ['second sub plan'] })
                .exactOptional(),
              updated_at: z
                .string()
                .meta({ examples: ['2022-10-04T16:10:06.214Z'] })
                .exactOptional(),
            }),
          )
          .meta({
            examples: [
              [
                {
                  amount: 0.1,
                  cancel_url: null,
                  created_at: '2022-10-04T16:10:06.214Z',
                  currency: 'USD',
                  id: '76215585',
                  interval_day: '3',
                  ipn_callback_url: null,
                  partially_paid_url: null,
                  success_url: null,
                  title: 'second sub plan',
                  updated_at: '2022-10-04T16:10:06.214Z',
                },
                {
                  amount: 0.5,
                  cancel_url: null,
                  created_at: '2022-10-04T16:28:55.423Z',
                  currency: 'USD',
                  id: '1062307590',
                  interval_day: '1',
                  ipn_callback_url: null,
                  partially_paid_url: null,
                  success_url: null,
                  title: 'second sub plan',
                  updated_at: '2022-10-04T16:28:55.423Z',
                },
              ],
            ],
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SubscriptionsPlansPlanId: t.procedure
    .input(z.object({ 'plan-id': z.string() }))
    .output(
      z.object({
        result: z
          .object({
            amount: z
              .number()
              .meta({ examples: [2] })
              .exactOptional(),
            cancel_url: z
              .any()
              .nullable()
              .meta({ examples: [null] })
              .exactOptional(),
            created_at: z
              .string()
              .meta({ examples: ['2022-10-04T16:10:06.214Z'] })
              .exactOptional(),
            currency: z
              .string()
              .meta({ examples: ['USD'] })
              .exactOptional(),
            id: z
              .string()
              .meta({ examples: ['76215585'] })
              .exactOptional(),
            interval_day: z
              .string()
              .meta({ examples: ['1'] })
              .exactOptional(),
            ipn_callback_url: z
              .any()
              .nullable()
              .meta({ examples: [null] })
              .exactOptional(),
            partially_paid_url: z
              .any()
              .nullable()
              .meta({ examples: [null] })
              .exactOptional(),
            success_url: z
              .any()
              .nullable()
              .meta({ examples: [null] })
              .exactOptional(),
            title: z
              .string()
              .meta({ examples: ['test plan'] })
              .exactOptional(),
            updated_at: z
              .string()
              .meta({ examples: ['2022-10-04T16:10:06.214Z'] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1SubscriptionsPlansPlanId: t.procedure
    .input(
      z.object({
        'plan-id': z.string(),
        amount: z
          .number()
          .meta({ examples: [2] })
          .exactOptional(),
        currency: z
          .string()
          .meta({ examples: ['usd'] })
          .exactOptional(),
        interval_day: z
          .number()
          .meta({ examples: [1] })
          .exactOptional(),
        title: z
          .string()
          .meta({ examples: ['test plan'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SubscriptionsSubId: t.procedure
    .input(z.object({ sub_id: z.string() }))
    .output(
      z.object({
        result: z
          .object({
            created_at: z
              .string()
              .meta({ examples: ['2022-10-09T22:15:50.808Z'] })
              .exactOptional(),
            expire_date: z
              .string()
              .meta({ examples: ['2022-10-12T00:02:00.025Z'] })
              .exactOptional(),
            id: z
              .string()
              .meta({ examples: ['1515573197'] })
              .exactOptional(),
            is_active: z
              .boolean()
              .meta({ examples: [true] })
              .exactOptional(),
            status: z
              .string()
              .meta({ examples: ['PAID'] })
              .exactOptional(),
            subscriber: z
              .object({
                sub_partner_id: z
                  .string()
                  .meta({ examples: ['111394288'] })
                  .exactOptional(),
              })
              .exactOptional(),
            subscription_plan_id: z
              .string()
              .meta({ examples: ['111394288'] })
              .exactOptional(),
            updated_at: z
              .string()
              .meta({ examples: ['2022-10-09T22:15:50.808Z'] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1SubscriptionsSubId: t.procedure
    .input(z.object({ sub_id: z.string() }))
    .output(
      z.object({
        result: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
