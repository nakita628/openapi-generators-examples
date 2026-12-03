import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Estimate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          amount: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['3999.5000'] })),
          currency_from: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['usd'] }),
          ),
          currency_to: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['btc'] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          amount_from: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [3999.5] })),
          currency_from: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['usd'] }),
          ),
          currency_to: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['btc'] })),
          estimated_amount: Schema.optionalKey(
            Schema.Number.annotate({ jsonSchemaExamples: [0.17061637] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1MinAmount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          currency_from: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['eth'] }),
          ),
          currency_to: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['trx'] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          currency_from: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['eth'] }),
          ),
          currency_to: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['trx'] })),
          fiat_equivalent: Schema.optionalKey(
            Schema.Number.annotate({ jsonSchemaExamples: [35.40626584] }),
          ),
          min_amount: Schema.optionalKey(
            Schema.Number.annotate({ jsonSchemaExamples: [0.0078999] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Payment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10'] })),
          page: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['0'] })),
          sortBy: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['created_at'] }),
          ),
          orderBy: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['asc'] })),
          dateFrom: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2020-01-01'] }),
          ),
          dateTo: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2021-01-01'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                actually_paid: Schema.optionalKey(
                  Schema.Number.annotate({ jsonSchemaExamples: [180] }),
                ),
                order_description: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Apple Macbook Pro 2019 x 1'] }),
                ),
                order_id: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['RGDBP-21314'] }),
                ),
                outcome_amount: Schema.optionalKey(
                  Schema.Number.annotate({ jsonSchemaExamples: [178.9005] }),
                ),
                outcome_currency: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['trx'] }),
                ),
                pay_address: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: ['TNDFkiSmBQorNFacb3735q8MnT29sn8BLn'],
                  }),
                ),
                pay_amount: Schema.optionalKey(
                  Schema.Number.annotate({ jsonSchemaExamples: [165.652609] }),
                ),
                pay_currency: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['trx'] }),
                ),
                payment_id: Schema.optionalKey(
                  Schema.Number.annotate({ jsonSchemaExamples: [5524759814] }),
                ),
                payment_status: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['finished'] }),
                ),
                price_amount: Schema.optionalKey(
                  Schema.Number.annotate({ jsonSchemaExamples: [5] }),
                ),
                price_currency: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['usd'] }),
                ),
                purchase_id: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['4944856743'] }),
                ),
              }),
            ).annotate({
              jsonSchemaExamples: [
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
          limit: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [10] })),
          page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
          pagesCount: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [6] })),
          total: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [59] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PaymentIdUpdateMerchantEstimate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expiration_estimate_date: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2022-08-12T13:14:28.536Z'] }),
          ),
          id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['4455667788'] })),
          pay_amount: Schema.optionalKey(
            Schema.Number.annotate({ jsonSchemaExamples: [0.04671013] }),
          ),
          token_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['5566778899'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PaymentPaymentId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ payment_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          actually_paid: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [180] })),
          created_at: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2020-12-16T14:30:43.306Z'] }),
          ),
          order_description: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Apple Macbook Pro 2019 x 1'] }),
          ),
          order_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['RGDBP-21314'] }),
          ),
          outcome_amount: Schema.optionalKey(
            Schema.Number.annotate({ jsonSchemaExamples: [178.9005] }),
          ),
          outcome_currency: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['trx'] }),
          ),
          pay_address: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['TNDFkiSmBQorNFacb3735q8MnT29sn8BLn'] }),
          ),
          pay_amount: Schema.optionalKey(
            Schema.Number.annotate({ jsonSchemaExamples: [165.652609] }),
          ),
          pay_currency: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['trx'] })),
          payment_id: Schema.optionalKey(
            Schema.Number.annotate({ jsonSchemaExamples: [5524759814] }),
          ),
          payment_status: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['finished'] }),
          ),
          price_amount: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [5] })),
          price_currency: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['usd'] }),
          ),
          purchase_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['4944856743'] }),
          ),
          updated_at: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2020-12-16T14:40:46.523Z'] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PayoutWithdrawalsIdVerify: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'withdrawals-id': Schema.String.annotate({ jsonSchemaExamples: ['5000000191'] }),
          verification_code: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123456'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SubPartner: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['111'] })),
          offset: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['0'] })),
          limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10'] })),
          order: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['DESC'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SubPartnerBalanceId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(
            Schema.Struct({
              balances: Schema.optionalKey(
                Schema.Struct({
                  usddtrc20: Schema.optionalKey(
                    Schema.Struct({
                      amount: Schema.optionalKey(
                        Schema.Number.annotate({ jsonSchemaExamples: [0.7] }),
                      ),
                      pendingAmount: Schema.optionalKey(
                        Schema.Number.annotate({ jsonSchemaExamples: [0] }),
                      ),
                    }),
                  ),
                  usdtbsc: Schema.optionalKey(
                    Schema.Struct({
                      amount: Schema.optionalKey(
                        Schema.Number.annotate({ jsonSchemaExamples: [1.0001341847350678] }),
                      ),
                      pendingAmount: Schema.optionalKey(
                        Schema.Number.annotate({ jsonSchemaExamples: [0] }),
                      ),
                    }),
                  ),
                }),
              ),
              subPartnerId: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['111394288'] }),
              ),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SubPartnerTransferId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(
            Schema.Struct({
              amount: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
              created_at: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['2022-10-09T22:09:02.181Z'] }),
              ),
              currency: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['usdtbsc'] }),
              ),
              from_sub_id: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['111394288'] }),
              ),
              id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['327209161'] })),
              status: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['FINISHED'] }),
              ),
              to_sub_id: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['1515573197'] }),
              ),
              updated_at: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['2022-10-09T22:10:01.853Z'] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['111'] })),
          status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['CREATED'] })),
          limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10'] })),
          offset: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['0'] })),
          order: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ASC'] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [7] })),
          result: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                amount: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
                created_at: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['2022-10-09T18:53:21.975Z'] }),
                ),
                currency: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['usdtbsc'] }),
                ),
                from_sub_id: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['5209391548'] }),
                ),
                id: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['111394288'] }),
                ),
                status: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['FINISHED'] }),
                ),
                to_sub_id: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['111394288'] }),
                ),
                updated_at: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['2022-10-09T18:55:00.696Z'] }),
                ),
              }),
            ).annotate({
              jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['PARTIALLY_PAID'] }),
          ),
          subscription_plan_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['111394288'] }),
          ),
          is_active: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['false'] })),
          limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10'] })),
          offset: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['0'] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [2] })),
          result: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                created_at: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['2022-10-09T22:15:50.808Z'] }),
                ),
                expire_date: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['2022-10-11T00:02:00.025Z'] }),
                ),
                id: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['1515573197'] }),
                ),
                is_active: Schema.optionalKey(
                  Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                ),
                status: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['PAID'] }),
                ),
                subscriber: Schema.optionalKey(
                  Schema.Struct({
                    email: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['mikhail.s@changenow.io'] }),
                    ),
                    sub_partner_id: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['111394288'] }),
                    ),
                  }),
                ),
                subscription_plan_id: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['111394288'] }),
                ),
                updated_at: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['2022-10-09T22:15:50.808Z'] }),
                ),
              }),
            ).annotate({
              jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10'] })),
          offset: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['3'] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [2] })),
          result: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                amount: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0.1] })),
                cancel_url: Schema.optionalKey(
                  Schema.NullOr(Schema.Unknown).annotate({ jsonSchemaExamples: [null] }),
                ),
                created_at: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['2022-10-04T16:10:06.214Z'] }),
                ),
                currency: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['USD'] }),
                ),
                id: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['76215585'] }),
                ),
                interval_day: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['3'] }),
                ),
                ipn_callback_url: Schema.optionalKey(
                  Schema.NullOr(Schema.Unknown).annotate({ jsonSchemaExamples: [null] }),
                ),
                partially_paid_url: Schema.optionalKey(
                  Schema.NullOr(Schema.Unknown).annotate({ jsonSchemaExamples: [null] }),
                ),
                success_url: Schema.optionalKey(
                  Schema.NullOr(Schema.Unknown).annotate({ jsonSchemaExamples: [null] }),
                ),
                title: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['second sub plan'] }),
                ),
                updated_at: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['2022-10-04T16:10:06.214Z'] }),
                ),
              }),
            ).annotate({
              jsonSchemaExamples: [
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
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'plan-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(
            Schema.Struct({
              amount: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [2] })),
              cancel_url: Schema.optionalKey(
                Schema.NullOr(Schema.Unknown).annotate({ jsonSchemaExamples: [null] }),
              ),
              created_at: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['2022-10-04T16:10:06.214Z'] }),
              ),
              currency: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['USD'] })),
              id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['76215585'] })),
              interval_day: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['1'] }),
              ),
              ipn_callback_url: Schema.optionalKey(
                Schema.NullOr(Schema.Unknown).annotate({ jsonSchemaExamples: [null] }),
              ),
              partially_paid_url: Schema.optionalKey(
                Schema.NullOr(Schema.Unknown).annotate({ jsonSchemaExamples: [null] }),
              ),
              success_url: Schema.optionalKey(
                Schema.NullOr(Schema.Unknown).annotate({ jsonSchemaExamples: [null] }),
              ),
              title: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['test plan'] }),
              ),
              updated_at: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['2022-10-04T16:10:06.214Z'] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'plan-id': Schema.String,
          amount: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [2] })),
          currency: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['usd'] })),
          interval_day: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          title: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['test plan'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SubscriptionsSubId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ sub_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(
            Schema.Struct({
              created_at: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['2022-10-09T22:15:50.808Z'] }),
              ),
              expire_date: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['2022-10-12T00:02:00.025Z'] }),
              ),
              id: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['1515573197'] }),
              ),
              is_active: Schema.optionalKey(
                Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
              ),
              status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['PAID'] })),
              subscriber: Schema.optionalKey(
                Schema.Struct({
                  sub_partner_id: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['111394288'] }),
                  ),
                }),
              ),
              subscription_plan_id: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['111394288'] }),
              ),
              updated_at: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['2022-10-09T22:15:50.808Z'] }),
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
    .input(Schema.toStandardSchemaV1(Schema.Struct({ sub_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
