import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Estimate: t.procedure
    .input(
      v.partial(
        v.object({
          amount: v.pipe(v.string(), v.metadata({ examples: ['3999.5000'] })),
          currency_from: v.pipe(v.string(), v.metadata({ examples: ['usd'] })),
          currency_to: v.pipe(v.string(), v.metadata({ examples: ['btc'] })),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          amount_from: v.pipe(v.number(), v.metadata({ examples: [3999.5] })),
          currency_from: v.pipe(v.string(), v.metadata({ examples: ['usd'] })),
          currency_to: v.pipe(v.string(), v.metadata({ examples: ['btc'] })),
          estimated_amount: v.pipe(v.number(), v.metadata({ examples: [0.17061637] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1MinAmount: t.procedure
    .input(
      v.partial(
        v.object({
          currency_from: v.pipe(v.string(), v.metadata({ examples: ['eth'] })),
          currency_to: v.pipe(v.string(), v.metadata({ examples: ['trx'] })),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          currency_from: v.pipe(v.string(), v.metadata({ examples: ['eth'] })),
          currency_to: v.pipe(v.string(), v.metadata({ examples: ['trx'] })),
          fiat_equivalent: v.pipe(v.number(), v.metadata({ examples: [35.40626584] })),
          min_amount: v.pipe(v.number(), v.metadata({ examples: [0.0078999] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Payment: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.string(), v.metadata({ examples: ['10'] })),
          page: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
          sortBy: v.pipe(v.string(), v.metadata({ examples: ['created_at'] })),
          orderBy: v.pipe(v.string(), v.metadata({ examples: ['asc'] })),
          dateFrom: v.pipe(v.string(), v.metadata({ examples: ['2020-01-01'] })),
          dateTo: v.pipe(v.string(), v.metadata({ examples: ['2021-01-01'] })),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          data: v.pipe(
            v.array(
              v.partial(
                v.object({
                  actually_paid: v.pipe(v.number(), v.metadata({ examples: [180] })),
                  order_description: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['Apple Macbook Pro 2019 x 1'] }),
                  ),
                  order_id: v.pipe(v.string(), v.metadata({ examples: ['RGDBP-21314'] })),
                  outcome_amount: v.pipe(v.number(), v.metadata({ examples: [178.9005] })),
                  outcome_currency: v.pipe(v.string(), v.metadata({ examples: ['trx'] })),
                  pay_address: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['TNDFkiSmBQorNFacb3735q8MnT29sn8BLn'] }),
                  ),
                  pay_amount: v.pipe(v.number(), v.metadata({ examples: [165.652609] })),
                  pay_currency: v.pipe(v.string(), v.metadata({ examples: ['trx'] })),
                  payment_id: v.pipe(v.number(), v.metadata({ examples: [5524759814] })),
                  payment_status: v.pipe(v.string(), v.metadata({ examples: ['finished'] })),
                  price_amount: v.pipe(v.number(), v.metadata({ examples: [5] })),
                  price_currency: v.pipe(v.string(), v.metadata({ examples: ['usd'] })),
                  purchase_id: v.pipe(v.string(), v.metadata({ examples: ['4944856743'] })),
                }),
              ),
            ),
            v.metadata({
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
            }),
          ),
          limit: v.pipe(v.number(), v.metadata({ examples: [10] })),
          page: v.pipe(v.number(), v.metadata({ examples: [0] })),
          pagesCount: v.pipe(v.number(), v.metadata({ examples: [6] })),
          total: v.pipe(v.number(), v.metadata({ examples: [59] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PaymentIdUpdateMerchantEstimate: t.procedure
    .input(v.object({ id: v.string() }))
    .output(
      v.partial(
        v.object({
          expiration_estimate_date: v.pipe(
            v.string(),
            v.metadata({ examples: ['2022-08-12T13:14:28.536Z'] }),
          ),
          id: v.pipe(v.string(), v.metadata({ examples: ['4455667788'] })),
          pay_amount: v.pipe(v.number(), v.metadata({ examples: [0.04671013] })),
          token_id: v.pipe(v.string(), v.metadata({ examples: ['5566778899'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PaymentPaymentId: t.procedure
    .input(v.object({ payment_id: v.string() }))
    .output(
      v.partial(
        v.object({
          actually_paid: v.pipe(v.number(), v.metadata({ examples: [180] })),
          created_at: v.pipe(v.string(), v.metadata({ examples: ['2020-12-16T14:30:43.306Z'] })),
          order_description: v.pipe(
            v.string(),
            v.metadata({ examples: ['Apple Macbook Pro 2019 x 1'] }),
          ),
          order_id: v.pipe(v.string(), v.metadata({ examples: ['RGDBP-21314'] })),
          outcome_amount: v.pipe(v.number(), v.metadata({ examples: [178.9005] })),
          outcome_currency: v.pipe(v.string(), v.metadata({ examples: ['trx'] })),
          pay_address: v.pipe(
            v.string(),
            v.metadata({ examples: ['TNDFkiSmBQorNFacb3735q8MnT29sn8BLn'] }),
          ),
          pay_amount: v.pipe(v.number(), v.metadata({ examples: [165.652609] })),
          pay_currency: v.pipe(v.string(), v.metadata({ examples: ['trx'] })),
          payment_id: v.pipe(v.number(), v.metadata({ examples: [5524759814] })),
          payment_status: v.pipe(v.string(), v.metadata({ examples: ['finished'] })),
          price_amount: v.pipe(v.number(), v.metadata({ examples: [5] })),
          price_currency: v.pipe(v.string(), v.metadata({ examples: ['usd'] })),
          purchase_id: v.pipe(v.string(), v.metadata({ examples: ['4944856743'] })),
          updated_at: v.pipe(v.string(), v.metadata({ examples: ['2020-12-16T14:40:46.523Z'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PayoutWithdrawalsIdVerify: t.procedure
    .input(
      v.object({
        'withdrawals-id': v.pipe(v.string(), v.metadata({ examples: ['5000000191'] })),
        verification_code: v.optional(v.pipe(v.string(), v.metadata({ examples: ['123456'] }))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SubPartner: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.pipe(v.string(), v.metadata({ examples: ['111'] })),
          offset: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
          limit: v.pipe(v.string(), v.metadata({ examples: ['10'] })),
          order: v.pipe(v.string(), v.metadata({ examples: ['DESC'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SubPartnerBalanceId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(
      v.partial(
        v.object({
          result: v.partial(
            v.object({
              balances: v.partial(
                v.object({
                  usddtrc20: v.partial(
                    v.object({
                      amount: v.pipe(v.number(), v.metadata({ examples: [0.7] })),
                      pendingAmount: v.pipe(v.number(), v.metadata({ examples: [0] })),
                    }),
                  ),
                  usdtbsc: v.partial(
                    v.object({
                      amount: v.pipe(v.number(), v.metadata({ examples: [1.0001341847350678] })),
                      pendingAmount: v.pipe(v.number(), v.metadata({ examples: [0] })),
                    }),
                  ),
                }),
              ),
              subPartnerId: v.pipe(v.string(), v.metadata({ examples: ['111394288'] })),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SubPartnerTransferId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(
      v.partial(
        v.object({
          result: v.partial(
            v.object({
              amount: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
              created_at: v.pipe(
                v.string(),
                v.metadata({ examples: ['2022-10-09T22:09:02.181Z'] }),
              ),
              currency: v.pipe(v.string(), v.metadata({ examples: ['usdtbsc'] })),
              from_sub_id: v.pipe(v.string(), v.metadata({ examples: ['111394288'] })),
              id: v.pipe(v.string(), v.metadata({ examples: ['327209161'] })),
              status: v.pipe(v.string(), v.metadata({ examples: ['FINISHED'] })),
              to_sub_id: v.pipe(v.string(), v.metadata({ examples: ['1515573197'] })),
              updated_at: v.pipe(
                v.string(),
                v.metadata({ examples: ['2022-10-09T22:10:01.853Z'] }),
              ),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SubPartnerTransfers: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.pipe(v.string(), v.metadata({ examples: ['111'] })),
          status: v.pipe(v.string(), v.metadata({ examples: ['CREATED'] })),
          limit: v.pipe(v.string(), v.metadata({ examples: ['10'] })),
          offset: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
          order: v.pipe(v.string(), v.metadata({ examples: ['ASC'] })),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          count: v.pipe(v.number(), v.metadata({ examples: [7] })),
          result: v.pipe(
            v.array(
              v.partial(
                v.object({
                  amount: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
                  created_at: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['2022-10-09T18:53:21.975Z'] }),
                  ),
                  currency: v.pipe(v.string(), v.metadata({ examples: ['usdtbsc'] })),
                  from_sub_id: v.pipe(v.string(), v.metadata({ examples: ['5209391548'] })),
                  id: v.pipe(v.string(), v.metadata({ examples: ['111394288'] })),
                  status: v.pipe(v.string(), v.metadata({ examples: ['FINISHED'] })),
                  to_sub_id: v.pipe(v.string(), v.metadata({ examples: ['111394288'] })),
                  updated_at: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['2022-10-09T18:55:00.696Z'] }),
                  ),
                }),
              ),
            ),
            v.metadata({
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
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Subscriptions: t.procedure
    .input(
      v.partial(
        v.object({
          status: v.pipe(v.string(), v.metadata({ examples: ['PARTIALLY_PAID'] })),
          subscription_plan_id: v.pipe(v.string(), v.metadata({ examples: ['111394288'] })),
          is_active: v.pipe(v.string(), v.metadata({ examples: ['false'] })),
          limit: v.pipe(v.string(), v.metadata({ examples: ['10'] })),
          offset: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          count: v.pipe(v.number(), v.metadata({ examples: [2] })),
          result: v.pipe(
            v.array(
              v.partial(
                v.object({
                  created_at: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['2022-10-09T22:15:50.808Z'] }),
                  ),
                  expire_date: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['2022-10-11T00:02:00.025Z'] }),
                  ),
                  id: v.pipe(v.string(), v.metadata({ examples: ['1515573197'] })),
                  is_active: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
                  status: v.pipe(v.string(), v.metadata({ examples: ['PAID'] })),
                  subscriber: v.partial(
                    v.object({
                      email: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['mikhail.s@changenow.io'] }),
                      ),
                      sub_partner_id: v.pipe(v.string(), v.metadata({ examples: ['111394288'] })),
                    }),
                  ),
                  subscription_plan_id: v.pipe(v.string(), v.metadata({ examples: ['111394288'] })),
                  updated_at: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['2022-10-09T22:15:50.808Z'] }),
                  ),
                }),
              ),
            ),
            v.metadata({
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
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SubscriptionsPlans: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.string(), v.metadata({ examples: ['10'] })),
          offset: v.pipe(v.string(), v.metadata({ examples: ['3'] })),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          count: v.pipe(v.number(), v.metadata({ examples: [2] })),
          result: v.pipe(
            v.array(
              v.partial(
                v.object({
                  amount: v.pipe(v.number(), v.metadata({ examples: [0.1] })),
                  cancel_url: v.pipe(v.nullable(v.any()), v.metadata({ examples: [null] })),
                  created_at: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['2022-10-04T16:10:06.214Z'] }),
                  ),
                  currency: v.pipe(v.string(), v.metadata({ examples: ['USD'] })),
                  id: v.pipe(v.string(), v.metadata({ examples: ['76215585'] })),
                  interval_day: v.pipe(v.string(), v.metadata({ examples: ['3'] })),
                  ipn_callback_url: v.pipe(v.nullable(v.any()), v.metadata({ examples: [null] })),
                  partially_paid_url: v.pipe(v.nullable(v.any()), v.metadata({ examples: [null] })),
                  success_url: v.pipe(v.nullable(v.any()), v.metadata({ examples: [null] })),
                  title: v.pipe(v.string(), v.metadata({ examples: ['second sub plan'] })),
                  updated_at: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['2022-10-04T16:10:06.214Z'] }),
                  ),
                }),
              ),
            ),
            v.metadata({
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
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SubscriptionsPlansPlanId: t.procedure
    .input(v.object({ 'plan-id': v.string() }))
    .output(
      v.partial(
        v.object({
          result: v.partial(
            v.object({
              amount: v.pipe(v.number(), v.metadata({ examples: [2] })),
              cancel_url: v.pipe(v.nullable(v.any()), v.metadata({ examples: [null] })),
              created_at: v.pipe(
                v.string(),
                v.metadata({ examples: ['2022-10-04T16:10:06.214Z'] }),
              ),
              currency: v.pipe(v.string(), v.metadata({ examples: ['USD'] })),
              id: v.pipe(v.string(), v.metadata({ examples: ['76215585'] })),
              interval_day: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
              ipn_callback_url: v.pipe(v.nullable(v.any()), v.metadata({ examples: [null] })),
              partially_paid_url: v.pipe(v.nullable(v.any()), v.metadata({ examples: [null] })),
              success_url: v.pipe(v.nullable(v.any()), v.metadata({ examples: [null] })),
              title: v.pipe(v.string(), v.metadata({ examples: ['test plan'] })),
              updated_at: v.pipe(
                v.string(),
                v.metadata({ examples: ['2022-10-04T16:10:06.214Z'] }),
              ),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1SubscriptionsPlansPlanId: t.procedure
    .input(
      v.object({
        'plan-id': v.string(),
        amount: v.optional(v.pipe(v.number(), v.metadata({ examples: [2] }))),
        currency: v.optional(v.pipe(v.string(), v.metadata({ examples: ['usd'] }))),
        interval_day: v.optional(v.pipe(v.number(), v.metadata({ examples: [1] }))),
        title: v.optional(v.pipe(v.string(), v.metadata({ examples: ['test plan'] }))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SubscriptionsSubId: t.procedure
    .input(v.object({ sub_id: v.string() }))
    .output(
      v.partial(
        v.object({
          result: v.partial(
            v.object({
              created_at: v.pipe(
                v.string(),
                v.metadata({ examples: ['2022-10-09T22:15:50.808Z'] }),
              ),
              expire_date: v.pipe(
                v.string(),
                v.metadata({ examples: ['2022-10-12T00:02:00.025Z'] }),
              ),
              id: v.pipe(v.string(), v.metadata({ examples: ['1515573197'] })),
              is_active: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
              status: v.pipe(v.string(), v.metadata({ examples: ['PAID'] })),
              subscriber: v.partial(
                v.object({
                  sub_partner_id: v.pipe(v.string(), v.metadata({ examples: ['111394288'] })),
                }),
              ),
              subscription_plan_id: v.pipe(v.string(), v.metadata({ examples: ['111394288'] })),
              updated_at: v.pipe(
                v.string(),
                v.metadata({ examples: ['2022-10-09T22:15:50.808Z'] }),
              ),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1SubscriptionsSubId: t.procedure
    .input(v.object({ sub_id: v.string() }))
    .output(v.partial(v.object({ result: v.pipe(v.string(), v.metadata({ examples: ['ok'] })) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
