import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CustomerSchema,
  GatewayPaymentMethodTokenSchema,
  PaymentSourceSchema,
  ThirdPartyPaymentMethodSchema,
} from '../components'

export const postPaymentSourcesCreateUsingPermanentToken = os
  .route({
    method: 'POST',
    path: '/payment_sources/create_using_permanent_token',
    tags: ['payment_sources'],
    summary: 'Create using permanent token',
    description:
      "Creates a payment source for a [customer](/docs/api/customers) using a permanent token obtained from the [payment gateway](https://www.chargebee.com/docs/payments/2.0/payment-gateways-and-configuration/gateway_settings).\n\nUse this API to add a payment method that has already been vaulted in your gateway account. The permanent token enables Chargebee to securely link the payment method to the customer. This enables payment collection for future charges (both recurring and one-time) without requiring the customer to re-enter their payment details.  \n\n### Prerequisites \\& Constraints\n\n* The permanent token must belong to a gateway account configured in Chargebee.\n* The token should be a **permanent/vault token**, not a single-use token.\n* When multiple gateway accounts are configured in [Chargebee Billing](https://app.chargebee.com), you must pass the `gateway_account_id` parameter if:\n  * [Smart Routing](https://www.chargebee.com/docs/payments/2.0/payment-gateways-and-configuration/gateway_settings#smart-routing) is not configured for the payment method.\n* Smart Routing is configured for the payment method, but the selected gateway account does not match the provided token.  \n\n### Impacts\n\n**Customer**  \nPass the [`replace_primary_payment_source`](/docs/api/payment_sources/create-using-permanent-token#replace_primary_payment_source) parameter as `true` to update the customer's [`primary_payment_source_id`](/docs/api/payment_sources/export-payment-source). Otherwise, the existing primary payment source will remain unchanged.\n",
  })
  .output(
    v.pipe(
      v.object({
        customer: v.pipe(CustomerSchema, v.description('Resource object representing customer\n')),
        payment_source: v.pipe(
          PaymentSourceSchema,
          v.description('Resource object representing payment_source\n'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPaymentSourcesCustPaymentSourceIdDelete = os
  .route({
    method: 'POST',
    path: '/payment_sources/{cust-payment-source-id}/delete',
    tags: ['payment_sources'],
    summary: 'Delete a payment source',
    description:
      "Deletes a payment source. Once the payment source is deleted, if\n\n* **Deleted payment source is Primary, and Backup is available**\n  * The Backup payment source will become the Primary payment source.\n* **Deleted payment source is Primary, and no Backup is available**\n  * The other payment source available, but not assigned to any subscription, will become the Primary payment source.\n\n    **Note** : *When multiple payment sources exist, the payment method added most recently will be considered*.\n  * If other payment sources available are assigned to subscriptions, the auto collection attribute for the customer will be set to Off, and the events *card_deleted* and *payment_source_deleted* will be triggered.\n\n* **Deleted payment source is attached to subscriptions**\n  * Dunning will be initiated for subscriptions attached to this payment source if auto collection is set to On, and when no customer default is present.\n\nIf there is no such payment source present in the gateway for the customer, this API will return successfully without throwing any error.  \n**Note**\n:\n\nIf you delete the only available payment method of a customer in Chargebee, it also deletes the customer's record at the gateway. To delete the payment method locally(delete only in Chargebee), use [Local Delete a Payment Source API](/docs/api/payment_sources/local-delete-a-payment-source)\n.\n",
  })
  .input(v.object({ 'cust-payment-source-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        customer: v.pipe(CustomerSchema, v.description('Resource object representing customer\n')),
        payment_source: v.pipe(
          PaymentSourceSchema,
          v.description('Resource object representing payment_source\n'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPaymentSourcesCreateCard = os
  .route({
    method: 'POST',
    path: '/payment_sources/create_card',
    tags: ['payment_sources'],
    summary: 'Create a card payment source',
    description:
      'Storing card after successful 3DS completion is not supported in this API. Use [create using Payment Intent API](/docs/api/payment_sources/create-using-payment-intent)\nunder Payment source to store the card after successful 3DS flow completion.\n',
  })
  .output(
    v.pipe(
      v.object({
        customer: v.pipe(CustomerSchema, v.description('Resource object representing customer\n')),
        payment_source: v.pipe(
          PaymentSourceSchema,
          v.description('Resource object representing payment_source\n'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPaymentSourcesCustPaymentSourceIdGatewayPaymentMethodTokens = os
  .route({
    method: 'GET',
    path: '/payment_sources/{cust-payment-source-id}/gateway_payment_method_tokens',
    tags: ['payment_sources'],
    summary: 'List Gateway Payment Method Tokens For A Payment Source',
    description:
      'Lists gateway payment method token mappings stored for this payment source. A payment source can have multiple gateway tokens when vaulting and backup gateway merchant-initiated transactions (MIT) are enabled.\n',
  })
  .input(
    v.object({
      'cust-payment-source-id': v.string(),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ examples: [null], default: 10 }),
        ),
      ),
      offset: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.metadata({ examples: [null] })),
      ),
      include_deleted: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
  )
  .output(
    v.pipe(
      v.object({
        list: v.pipe(
          v.array(
            v.pipe(
              v.object({
                gateway_payment_method_token: v.pipe(
                  GatewayPaymentMethodTokenSchema,
                  v.description('Resource object representing gateway_payment_method_token'),
                ),
              }),
              v.metadata({ examples: [null] }),
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
        next_offset: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(1000)),
            v.description(
              'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPaymentSourcesCustPaymentSourceIdVerifyBankAccount = os
  .route({
    method: 'POST',
    path: '/payment_sources/{cust-payment-source-id}/verify_bank_account',
    tags: ['payment_sources'],
    summary: 'Verify bank account payment source',
    description:
      'This API can be used to verify bank accounts which have been added as payment source. This is applicable for **Stripe ACH with micro-deposit mode bank accounts** only. Stripe handles verification in two ways - via Plaid, and micro-deposit.\n\nFor verifying bank accounts via **micro-deposit**, Stripe deposits two small amounts to the bank account being added. These deposits will take 1-2 business days to appear on the customer\'s bank statement. The bank statement description for the two micro-deposits contains the amount and the values deposited. Your customer will need to relay the value of the two deposits to you, after which you can verify the bank account. Once the bank account has been verified, the payment source will be marked as "Valid".  \nA maximum of 10 failed verification attempts are allowed. Once this limit has been crossed, the bank account can no longer be verified, and will be marked as "Invalid" in Chargebee.\n',
  })
  .input(v.object({ 'cust-payment-source-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        payment_source: v.pipe(
          PaymentSourceSchema,
          v.description('Resource object representing payment_source\n'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPaymentSources = os
  .route({
    method: 'GET',
    path: '/payment_sources',
    tags: ['payment_sources'],
    summary: 'List payment sources',
    description: 'Lists all the payment sources\n',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ examples: [null], default: 10 }),
        ),
      ),
      offset: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.metadata({ examples: [null] })),
      ),
      subscription_id: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(50)),
          v.metadata({ examples: [null], deprecated: false }),
        ),
      ),
      include_deleted: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      customer_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
          v.partial(
            v.object({
              is: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ examples: [null] })),
              is_not: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1)),
                v.metadata({ examples: [null] }),
              ),
              starts_with: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1)),
                v.metadata({ examples: [null] }),
              ),
              in: v.pipe(
                v.pipe(v.string(), v.regex(/^\[(.*)(,.*)*\]$/)),
                v.metadata({ examples: [null] }),
              ),
              not_in: v.pipe(
                v.pipe(v.string(), v.regex(/^\[(.*)(,.*)*\]$/)),
                v.metadata({ examples: [null] }),
              ),
            }),
          ),
          v.metadata({ examples: ['3bdjnDnsdQn'], deprecated: false }),
        ),
      ),
      type: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
          v.partial(
            v.object({
              is: v.pipe(
                v.picklist([
                  'card',
                  'paypal_express_checkout',
                  'amazon_payments',
                  'direct_debit',
                  'generic',
                  'alipay',
                  'unionpay',
                  'apple_pay',
                  'wechat_pay',
                  'ideal',
                  'google_pay',
                  'sofort',
                  'bancontact',
                  'giropay',
                  'dotpay',
                  'upi',
                  'netbanking_emandates',
                  'venmo',
                  'pay_to',
                  'faster_payments',
                  'sepa_instant_transfer',
                  'automated_bank_transfer',
                  'klarna_pay_now',
                  'online_banking_poland',
                  'payconiq_by_bancontact',
                  'electronic_payment_standard',
                  'kbc_payment_button',
                  'pay_by_bank',
                  'trustly',
                  'stablecoin',
                  'kakao_pay',
                  'naver_pay',
                  'revolut_pay',
                  'cash_app_pay',
                  'twint',
                  'go_pay',
                  'grab_pay',
                  'pay_co',
                  'after_pay',
                  'swish',
                  'payme',
                  'pix',
                  'klarna',
                  'alipay_hk',
                  'paypay',
                  'gcash',
                  'south_korean_cards',
                  'paynow',
                  'bizum',
                  'promptpay',
                  'dana',
                  'touch_n_go',
                  'tamara',
                  'qpay',
                  'ovo',
                  'momo',
                  'mercado_pago',
                  'nequi',
                  'nupay',
                  'picpay',
                  'thai_qr',
                  'blik',
                  'fpx',
                  'wero',
                  'p24',
                  'affirm_pay',
                  'rakuten_pay',
                ]),
                v.description(
                  "* `card` - Card based payment including credit cards and debit cards. Details about the card can be obtained from the card resource.\n* `paypal_express_checkout` - Payments made via PayPal Express Checkout.\n* `amazon_payments` - Payments made via Amazon Payments.\n* `direct_debit` - Represents bank account for which the direct debit or ACH agreement/mandate is created.\n* `generic` - Payments made via Generic Payment Method.\n* `alipay` - Payments made via Alipay\n* `unionpay` - Payments made via UnionPay.\n* `apple_pay` - Payments made via Apple Pay.\n* `wechat_pay` - Payments made via WeChat Pay\n* `ideal` - Payments made via iDEAL.\n* `google_pay` - Payments made via Google Pay.\n* `sofort` - Payments made via Sofort.\n* `bancontact` - Payments made via Bancontact Card.\n* `giropay` - Payments made via giropay.\n* `dotpay` - Payments made via Dotpay.\n* `upi` - UPI Payments.\n* `netbanking_emandates` - Netbanking (eMandates) Payments.\n* `venmo` - Payments made via Venmo\n* `pay_to` - Payments made via PayTo\n* `faster_payments` - Payments made via Faster Payments\n* `sepa_instant_transfer` - Payments made via Sepa Instant Transfer\n* `automated_bank_transfer` - Represents virtual bank account using which the payment will be done.\n* `klarna_pay_now` - Payments made via Klarna Pay Now\n* `online_banking_poland` - Payments made via Online Banking Poland\n* `payconiq_by_bancontact` - Payments made via Payconiq by Bancontact\n* `electronic_payment_standard` - Payments made via Electronic Payment Standard.\n* `kbc_payment_button` - Payments made via KBC Payment Button.\n* `pay_by_bank` - Payments made via Pay By Bank.\n* `trustly` - Payments made via Trustly.\n* `stablecoin` - Payments made via Stablecoin\n* `kakao_pay` - Payments made via Kakao Pay\n* `naver_pay` - Payments made via Naver Pay\n* `revolut_pay` - Payments made via Revolut Pay\n* `cash_app_pay` - Payments made via Cash App Pay\n* `twint` - Payments made via Twint\n* `go_pay` - Payments made via Go Pay\n* `grab_pay` - Payments made via Grab Pay\n* `pay_co` - Payments made via Pay Co\n* `after_pay` - Payments made via After pay\n* `swish` - Payments made via Swish\n* `payme` - Payments made via PayMe\n* `pix` - Payments made via Pix\n* `klarna` - Payments made via Klarna\n* `alipay_hk` - Payments made via Alipay HK\n* `paypay` - Payments made via PayPay\n* `gcash` - Payments made via GCash\n* `south_korean_cards` - Payments made via South Korean Cards\n* `paynow` - Payments made via PayNow\n* `bizum` - Payments made via Bizum\n* `promptpay` - Payments made via PromptPay\n* `dana` - Payments made via Dana\n* `touch_n_go` - Payments made via Touch 'n Go\n* `tamara` - Payments made via Tamara\n* `qpay` - Payments made via Qpay\n* `ovo` - Payments made via OVO.\n* `momo` - Payments made via MoMo.\n* `mercado_pago` - Payments made via Mercado Pago.\n* `nequi` - Payments made via Nequi.\n* `nupay` - Payments made via NuPay.\n* `picpay` - Payments made via PicPay.\n* `thai_qr` - Payments made via Thai QR.\n* `blik` - Payments made via BLIK.\n* `fpx` - Payments made via FPX.\n* `wero` - Payments made via Wero.\n* `p24` - Payments made via Przelewy24 (P24).\n* `affirm_pay` - Payments made via Affirm Pay.\n* `rakuten_pay` - Payments made via Rakuten Pay.\n",
                ),
                v.metadata({ examples: [null] }),
              ),
              is_not: v.pipe(
                v.picklist([
                  'card',
                  'paypal_express_checkout',
                  'amazon_payments',
                  'direct_debit',
                  'generic',
                  'alipay',
                  'unionpay',
                  'apple_pay',
                  'wechat_pay',
                  'ideal',
                  'google_pay',
                  'sofort',
                  'bancontact',
                  'giropay',
                  'dotpay',
                  'upi',
                  'netbanking_emandates',
                  'venmo',
                  'pay_to',
                  'faster_payments',
                  'sepa_instant_transfer',
                  'automated_bank_transfer',
                  'klarna_pay_now',
                  'online_banking_poland',
                  'payconiq_by_bancontact',
                  'electronic_payment_standard',
                  'kbc_payment_button',
                  'pay_by_bank',
                  'trustly',
                  'stablecoin',
                  'kakao_pay',
                  'naver_pay',
                  'revolut_pay',
                  'cash_app_pay',
                  'twint',
                  'go_pay',
                  'grab_pay',
                  'pay_co',
                  'after_pay',
                  'swish',
                  'payme',
                  'pix',
                  'klarna',
                  'alipay_hk',
                  'paypay',
                  'gcash',
                  'south_korean_cards',
                  'paynow',
                  'bizum',
                  'promptpay',
                  'dana',
                  'touch_n_go',
                  'tamara',
                  'qpay',
                  'ovo',
                  'momo',
                  'mercado_pago',
                  'nequi',
                  'nupay',
                  'picpay',
                  'thai_qr',
                  'blik',
                  'fpx',
                  'wero',
                  'p24',
                  'affirm_pay',
                  'rakuten_pay',
                ]),
                v.description(
                  "* `card` - Card based payment including credit cards and debit cards. Details about the card can be obtained from the card resource.\n* `paypal_express_checkout` - Payments made via PayPal Express Checkout.\n* `amazon_payments` - Payments made via Amazon Payments.\n* `direct_debit` - Represents bank account for which the direct debit or ACH agreement/mandate is created.\n* `generic` - Payments made via Generic Payment Method.\n* `alipay` - Payments made via Alipay\n* `unionpay` - Payments made via UnionPay.\n* `apple_pay` - Payments made via Apple Pay.\n* `wechat_pay` - Payments made via WeChat Pay\n* `ideal` - Payments made via iDEAL.\n* `google_pay` - Payments made via Google Pay.\n* `sofort` - Payments made via Sofort.\n* `bancontact` - Payments made via Bancontact Card.\n* `giropay` - Payments made via giropay.\n* `dotpay` - Payments made via Dotpay.\n* `upi` - UPI Payments.\n* `netbanking_emandates` - Netbanking (eMandates) Payments.\n* `venmo` - Payments made via Venmo\n* `pay_to` - Payments made via PayTo\n* `faster_payments` - Payments made via Faster Payments\n* `sepa_instant_transfer` - Payments made via Sepa Instant Transfer\n* `automated_bank_transfer` - Represents virtual bank account using which the payment will be done.\n* `klarna_pay_now` - Payments made via Klarna Pay Now\n* `online_banking_poland` - Payments made via Online Banking Poland\n* `payconiq_by_bancontact` - Payments made via Payconiq by Bancontact\n* `electronic_payment_standard` - Payments made via Electronic Payment Standard.\n* `kbc_payment_button` - Payments made via KBC Payment Button.\n* `pay_by_bank` - Payments made via Pay By Bank.\n* `trustly` - Payments made via Trustly.\n* `stablecoin` - Payments made via Stablecoin\n* `kakao_pay` - Payments made via Kakao Pay\n* `naver_pay` - Payments made via Naver Pay\n* `revolut_pay` - Payments made via Revolut Pay\n* `cash_app_pay` - Payments made via Cash App Pay\n* `twint` - Payments made via Twint\n* `go_pay` - Payments made via Go Pay\n* `grab_pay` - Payments made via Grab Pay\n* `pay_co` - Payments made via Pay Co\n* `after_pay` - Payments made via After pay\n* `swish` - Payments made via Swish\n* `payme` - Payments made via PayMe\n* `pix` - Payments made via Pix\n* `klarna` - Payments made via Klarna\n* `alipay_hk` - Payments made via Alipay HK\n* `paypay` - Payments made via PayPay\n* `gcash` - Payments made via GCash\n* `south_korean_cards` - Payments made via South Korean Cards\n* `paynow` - Payments made via PayNow\n* `bizum` - Payments made via Bizum\n* `promptpay` - Payments made via PromptPay\n* `dana` - Payments made via Dana\n* `touch_n_go` - Payments made via Touch 'n Go\n* `tamara` - Payments made via Tamara\n* `qpay` - Payments made via Qpay\n* `ovo` - Payments made via OVO.\n* `momo` - Payments made via MoMo.\n* `mercado_pago` - Payments made via Mercado Pago.\n* `nequi` - Payments made via Nequi.\n* `nupay` - Payments made via NuPay.\n* `picpay` - Payments made via PicPay.\n* `thai_qr` - Payments made via Thai QR.\n* `blik` - Payments made via BLIK.\n* `fpx` - Payments made via FPX.\n* `wero` - Payments made via Wero.\n* `p24` - Payments made via Przelewy24 (P24).\n* `affirm_pay` - Payments made via Affirm Pay.\n* `rakuten_pay` - Payments made via Rakuten Pay.\n",
                ),
                v.metadata({ examples: [null] }),
              ),
              in: v.pipe(
                v.picklist([
                  'card',
                  'paypal_express_checkout',
                  'amazon_payments',
                  'direct_debit',
                  'generic',
                  'alipay',
                  'unionpay',
                  'apple_pay',
                  'wechat_pay',
                  'ideal',
                  'google_pay',
                  'sofort',
                  'bancontact',
                  'giropay',
                  'dotpay',
                  'upi',
                  'netbanking_emandates',
                  'venmo',
                  'pay_to',
                  'faster_payments',
                  'sepa_instant_transfer',
                  'automated_bank_transfer',
                  'klarna_pay_now',
                  'online_banking_poland',
                  'payconiq_by_bancontact',
                  'electronic_payment_standard',
                  'kbc_payment_button',
                  'pay_by_bank',
                  'trustly',
                  'stablecoin',
                  'kakao_pay',
                  'naver_pay',
                  'revolut_pay',
                  'cash_app_pay',
                  'twint',
                  'go_pay',
                  'grab_pay',
                  'pay_co',
                  'after_pay',
                  'swish',
                  'payme',
                  'pix',
                  'klarna',
                  'alipay_hk',
                  'paypay',
                  'gcash',
                  'south_korean_cards',
                  'paynow',
                  'bizum',
                  'promptpay',
                  'dana',
                  'touch_n_go',
                  'tamara',
                  'qpay',
                  'ovo',
                  'momo',
                  'mercado_pago',
                  'nequi',
                  'nupay',
                  'picpay',
                  'thai_qr',
                  'blik',
                  'fpx',
                  'wero',
                  'p24',
                  'affirm_pay',
                  'rakuten_pay',
                ]),
                v.description(
                  "* `card` - Card based payment including credit cards and debit cards. Details about the card can be obtained from the card resource.\n* `paypal_express_checkout` - Payments made via PayPal Express Checkout.\n* `amazon_payments` - Payments made via Amazon Payments.\n* `direct_debit` - Represents bank account for which the direct debit or ACH agreement/mandate is created.\n* `generic` - Payments made via Generic Payment Method.\n* `alipay` - Payments made via Alipay\n* `unionpay` - Payments made via UnionPay.\n* `apple_pay` - Payments made via Apple Pay.\n* `wechat_pay` - Payments made via WeChat Pay\n* `ideal` - Payments made via iDEAL.\n* `google_pay` - Payments made via Google Pay.\n* `sofort` - Payments made via Sofort.\n* `bancontact` - Payments made via Bancontact Card.\n* `giropay` - Payments made via giropay.\n* `dotpay` - Payments made via Dotpay.\n* `upi` - UPI Payments.\n* `netbanking_emandates` - Netbanking (eMandates) Payments.\n* `venmo` - Payments made via Venmo\n* `pay_to` - Payments made via PayTo\n* `faster_payments` - Payments made via Faster Payments\n* `sepa_instant_transfer` - Payments made via Sepa Instant Transfer\n* `automated_bank_transfer` - Represents virtual bank account using which the payment will be done.\n* `klarna_pay_now` - Payments made via Klarna Pay Now\n* `online_banking_poland` - Payments made via Online Banking Poland\n* `payconiq_by_bancontact` - Payments made via Payconiq by Bancontact\n* `electronic_payment_standard` - Payments made via Electronic Payment Standard.\n* `kbc_payment_button` - Payments made via KBC Payment Button.\n* `pay_by_bank` - Payments made via Pay By Bank.\n* `trustly` - Payments made via Trustly.\n* `stablecoin` - Payments made via Stablecoin\n* `kakao_pay` - Payments made via Kakao Pay\n* `naver_pay` - Payments made via Naver Pay\n* `revolut_pay` - Payments made via Revolut Pay\n* `cash_app_pay` - Payments made via Cash App Pay\n* `twint` - Payments made via Twint\n* `go_pay` - Payments made via Go Pay\n* `grab_pay` - Payments made via Grab Pay\n* `pay_co` - Payments made via Pay Co\n* `after_pay` - Payments made via After pay\n* `swish` - Payments made via Swish\n* `payme` - Payments made via PayMe\n* `pix` - Payments made via Pix\n* `klarna` - Payments made via Klarna\n* `alipay_hk` - Payments made via Alipay HK\n* `paypay` - Payments made via PayPay\n* `gcash` - Payments made via GCash\n* `south_korean_cards` - Payments made via South Korean Cards\n* `paynow` - Payments made via PayNow\n* `bizum` - Payments made via Bizum\n* `promptpay` - Payments made via PromptPay\n* `dana` - Payments made via Dana\n* `touch_n_go` - Payments made via Touch 'n Go\n* `tamara` - Payments made via Tamara\n* `qpay` - Payments made via Qpay\n* `ovo` - Payments made via OVO.\n* `momo` - Payments made via MoMo.\n* `mercado_pago` - Payments made via Mercado Pago.\n* `nequi` - Payments made via Nequi.\n* `nupay` - Payments made via NuPay.\n* `picpay` - Payments made via PicPay.\n* `thai_qr` - Payments made via Thai QR.\n* `blik` - Payments made via BLIK.\n* `fpx` - Payments made via FPX.\n* `wero` - Payments made via Wero.\n* `p24` - Payments made via Przelewy24 (P24).\n* `affirm_pay` - Payments made via Affirm Pay.\n* `rakuten_pay` - Payments made via Rakuten Pay.\n",
                ),
                v.metadata({ examples: [null] }),
              ),
              not_in: v.pipe(
                v.picklist([
                  'card',
                  'paypal_express_checkout',
                  'amazon_payments',
                  'direct_debit',
                  'generic',
                  'alipay',
                  'unionpay',
                  'apple_pay',
                  'wechat_pay',
                  'ideal',
                  'google_pay',
                  'sofort',
                  'bancontact',
                  'giropay',
                  'dotpay',
                  'upi',
                  'netbanking_emandates',
                  'venmo',
                  'pay_to',
                  'faster_payments',
                  'sepa_instant_transfer',
                  'automated_bank_transfer',
                  'klarna_pay_now',
                  'online_banking_poland',
                  'payconiq_by_bancontact',
                  'electronic_payment_standard',
                  'kbc_payment_button',
                  'pay_by_bank',
                  'trustly',
                  'stablecoin',
                  'kakao_pay',
                  'naver_pay',
                  'revolut_pay',
                  'cash_app_pay',
                  'twint',
                  'go_pay',
                  'grab_pay',
                  'pay_co',
                  'after_pay',
                  'swish',
                  'payme',
                  'pix',
                  'klarna',
                  'alipay_hk',
                  'paypay',
                  'gcash',
                  'south_korean_cards',
                  'paynow',
                  'bizum',
                  'promptpay',
                  'dana',
                  'touch_n_go',
                  'tamara',
                  'qpay',
                  'ovo',
                  'momo',
                  'mercado_pago',
                  'nequi',
                  'nupay',
                  'picpay',
                  'thai_qr',
                  'blik',
                  'fpx',
                  'wero',
                  'p24',
                  'affirm_pay',
                  'rakuten_pay',
                ]),
                v.description(
                  "* `card` - Card based payment including credit cards and debit cards. Details about the card can be obtained from the card resource.\n* `paypal_express_checkout` - Payments made via PayPal Express Checkout.\n* `amazon_payments` - Payments made via Amazon Payments.\n* `direct_debit` - Represents bank account for which the direct debit or ACH agreement/mandate is created.\n* `generic` - Payments made via Generic Payment Method.\n* `alipay` - Payments made via Alipay\n* `unionpay` - Payments made via UnionPay.\n* `apple_pay` - Payments made via Apple Pay.\n* `wechat_pay` - Payments made via WeChat Pay\n* `ideal` - Payments made via iDEAL.\n* `google_pay` - Payments made via Google Pay.\n* `sofort` - Payments made via Sofort.\n* `bancontact` - Payments made via Bancontact Card.\n* `giropay` - Payments made via giropay.\n* `dotpay` - Payments made via Dotpay.\n* `upi` - UPI Payments.\n* `netbanking_emandates` - Netbanking (eMandates) Payments.\n* `venmo` - Payments made via Venmo\n* `pay_to` - Payments made via PayTo\n* `faster_payments` - Payments made via Faster Payments\n* `sepa_instant_transfer` - Payments made via Sepa Instant Transfer\n* `automated_bank_transfer` - Represents virtual bank account using which the payment will be done.\n* `klarna_pay_now` - Payments made via Klarna Pay Now\n* `online_banking_poland` - Payments made via Online Banking Poland\n* `payconiq_by_bancontact` - Payments made via Payconiq by Bancontact\n* `electronic_payment_standard` - Payments made via Electronic Payment Standard.\n* `kbc_payment_button` - Payments made via KBC Payment Button.\n* `pay_by_bank` - Payments made via Pay By Bank.\n* `trustly` - Payments made via Trustly.\n* `stablecoin` - Payments made via Stablecoin\n* `kakao_pay` - Payments made via Kakao Pay\n* `naver_pay` - Payments made via Naver Pay\n* `revolut_pay` - Payments made via Revolut Pay\n* `cash_app_pay` - Payments made via Cash App Pay\n* `twint` - Payments made via Twint\n* `go_pay` - Payments made via Go Pay\n* `grab_pay` - Payments made via Grab Pay\n* `pay_co` - Payments made via Pay Co\n* `after_pay` - Payments made via After pay\n* `swish` - Payments made via Swish\n* `payme` - Payments made via PayMe\n* `pix` - Payments made via Pix\n* `klarna` - Payments made via Klarna\n* `alipay_hk` - Payments made via Alipay HK\n* `paypay` - Payments made via PayPay\n* `gcash` - Payments made via GCash\n* `south_korean_cards` - Payments made via South Korean Cards\n* `paynow` - Payments made via PayNow\n* `bizum` - Payments made via Bizum\n* `promptpay` - Payments made via PromptPay\n* `dana` - Payments made via Dana\n* `touch_n_go` - Payments made via Touch 'n Go\n* `tamara` - Payments made via Tamara\n* `qpay` - Payments made via Qpay\n* `ovo` - Payments made via OVO.\n* `momo` - Payments made via MoMo.\n* `mercado_pago` - Payments made via Mercado Pago.\n* `nequi` - Payments made via Nequi.\n* `nupay` - Payments made via NuPay.\n* `picpay` - Payments made via PicPay.\n* `thai_qr` - Payments made via Thai QR.\n* `blik` - Payments made via BLIK.\n* `fpx` - Payments made via FPX.\n* `wero` - Payments made via Wero.\n* `p24` - Payments made via Przelewy24 (P24).\n* `affirm_pay` - Payments made via Affirm Pay.\n* `rakuten_pay` - Payments made via Rakuten Pay.\n",
                ),
                v.metadata({ examples: [null] }),
              ),
            }),
          ),
          v.metadata({ examples: ['card'], deprecated: false }),
        ),
      ),
      status: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
          v.partial(
            v.object({
              is: v.pipe(
                v.picklist(['valid', 'expiring', 'expired', 'invalid', 'pending_verification']),
                v.description(
                  "* `valid` - A payment source that is valid and active.\n* `expiring` - A payment source that is expiring (like card's status based on its expiry date).\n* `expired` - A payment source that has expired\n* `invalid` - The billing agreement cannot be used. It might become valid again either automatically or due to  customer action.\n* `pending_verification` - The payment source needs to be verified",
                ),
                v.metadata({ examples: [null] }),
              ),
              is_not: v.pipe(
                v.picklist(['valid', 'expiring', 'expired', 'invalid', 'pending_verification']),
                v.description(
                  "* `valid` - A payment source that is valid and active.\n* `expiring` - A payment source that is expiring (like card's status based on its expiry date).\n* `expired` - A payment source that has expired\n* `invalid` - The billing agreement cannot be used. It might become valid again either automatically or due to  customer action.\n* `pending_verification` - The payment source needs to be verified",
                ),
                v.metadata({ examples: [null] }),
              ),
              in: v.pipe(
                v.picklist(['valid', 'expiring', 'expired', 'invalid', 'pending_verification']),
                v.description(
                  "* `valid` - A payment source that is valid and active.\n* `expiring` - A payment source that is expiring (like card's status based on its expiry date).\n* `expired` - A payment source that has expired\n* `invalid` - The billing agreement cannot be used. It might become valid again either automatically or due to  customer action.\n* `pending_verification` - The payment source needs to be verified",
                ),
                v.metadata({ examples: [null] }),
              ),
              not_in: v.pipe(
                v.picklist(['valid', 'expiring', 'expired', 'invalid', 'pending_verification']),
                v.description(
                  "* `valid` - A payment source that is valid and active.\n* `expiring` - A payment source that is expiring (like card's status based on its expiry date).\n* `expired` - A payment source that has expired\n* `invalid` - The billing agreement cannot be used. It might become valid again either automatically or due to  customer action.\n* `pending_verification` - The payment source needs to be verified",
                ),
                v.metadata({ examples: [null] }),
              ),
            }),
          ),
          v.metadata({ examples: ['valid'], deprecated: false }),
        ),
      ),
      updated_at: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
          v.partial(
            v.object({
              after: v.pipe(
                v.pipe(v.string(), v.regex(/^\d{10}$/)),
                v.metadata({ examples: [null] }),
              ),
              before: v.pipe(
                v.pipe(v.string(), v.regex(/^\d{10}$/)),
                v.metadata({ examples: [null] }),
              ),
              on: v.pipe(v.pipe(v.string(), v.regex(/^\d{10}$/)), v.metadata({ examples: [null] })),
              between: v.pipe(
                v.pipe(v.string(), v.regex(/^\[\d{10},\d{10}\]$/)),
                v.metadata({ examples: [null] }),
              ),
            }),
          ),
          v.metadata({ examples: ['1435054328'], deprecated: false }),
        ),
      ),
      created_at: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
          v.partial(
            v.object({
              after: v.pipe(
                v.pipe(v.string(), v.regex(/^\d{10}$/)),
                v.metadata({ examples: [null] }),
              ),
              before: v.pipe(
                v.pipe(v.string(), v.regex(/^\d{10}$/)),
                v.metadata({ examples: [null] }),
              ),
              on: v.pipe(v.pipe(v.string(), v.regex(/^\d{10}$/)), v.metadata({ examples: [null] })),
              between: v.pipe(
                v.pipe(v.string(), v.regex(/^\[\d{10},\d{10}\]$/)),
                v.metadata({ examples: [null] }),
              ),
            }),
          ),
          v.metadata({ examples: ['1435054328'], deprecated: false }),
        ),
      ),
      sort_by: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
          v.partial(
            v.looseObject({
              asc: v.pipe(
                v.picklist(['created_at', 'updated_at']),
                v.metadata({ examples: [null] }),
              ),
              desc: v.pipe(
                v.picklist(['created_at', 'updated_at']),
                v.metadata({ examples: [null] }),
              ),
            }),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
  )
  .output(
    v.pipe(
      v.object({
        list: v.pipe(
          v.array(
            v.pipe(
              v.object({
                payment_source: v.pipe(
                  PaymentSourceSchema,
                  v.description('Resource object representing payment_source'),
                ),
              }),
              v.metadata({ examples: [null] }),
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
        next_offset: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(1000)),
            v.description(
              'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPaymentSourcesCustPaymentSourceIdExportPaymentSource = os
  .route({
    method: 'POST',
    path: '/payment_sources/{cust-payment-source-id}/export_payment_source',
    tags: ['payment_sources'],
    summary: 'Export payment source',
    description:
      "Copies this payment source information to the gateway specified in the API.\n\nThis is useful if you want to port your customer's card details into another gateway.  \nThis operation does not support copying of cards from Stripe and Braintree gateways. If you need help using this API, contact [Chargebee Support](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support).\n",
  })
  .input(v.object({ 'cust-payment-source-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        third_party_payment_method: v.pipe(
          ThirdPartyPaymentMethodSchema,
          v.description('Resource object representing third_party_payment_method\n'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPaymentSourcesCreateUsingPaymentIntent = os
  .route({
    method: 'POST',
    path: '/payment_sources/create_using_payment_intent',
    tags: ['payment_sources'],
    summary: 'Create using payment intent',
    description:
      'Used to attach the card to the customer after 3DS completion. [Learn more](/docs/api/3ds_card_payments)\non the 3DS implementation via Chargebee APIs.\n',
  })
  .output(
    v.pipe(
      v.object({
        customer: v.pipe(CustomerSchema, v.description('Resource object representing customer\n')),
        payment_source: v.pipe(
          PaymentSourceSchema,
          v.description('Resource object representing payment_source\n'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPaymentSourcesCustPaymentSourceId = os
  .route({
    method: 'GET',
    path: '/payment_sources/{cust-payment-source-id}',
    tags: ['payment_sources'],
    summary: 'Retrieve a payment source',
    description: 'Retrieves the payment source identified by the unique identifier.\n',
  })
  .input(v.object({ 'cust-payment-source-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        payment_source: v.pipe(
          PaymentSourceSchema,
          v.description('Resource object representing payment_source\n'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPaymentSourcesCreateVoucherPaymentSource = os
  .route({
    method: 'POST',
    path: '/payment_sources/create_voucher_payment_source',
    tags: ['payment_sources'],
    summary: 'Create a voucher payment method',
    description: 'Create a voucher payment method for the payment source.\n',
  })
  .output(
    v.pipe(
      v.object({
        customer: v.pipe(CustomerSchema, v.description('Resource object representing customer\n')),
        payment_source: v.pipe(
          PaymentSourceSchema,
          v.description('Resource object representing payment_source\n'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPaymentSourcesCreateUsingTempToken = os
  .route({
    method: 'POST',
    path: '/payment_sources/create_using_temp_token',
    tags: ['payment_sources'],
    summary: 'Create using gateway temporary token',
    description:
      'This API offers an alternative way to create a payment source using a single-use gateway temporary token, which is generally provided by your payment gateway. In the case of Stripe, this temporary token is generated according to the instruction detailed in [Stripe documentation](https://stripe.com/docs/api/tokens/create_card).  \nStoring card after successful 3DS completion is not supported in this API. Use [create using Payment Intent API](/docs/api/payment_sources/create-using-payment-intent)\nunder Payment source to store the card after successful 3DS flow completion.\n',
  })
  .output(
    v.pipe(
      v.object({
        customer: v.pipe(CustomerSchema, v.description('Resource object representing customer\n')),
        payment_source: v.pipe(
          PaymentSourceSchema,
          v.description('Resource object representing payment_source\n'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPaymentSourcesCustPaymentSourceIdUpdateCard = os
  .route({
    method: 'POST',
    path: '/payment_sources/{cust-payment-source-id}/update_card',
    tags: ['payment_sources'],
    summary: 'Update a card payment source',
    description:
      'Merchants look to update card details when:\n\n* The billing address of a customer has changed. In such a case, modify the billing address in the Chargebee and the payment gateway.\n* The expiration date of the card has been extended by the bank. (This usually happens when the date of card expiry is in near future).\n\nMultiple parameters such as address, expiry date, month, and so on, can be updated through this API.\n\nYou can also pass `network_transaction_reference` to store or replace the original network transaction identifier on the payment source. When it is sent with other card fields, Chargebee calls the gateway first and persists the identifier only after a successful update. When it is the only parameter in the request, Chargebee updates it locally, does not call the gateway, and does not apply the gateway-support restriction in the note below.\n\nMeta data can also be added additionally(supported in Stripe only). Metadata is a JSON object. It is used to store additional information about customers.\n\nIn **Stripe** and **Braintree** payment gateways, changes in card details are auto-updated. This feature can also be used for other payment gateways in which auto-update is not enabled or is not supported by Chargebee.  \n**Note**\n: This endpoint supports Chargebee Test Gateway, [Stripe](https://www.chargebee.com/docs/2.0/stripe.html)\n, [Braintree](https://www.chargebee.com/docs/2.0/braintree.html)\n, [Authorize.net](https://www.chargebee.com/docs/2.0/authorize-index.html)\n, [Worldpay US eCom](https://www.chargebee.com/docs/2.0/vantiv_worldpay.html)\n, and [WorldPay Direct Integration](https://www.chargebee.com/docs/2.0/worldpay-direct.html)\n. For all other gateways, your customers must re-enter the full [card details](/docs/api/payment_sources/update-a-card-payment-source#card_first_name)\nto update existing card details. For example, consider a customer not using the gateways mentioned above and wants to update the [card\\[billing_addr1\\]](/docs/api/payment_sources/update-a-card-payment-source#card_billing_addr1)\nparameter. In such a case, the customer must re-enter the value of all the parameters present in the [card](/docs/api/payment_sources/update-a-card-payment-source#card_first_name)\nobject.\n',
  })
  .input(v.object({ 'cust-payment-source-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        customer: v.pipe(CustomerSchema, v.description('Resource object representing customer\n')),
        payment_source: v.pipe(
          PaymentSourceSchema,
          v.description('Resource object representing payment_source\n'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPaymentSourcesCustPaymentSourceIdSwitchGatewayAccount = os
  .route({
    method: 'POST',
    path: '/payment_sources/{cust-payment-source-id}/switch_gateway_account',
    tags: ['payment_sources'],
    summary: 'Switch gateway account',
    description:
      'Moves a card payment source from one gateway account to another.\n\nUse this operation to migrate payment methods between gateway accounts, such as when:\n\n* consolidating gateway accounts\n* switching from Spreedly to direct gateway integration\n* aligning payment sources with regional/business unit gateway configurations\n\n#### Supported gateways\n\nSee the **Use Cases** section for the list of supported source-destination gateway combinations.  \n\n#### Impact on `reference_id`\n\nThis operation updates the [`reference_id`](/docs/api/payment_sources/payment_source-object#reference_id) attribute of the payment source. In case you are using this value for any downstream system integrations, you will need to update the `reference_id` for the payment source in the downstream system to the new value.  \n\n### Prerequisites \\& Constraints\n\n* The [`payment_source.type`](/docs/api/payment_sources/payment_source-object#type) must be `card`.\n* The destination payment gateway account must be active and not [archived](https://www.chargebee.com/docs/payments/2.0/kb/billing/archiving-gateways).  \n\n### Impacts\n\n**Payment source**  \n* The following attributes are updated:\n* [`gateway_account_id`](/docs/api/payment_sources/payment_source-object#gateway_account_id)\n* [`gateway`](/docs/api/payment_sources/payment_source-object#gateway)\n* [`reference_id`](/docs/api/payment_sources/payment_source-object#reference_id)\n* The role ([primary](/docs/api/customers/customer-object#primary_payment_source_id) or [backup](/docs/api/customers/customer-object#backup_payment_source_id)) of the payment source is not changed.  \n\n### Use Cases\n\n#### Supported source-destination gateway combinations\n\nThe API supports only the following source-destination gateway combinations:  \n\n|                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          Source                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |                                                                                                                                                                                                                                                                                                                                      Destination                                                                                                                                                                                                                                                                                                                                      |\n|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|\n| Any of the gateways via Spreedly. These include [Authorize.net](https://www.chargebee.com/docs/payments/2.0/payment-gateways-and-configuration/authorize), [Bambora](https://www.chargebee.com/docs/payments/2.0/payment-gateways-and-configuration/bambora), [BlueSnap](https://www.chargebee.com/docs/payments/2.0/payment-gateways-and-configuration/bluesnap-spreedly), [Moneris](https://www.chargebee.com/docs/payments/2.0/payment-gateways-and-configuration/moneris), [Orbital (Chase Paymentech)](https://www.chargebee.com/docs/payments/2.0/payment-gateways-and-configuration/orbital), [Paymill](https://www.chargebee.com/docs/payments/2.0/payment-gateways-and-configuration/paymill), [PayPal Payments Pro](https://www.chargebee.com/docs/payments/2.0/payment-gateways-and-configuration/paypal_payments_pro), [PayPal Payflow Pro](https://www.chargebee.com/docs/payments/2.0/payment-gateways-and-configuration/paypal_payflow_pro), [SagePay](https://www.chargebee.com/docs/payments/2.0/payment-gateways-and-configuration/sagepay), [Worldline Online Payments](https://www.chargebee.com/docs/payments/2.0/payment-gateways-and-configuration/ingenico), [Worldpay](https://www.chargebee.com/docs/payments/2.0/payment-gateways-and-configuration/worldpay). | * Any of the gateways via Spreedly. OR * Any of the following gateways: [Stripe](https://www.chargebee.com/docs/payments/2.0/payment-gateways-and-configuration/stripe), [Authorize.net (direct integration)](https://www.chargebee.com/docs/payments/2.0/payment-gateways-and-configuration/authorize-direct), [Braintree](https://www.chargebee.com/docs/payments/2.0/payment-gateways-and-configuration/braintree), [BlueSnap (direct integration)](https://www.chargebee.com/docs/payments/2.0/payment-gateways-and-configuration/bluesnap), and [Worldpay (direct integration)](https://www.chargebee.com/docs/payments/2.0/payment-gateways-and-configuration/worldpay-direct). |\n| [PayPal Express Checkout](https://www.chargebee.com/docs/payments/2.0/payment-gateways-and-configuration/paypal_express_checkout)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | [PayPal Commerce](https://www.chargebee.com/docs/payments/1.0/payment-gateways-and-configuration/paypal-commerce)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |\n\n',
  })
  .input(v.object({ 'cust-payment-source-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        customer: v.pipe(CustomerSchema, v.description('Resource object representing customer\n')),
        payment_source: v.pipe(
          PaymentSourceSchema,
          v.description('Resource object representing payment_source\n'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPaymentSourcesCreateUsingToken = os
  .route({
    method: 'POST',
    path: '/payment_sources/create_using_token',
    tags: ['payment_sources'],
    summary: 'Create using Chargebee token',
    description:
      'Storing card after successful 3DS completion is not supported in this API. Use [create using Payment Intent API](/docs/api/payment_sources/create-using-payment-intent)\nunder Payment source to store the card after successful 3DS flow completion.\n',
  })
  .output(
    v.pipe(
      v.object({
        customer: v.pipe(CustomerSchema, v.description('Resource object representing customer\n')),
        payment_source: v.pipe(
          PaymentSourceSchema,
          v.description('Resource object representing payment_source\n'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPaymentSourcesCustPaymentSourceIdDeleteLocal = os
  .route({
    method: 'POST',
    path: '/payment_sources/{cust-payment-source-id}/delete_local',
    tags: ['payment_sources'],
    summary: 'Local delete a payment source',
    description:
      "Delete a **payment source** reference from a Chargebee customer without deleting or altering payment source data stored at the payment gateway.  \n\n### Impacts\n\n**Payment Source**  \nSets `deleted` = `true` on the specified `payment_source` and detaches it from the customer. The payment source is no longer accessible through the API or the UI.  \n**Customer**  \nIf the deleted `payment_source` is the customer's only payment method and [`auto_collection`](/docs/api/customers/customer-object#auto_collection) is `on`, [automatic payment collection](https://www.chargebee.com/docs/billing/2.0/customers/customers#auto-collection-status) for future invoices fails.\n\nIf the deleted payment source was the [primary](/docs/api/customers/customer-object#primary_payment_source_id) payment method for the customer, and a [backup](/docs/api/customers/customer-object#backup_payment_source_id) exists, Chargebee promotes the backup to primary.\n\nIf no backup is set but other `payment_source` objects exist for the [customer](/docs/api/payment_sources/payment_source-object#customer_id), Chargebee promotes one of them to primary.  \n**Subscription**  \nWhen you delete a payment source [linked](/docs/api/subscriptions/subscription-object#payment_source_id) to an active [subscription](/docs/api/subscriptions), Chargebee immediately clears the `payment_source_id` on that subscription. Future charges use the customer's `primary_payment_source_id`.  \n\n#### Related APIs\n\n[Delete a payment source](/docs/api/payment_sources?prod_cat_ver=2#delete_a_payment_source)[List payment sources](/docs/api/payment_sources?prod_cat_ver=2#list_payment_sources)\n",
  })
  .input(v.object({ 'cust-payment-source-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        customer: v.pipe(CustomerSchema, v.description('Resource object representing customer\n')),
        payment_source: v.pipe(
          PaymentSourceSchema,
          v.description('Resource object representing payment_source\n'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPaymentSourcesCreateBankAccount = os
  .route({
    method: 'POST',
    path: '/payment_sources/create_bank_account',
    tags: ['payment_sources'],
    summary: 'Create a bank account payment source',
    description:
      'This API adds a Direct Debit payment source for a customer. The bank account details collected from your customer are passed as input to this API.\n\n#### [Automated Clearing House (ACH) Network](https://www.chargebee.com/docs/direct-debit-payments.html#direct-debit-payments-in-the-united-states)\n\nACH is an electronic network for passing financial transactions in the US. Chargebee currently supports ACH via [Stripe](https://www.chargebee.com/docs/ach-payments-stripe.html) , [Authorize.Net](https://www.chargebee.com/docs/ach-payments-authorize_net.html), and [GoCardless](https://www.chargebee.com/docs/2.0/gocardless.html).  \n**Note:**\n\n* For ACH via Stripe, it is mandatory to pass [user details](/docs/api/advanced-features) such as IP address(`chargebee-request-origin-ip`) and the device information(`chargebee-request-origin-device`).\n\n##### Bank account verification\n\nOnce the bank account has been added, it needs to be verified.\n\n* For Stripe, perform this verification using the [Verify bank account payment source API](/docs/api/payment_sources/verify-bank-account-payment-source).\n* For [Authorize.net](https://www.authorize.net/), the verification is done by them in 2-3 days after the account is added. No intervention is needed from your side or your customer.\n\n#### Single Euro Payment Area (SEPA)\n\nSEPA is an initiative that integrates bank transfer payments denominated in euro. It is supported via [GoCardless](https://www.chargebee.com/docs/gocardless.html), [Stripe](https://www.chargebee.com/docs/sepa-stripe.html) and [Adyen](https://www.chargebee.com/docs/adyen-sepa.html).  \n**Note:**\n\n* For SEPA via Stripe, it is mandatory to pass [user details](/docs/api/advanced-features) such as IP address and device information.\n* For GoCardless, [local bank details](https://developer.gocardless.com/api-reference/#appendix-local-bank-details) can be passed instead of IBAN.\n\n#### Bacs Payment Schemes Limited (BACS) and Bg Autogiro\n\nBacs is an organization that manages the Direct Debit and Direct Credit payment methods in the UK. Bg Autogiro is a Direct Debit scheme for krona denominated payments in Sweden. Both Bacs and Bg Autogiro are supported via [GoCardless](https://www.chargebee.com/docs/gocardless.html).  \n**Note:**\n\n* For BACS via Stripe, it is mandatory to pass [user details](/docs/api/advanced-features) such as IP address(`chargebee-request-origin-ip`) and the device information(`chargebee-request-origin-device`).\n\n#### Bulk Electronic Clearing System (BECS) and Pre-Authorized Debit (PAD)\n\nBECS is an automated payment method for Direct Debit in Australia and New Zealand while PAD does the same for Canada. [GoCardless](https://www.chargebee.com/docs/gocardless.html) supports both.\n\nFor Direct Debit, the customer needs to accept a mandate that allows the merchant to debit their bank account. This agreement PDF can be obtained using the [Retrieve direct debit agreement PDF API](/docs/api/hosted_pages/retrieve-direct-debit-agreement-pdf).\n\nIf the customer has already reached the payment source limit allowed for the site, pass `replace_primary_payment_source` as `true`. Alternatively, [delete](/docs/api/payment_sources/delete-a-payment-source) one of the payment sources first and then add the bank account payment source for the customer.  \n**Note:**\n\n* For BECS via Stripe, it is mandatory to pass [user details](/docs/api/advanced-features) such as IP address(`chargebee-request-origin-ip`) and the device information(`chargebee-request-origin-device`).\n',
  })
  .output(
    v.pipe(
      v.object({
        customer: v.pipe(CustomerSchema, v.description('Resource object representing customer\n')),
        payment_source: v.pipe(
          PaymentSourceSchema,
          v.description('Resource object representing payment_source\n'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPaymentSourcesCustPaymentSourceIdUpdateBankAccount = os
  .route({
    method: 'POST',
    path: '/payment_sources/{cust-payment-source-id}/update_bank_account',
    tags: ['payment_sources'],
    summary: 'Update a bank account payment source',
    description:
      'This API is used to update the payment source details of a customer. Information related to bank account payment source such as email, first name, and last name can be updated.\n\n* For GoCardless, Chargebee supports (ACH,BACS,SEPA,AUTOGIRO,BECS,BECS_NZ,PAD).\n* For Stripe, Chargebee only supports SEPA.\n\nThe API is only supported for the `payment_method` of type `direct_debit`.\n',
  })
  .input(v.object({ 'cust-payment-source-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        customer: v.pipe(CustomerSchema, v.description('Resource object representing customer\n')),
        payment_source: v.pipe(
          PaymentSourceSchema,
          v.description('Resource object representing payment_source\n'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
