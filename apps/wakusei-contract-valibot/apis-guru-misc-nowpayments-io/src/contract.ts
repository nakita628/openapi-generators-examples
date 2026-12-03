import { oc } from '@orpc/contract'
import * as v from 'valibot'

export const contract = {
  getV1Estimate: oc
    .route({
      method: 'GET',
      path: '/v1/estimate',
      tags: ['Payments API'],
      summary: 'Get estimated price',
      description:
        'This is a method for calculating the approximate price in cryptocurrency for a given value in Fiat currency. You will need to provide the initial cost in the Fiat currency (amount, currency_from) and the necessary cryptocurrency (currency_to)\nCurrently following fiat currencies are available: usd, eur, nzd, brl, gbp.',
      successDescription: '200',
    })
    .input(
      v.object({
        amount: v.optional(v.pipe(v.string(), v.metadata({ examples: ['3999.5000'] }))),
        currency_from: v.optional(v.pipe(v.string(), v.metadata({ examples: ['usd'] }))),
        currency_to: v.optional(v.pipe(v.string(), v.metadata({ examples: ['btc'] }))),
      }),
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
    ),
  getV1MinAmount: oc
    .route({
      method: 'GET',
      path: '/v1/min-amount',
      tags: ['Payments API'],
      summary: 'Get the minimum payment amount',
      description:
        'Get the minimum payment amount for a specific pair.\n\nYou can provide both currencies in the pair or just currency\\_from, and we will calculate the minimum payment amount for currency\\_from and currency which you have specified as the outcome in the Store Settings.\n\nYou can also specify one of the fiat currencies in the currency\\_from. In this case, the minimum payment will be calculated in this fiat currency.\n\nYou can also add field fiat\\_equivalent (optional field) to get the fiat equivalent of the minimum amount.\n\nIn the case of several outcome wallets we will calculate the minimum amount in the same way we route your payment to a specific wallet.',
      successDescription: '200',
    })
    .input(
      v.object({
        currency_from: v.optional(v.pipe(v.string(), v.metadata({ examples: ['eth'] }))),
        currency_to: v.optional(v.pipe(v.string(), v.metadata({ examples: ['trx'] }))),
      }),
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
    ),
  getV1Payment: oc
    .route({
      method: 'GET',
      path: '/v1/payment/',
      tags: ['Payments API'],
      summary: 'Get list of payments',
      description:
        'Returns the entire list of all transactions, created with certain API key.\nThe list of optional parameters:\n- limit - number of records in one page. (possible values: from 1 to 500)\n- page - the page number you want to get (possible values: from 0 to **page count - 1**)\n- sortBy - sort the received list by a paramenter. Set to **created_at** by default (possible values: payment_id, payment_status, pay_address, price_amount, price_currency, pay_amount, actually_paid, pay_currency, order_id, order_description, purchase_id, outcome_amount, outcome_currency)\n- orderBy - display the list in ascending or descending order. Set to **asc** by default (possible values: asc, desc)\n- dateFrom - select the displayed period start date (date format: YYYY-MM-DD or yy-MM-ddTHH:mm:ss.SSSZ).\n- dateTo - select the displayed period end date (date format: YYYY-MM-DD or yy-MM-ddTHH:mm:ss.SSSZ).',
      successDescription: '200',
    })
    .input(
      v.object({
        limit: v.optional(v.pipe(v.string(), v.metadata({ examples: ['10'] }))),
        page: v.optional(v.pipe(v.string(), v.metadata({ examples: ['0'] }))),
        sortBy: v.optional(v.pipe(v.string(), v.metadata({ examples: ['created_at'] }))),
        orderBy: v.optional(v.pipe(v.string(), v.metadata({ examples: ['asc'] }))),
        dateFrom: v.optional(v.pipe(v.string(), v.metadata({ examples: ['2020-01-01'] }))),
        dateTo: v.optional(v.pipe(v.string(), v.metadata({ examples: ['2021-01-01'] }))),
      }),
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
    ),
  postV1PaymentIdUpdateMerchantEstimate: oc
    .route({
      method: 'POST',
      path: '/v1/payment/{id}/update-merchant-estimate',
      tags: ['Payments API'],
      summary: 'Get/Update payment estimate',
      description:
        'This endpoint is required to get the current estimate on the payment, and update the current estimate.  \nPlease note! Calling this estimate before `expiration_estimate_date` will return the current estimate, it won’t be updated.\n\n`:id` \\- payment ID, for which you want to get the estimate\n\nResponse:  \n`id` \\- payment ID  \n`token_id` - id of api key used to create this payment (please discard this parameter)  \n`pay_amount` - payment estimate, the exact amount the user will have to send to complete the payment  \n`expiration_estimate_date` - expiration date of this estimate',
      successDescription: '200',
    })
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
    ),
  getV1PaymentPaymentId: oc
    .route({
      method: 'GET',
      path: '/v1/payment/{payment_id}',
      tags: ['Payments API'],
      summary: 'Get payment status',
      description:
        "Get the actual information about the payment. You need to provide the ID of the payment in the request.\n\nNOTE! You should make the get payment status request with the same API key that you used in the create payment request.\nHere is the list of avalable statuses:\n- waiting - waiting for the customer to send the payment. The initial status of each payment.\n- confirming - the transaction is being processed on the blockchain. Appears when NOWPayments detect the funds from the user on the blockchain.\n- confirmed -  the process is confirmed by the blockchain. Customer’s funds have accumulated enough confirmations.\n- sending - the funds are being sent to your personal wallet. We are in the process of sending the funds to you.\n- partially_paid -  it shows that the customer sent the less than the actual price. Appears when the funds have arrived in your wallet.\n- finished - the funds have reached your personal address and the payment is finished.\n- failed -  the payment wasn't completed due to the error of some kind.\n- refunded -  the funds were refunded back to the user.\n- expired - the user didn't send the funds to the specified address in the 24 hour time window.\n\nAdditional info:\n- outcome_amount - this parameter shows the amount that will be (or is already) received on your Outcome Wallet once the transaction is settled.\n- outcome_currency - this parameter shows the currency in which the transaction will be settled.\n- invoice_id - this parameter shows invoice ID from which the payment was created",
      successDescription: '200',
    })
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
    ),
  postV1PayoutWithdrawalsIdVerify: oc
    .route({
      method: 'POST',
      path: '/v1/payout/{withdrawals-id}/verify',
      tags: ['Payouts API'],
      summary: 'Verify payout',
      description:
        "This method is required to verify payouts by using your 2fa code.  \nYou’ll have 10 attempts to verify the payout. If it is not verified after 10 attempts, the payout will remain in ‘creating’ status.  \nPayout will be processed only when it is verified.\n\nMake sure to have your 2fa authentication enabled in your NOWPayments Account (in Account Settings).  \nWhen 2fa is disabled, the code automatically goes to your registration email.  \nThe code sent by email is valid for one hour.\n\nNext is a description of the required request fields:\n\n- :batch-withdrawal-id - payout id you received in `2. Create payout` method\n- verification_code - 2fa code you received with your Google Auth app or via email\n    \n\nIn order to establish an automatic verification of payouts, you should switch 2FA through the application.  \nThere are several libraries for different frameworks aimed on generating a 2FA codes based on a secret key from your account settings.  \ne.g: Speakeasy for JavaScript.  \nWe do not recommend to change any default settings.  \n\n```\nconst 2faVerificationCode = speakeasy.totp({\n      your_2fa_secret_key,\n      encoding: 'base32',\n})\n```",
      successDescription: '200',
    })
    .input(
      v.object({
        'withdrawals-id': v.pipe(v.string(), v.metadata({ examples: ['5000000191'] })),
        verification_code: v.optional(v.pipe(v.string(), v.metadata({ examples: ['123456'] }))),
      }),
    ),
  getV1SubPartner: oc
    .route({
      method: 'GET',
      path: '/v1/sub-partner',
      tags: ['Billing (sub-partner API)'],
      summary: 'Get sub-partners',
      description: 'This method returns the entire list of your sub-partners.',
    })
    .input(
      v.object({
        id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['111'] }))),
        offset: v.optional(v.pipe(v.string(), v.metadata({ examples: ['0'] }))),
        limit: v.optional(v.pipe(v.string(), v.metadata({ examples: ['10'] }))),
        order: v.optional(v.pipe(v.string(), v.metadata({ examples: ['DESC'] }))),
      }),
    ),
  getV1SubPartnerBalanceId: oc
    .route({
      method: 'GET',
      path: '/v1/sub-partner/balance/{id}',
      tags: ['Billing (sub-partner API)'],
      summary: 'Get sub-partner balance',
      description:
        'This request can be made only from a whitelisted IP.  \nIf IP whitelisting is disabled, this request can be made by any user that has an API key.',
      successDescription: '200',
    })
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
    ),
  getV1SubPartnerTransferId: oc
    .route({
      method: 'GET',
      path: '/v1/sub-partner/transfer/{id}',
      tags: ['Billing (sub-partner API)'],
      summary: 'Get transfer',
      description:
        'Get the actual information about the transfer. You need to provide the transfer ID in the request.',
      successDescription: '200',
    })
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
    ),
  getV1SubPartnerTransfers: oc
    .route({
      method: 'GET',
      path: '/v1/sub-partner/transfers',
      tags: ['Billing (sub-partner API)'],
      summary: 'Get all transfers',
      description: 'Returns the entire list of transfers created by your sub-partners.',
      successDescription: '200',
    })
    .input(
      v.object({
        id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['111'] }))),
        status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['CREATED'] }))),
        limit: v.optional(v.pipe(v.string(), v.metadata({ examples: ['10'] }))),
        offset: v.optional(v.pipe(v.string(), v.metadata({ examples: ['0'] }))),
        order: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ASC'] }))),
      }),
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
    ),
  getV1Subscriptions: oc
    .route({
      method: 'GET',
      path: '/v1/subscriptions',
      tags: ['Recurring Payments API (Email Subscriptions feature)'],
      summary: 'Get many recurring payments',
      description:
        'The method allows you to view the entire list of recurring payments filtered by payment status and/or payment plan id',
      successDescription: '200',
    })
    .input(
      v.object({
        status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['PARTIALLY_PAID'] }))),
        subscription_plan_id: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['111394288'] })),
        ),
        is_active: v.optional(v.pipe(v.string(), v.metadata({ examples: ['false'] }))),
        limit: v.optional(v.pipe(v.string(), v.metadata({ examples: ['10'] }))),
        offset: v.optional(v.pipe(v.string(), v.metadata({ examples: ['0'] }))),
      }),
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
    ),
  getV1SubscriptionsPlans: oc
    .route({
      method: 'GET',
      path: '/v1/subscriptions/plans',
      tags: ['Recurring Payments API (Email Subscriptions feature)'],
      summary: 'Get many plans',
      description:
        'This method allows you to obtain information about all the payment plans you’ve created.',
      successDescription: '200',
    })
    .input(
      v.object({
        limit: v.optional(v.pipe(v.string(), v.metadata({ examples: ['10'] }))),
        offset: v.optional(v.pipe(v.string(), v.metadata({ examples: ['3'] }))),
      }),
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
    ),
  getV1SubscriptionsPlansPlanId: oc
    .route({
      method: 'GET',
      path: '/v1/subscriptions/plans/{plan-id}',
      tags: ['Recurring Payments API (Email Subscriptions feature)'],
      summary: 'Get one plan',
      description:
        'This method allows you to obtain information about your payment plan.  \n(you need to specify your payment plan id in the request).',
      successDescription: '200',
    })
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
    ),
  patchV1SubscriptionsPlansPlanId: oc
    .route({
      method: 'PATCH',
      path: '/v1/subscriptions/plans/{plan-id}',
      tags: ['Recurring Payments API (Email Subscriptions feature)'],
      summary: 'Update plan',
      description:
        'This method allows you to add necessary changes to a created plan. They won’t affect users who have already paid; however, the changes will take effect when a new payment is to be made.',
    })
    .input(
      v.object({
        'plan-id': v.string(),
        amount: v.optional(v.pipe(v.number(), v.metadata({ examples: [2] }))),
        currency: v.optional(v.pipe(v.string(), v.metadata({ examples: ['usd'] }))),
        interval_day: v.optional(v.pipe(v.number(), v.metadata({ examples: [1] }))),
        title: v.optional(v.pipe(v.string(), v.metadata({ examples: ['test plan'] }))),
      }),
    ),
  getV1SubscriptionsSubId: oc
    .route({
      method: 'GET',
      path: '/v1/subscriptions/{sub_id}',
      tags: ['Recurring Payments API (Email Subscriptions feature)'],
      summary: 'Get one recurring payment',
      description:
        'Get information about a particular recurring payment via its ID.\n\nHere’s the list of available statuses:  \n\\- WAITING_PAY  \n\\- PAID  \n\\- PARTIALLY_PAID  \n\\- EXPIRED',
      successDescription: '200',
    })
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
    ),
  deleteV1SubscriptionsSubId: oc
    .route({
      method: 'DELETE',
      path: '/v1/subscriptions/{sub_id}',
      tags: ['Recurring Payments API (Email Subscriptions feature)'],
      summary: 'Delete recurring payment',
      description:
        'Completely removes a particular payment from the recurring payment plan.  \nYou need to specify the payment plan id in the request.',
      successDescription: '200',
    })
    .input(v.object({ sub_id: v.string() }))
    .output(v.partial(v.object({ result: v.pipe(v.string(), v.metadata({ examples: ['ok'] })) }))),
}
