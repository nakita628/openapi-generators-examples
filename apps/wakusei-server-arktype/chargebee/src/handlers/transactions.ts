import { os } from '@orpc/server'
import { type } from 'arktype'
import { TransactionSchema } from '../components'

export const getTransactions = os
  .route({
    method: 'GET',
    path: '/transactions',
    tags: ['transactions'],
    summary: 'List transactions',
    description:
      'Lists all the transactions.  \n**Note:**\n\nFor better query performance, we recommend using a `date` filter (for example, `date[after]` or `date[between]`) when listing transactions. If you are already filtering by `updated_at`, you do not need to also filter by `date`.\n',
  })
  .input(
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'offset?': type('string').narrow(
        (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
      ),
      'include_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'id?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        },
        type({
          'is?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'is_not?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'starts_with?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'in?': type('string').and(/^\[(.*)(,.*)*\]$/),
          'not_in?': type('string').and(/^\[(.*)(,.*)*\]$/),
        }),
      ),
      'customer_id?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        },
        type({
          'is?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'is_not?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'starts_with?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'is_present?': "'true' | 'false'",
          'in?': type('string').and(/^\[(.*)(,.*)*\]$/),
          'not_in?': type('string').and(/^\[(.*)(,.*)*\]$/),
        }),
      ),
      'subscription_id?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        },
        type({
          'is?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'is_not?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'starts_with?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'is_present?': "'true' | 'false'",
          'in?': type('string').and(/^\[(.*)(,.*)*\]$/),
          'not_in?': type('string').and(/^\[(.*)(,.*)*\]$/),
        }),
      ),
      'payment_source_id?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        },
        type({
          'is?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'is_not?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'starts_with?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'is_present?': "'true' | 'false'",
          'in?': type('string').and(/^\[(.*)(,.*)*\]$/),
          'not_in?': type('string').and(/^\[(.*)(,.*)*\]$/),
        }),
      ),
      'payment_method?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        },
        type({
          'is?': type
            .enumerated(
              'card',
              'cash',
              'check',
              'chargeback',
              'bank_transfer',
              'amazon_payments',
              'paypal_express_checkout',
              'direct_debit',
              'alipay',
              'unionpay',
              'apple_pay',
              'wechat_pay',
              'ach_credit',
              'sepa_credit',
              'ideal',
              'google_pay',
              'sofort',
              'bancontact',
              'giropay',
              'dotpay',
              'other',
              'upi',
              'netbanking_emandates',
              'custom',
              'boleto',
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
              'pix',
              'twint',
              'go_pay',
              'grab_pay',
              'pay_co',
              'after_pay',
              'swish',
              'payme',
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
            )
            .describe(
              "* `card` - Card\n* `cash` - Cash\n* `check` - Check\n* `chargeback` - Only applicable for a transaction of [type](transactions#transaction_type) = `refund`. This value is set by Chargebee when an automated [chargeback](https://www.chargebee.com/docs/chargeback.html#chargeback-process) occurs. You can also set this explicitly when [recording a refund](transactions#record_an_offline_refund).\n* `bank_transfer` - Bank Transfer\n* `amazon_payments` - Amazon Payments\n* `paypal_express_checkout` - Paypal Express Checkout\n* `direct_debit` - Direct Debit\n* `alipay` - Alipay\n* `unionpay` - Unionpay\n* `apple_pay` - Apple Pay\n* `wechat_pay` - WeChat Pay\n* `ach_credit` - ACH Credit\n* `sepa_credit` - SEPA Credit\n* `ideal` - IDEAL\n* `google_pay` - Google Pay\n* `sofort` - Sofort\n* `bancontact` - Bancontact\n* `giropay` - giropay\n* `dotpay` - Dotpay\n* `other` - Payment Methods other than the above types\n* `app_store` - **(Deprecated)** App Store\n* `upi` - upi\n* `netbanking_emandates` - netbanking_emandates\n* `play_store` - **(Deprecated)** Play Store\n* `custom` - Custom\n* `boleto` - boleto\n* `venmo` - Venmo\n* `pay_to` - PayTo\n* `faster_payments` - Faster Payments\n* `sepa_instant_transfer` - Sepa Instant Transfer\n* `automated_bank_transfer` - Automated Bank Transfer\n* `klarna_pay_now` - Klarna Pay Now\n* `online_banking_poland` - Online Banking Poland\n* `payconiq_by_bancontact` - Payconiq by Bancontact\n* `electronic_payment_standard` - Payments made via Electronic Payment Standard.\n* `kbc_payment_button` - Payments made via KBC Payment Button.\n* `pay_by_bank` - Payments made via Pay By Bank.\n* `trustly` - Payments made via Trustly.\n* `stablecoin` - Stablecoin\n* `kakao_pay` - Kakao Pay\n* `naver_pay` - Naver Pay\n* `revolut_pay` - Revolut Pay\n* `cash_app_pay` - Cash App Pay\n* `pix` - Payments made via Pix\n* `twint` - Twint\n* `go_pay` - Go Pay\n* `grab_pay` - Grab Pay\n* `pay_co` - Pay Co\n* `after_pay` - After Pay\n* `swish` - Swish\n* `payme` - PayMe\n* `klarna` - Payments made via Klarna\n* `alipay_hk` - Alipay HK\n* `paypay` - PayPay\n* `gcash` - GCash\n* `south_korean_cards` - Payments made via South Korean Cards\n* `paynow` - Payments made via PayNow\n* `bizum` - Payments made via Bizum\n* `promptpay` - Payments made via PromptPay\n* `dana` - Dana\n* `touch_n_go` - Touch 'n Go\n* `tamara` - Tamara\n* `qpay` - Qpay\n* `ovo` - OVO\n* `momo` - MoMo\n* `mercado_pago` - Mercado Pago\n* `nequi` - Nequi\n* `nupay` - NuPay\n* `picpay` - PicPay\n* `thai_qr` - Thai QR\n* `blik` - BLIK\n* `fpx` - FPX\n* `wero` - Wero\n* `p24` - Przelewy24 (P24)\n* `affirm_pay` - Affirm Pay\n* `rakuten_pay` - Rakuten Pay\n",
            ),
          'is_not?': type
            .enumerated(
              'card',
              'cash',
              'check',
              'chargeback',
              'bank_transfer',
              'amazon_payments',
              'paypal_express_checkout',
              'direct_debit',
              'alipay',
              'unionpay',
              'apple_pay',
              'wechat_pay',
              'ach_credit',
              'sepa_credit',
              'ideal',
              'google_pay',
              'sofort',
              'bancontact',
              'giropay',
              'dotpay',
              'other',
              'upi',
              'netbanking_emandates',
              'custom',
              'boleto',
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
              'pix',
              'twint',
              'go_pay',
              'grab_pay',
              'pay_co',
              'after_pay',
              'swish',
              'payme',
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
            )
            .describe(
              "* `card` - Card\n* `cash` - Cash\n* `check` - Check\n* `chargeback` - Only applicable for a transaction of [type](transactions#transaction_type) = `refund`. This value is set by Chargebee when an automated [chargeback](https://www.chargebee.com/docs/chargeback.html#chargeback-process) occurs. You can also set this explicitly when [recording a refund](transactions#record_an_offline_refund).\n* `bank_transfer` - Bank Transfer\n* `amazon_payments` - Amazon Payments\n* `paypal_express_checkout` - Paypal Express Checkout\n* `direct_debit` - Direct Debit\n* `alipay` - Alipay\n* `unionpay` - Unionpay\n* `apple_pay` - Apple Pay\n* `wechat_pay` - WeChat Pay\n* `ach_credit` - ACH Credit\n* `sepa_credit` - SEPA Credit\n* `ideal` - IDEAL\n* `google_pay` - Google Pay\n* `sofort` - Sofort\n* `bancontact` - Bancontact\n* `giropay` - giropay\n* `dotpay` - Dotpay\n* `other` - Payment Methods other than the above types\n* `app_store` - **(Deprecated)** App Store\n* `upi` - upi\n* `netbanking_emandates` - netbanking_emandates\n* `play_store` - **(Deprecated)** Play Store\n* `custom` - Custom\n* `boleto` - boleto\n* `venmo` - Venmo\n* `pay_to` - PayTo\n* `faster_payments` - Faster Payments\n* `sepa_instant_transfer` - Sepa Instant Transfer\n* `automated_bank_transfer` - Automated Bank Transfer\n* `klarna_pay_now` - Klarna Pay Now\n* `online_banking_poland` - Online Banking Poland\n* `payconiq_by_bancontact` - Payconiq by Bancontact\n* `electronic_payment_standard` - Payments made via Electronic Payment Standard.\n* `kbc_payment_button` - Payments made via KBC Payment Button.\n* `pay_by_bank` - Payments made via Pay By Bank.\n* `trustly` - Payments made via Trustly.\n* `stablecoin` - Stablecoin\n* `kakao_pay` - Kakao Pay\n* `naver_pay` - Naver Pay\n* `revolut_pay` - Revolut Pay\n* `cash_app_pay` - Cash App Pay\n* `pix` - Payments made via Pix\n* `twint` - Twint\n* `go_pay` - Go Pay\n* `grab_pay` - Grab Pay\n* `pay_co` - Pay Co\n* `after_pay` - After Pay\n* `swish` - Swish\n* `payme` - PayMe\n* `klarna` - Payments made via Klarna\n* `alipay_hk` - Alipay HK\n* `paypay` - PayPay\n* `gcash` - GCash\n* `south_korean_cards` - Payments made via South Korean Cards\n* `paynow` - Payments made via PayNow\n* `bizum` - Payments made via Bizum\n* `promptpay` - Payments made via PromptPay\n* `dana` - Dana\n* `touch_n_go` - Touch 'n Go\n* `tamara` - Tamara\n* `qpay` - Qpay\n* `ovo` - OVO\n* `momo` - MoMo\n* `mercado_pago` - Mercado Pago\n* `nequi` - Nequi\n* `nupay` - NuPay\n* `picpay` - PicPay\n* `thai_qr` - Thai QR\n* `blik` - BLIK\n* `fpx` - FPX\n* `wero` - Wero\n* `p24` - Przelewy24 (P24)\n* `affirm_pay` - Affirm Pay\n* `rakuten_pay` - Rakuten Pay\n",
            ),
          'in?': type
            .enumerated(
              'card',
              'cash',
              'check',
              'chargeback',
              'bank_transfer',
              'amazon_payments',
              'paypal_express_checkout',
              'direct_debit',
              'alipay',
              'unionpay',
              'apple_pay',
              'wechat_pay',
              'ach_credit',
              'sepa_credit',
              'ideal',
              'google_pay',
              'sofort',
              'bancontact',
              'giropay',
              'dotpay',
              'other',
              'upi',
              'netbanking_emandates',
              'custom',
              'boleto',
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
              'pix',
              'twint',
              'go_pay',
              'grab_pay',
              'pay_co',
              'after_pay',
              'swish',
              'payme',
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
            )
            .describe(
              "* `card` - Card\n* `cash` - Cash\n* `check` - Check\n* `chargeback` - Only applicable for a transaction of [type](transactions#transaction_type) = `refund`. This value is set by Chargebee when an automated [chargeback](https://www.chargebee.com/docs/chargeback.html#chargeback-process) occurs. You can also set this explicitly when [recording a refund](transactions#record_an_offline_refund).\n* `bank_transfer` - Bank Transfer\n* `amazon_payments` - Amazon Payments\n* `paypal_express_checkout` - Paypal Express Checkout\n* `direct_debit` - Direct Debit\n* `alipay` - Alipay\n* `unionpay` - Unionpay\n* `apple_pay` - Apple Pay\n* `wechat_pay` - WeChat Pay\n* `ach_credit` - ACH Credit\n* `sepa_credit` - SEPA Credit\n* `ideal` - IDEAL\n* `google_pay` - Google Pay\n* `sofort` - Sofort\n* `bancontact` - Bancontact\n* `giropay` - giropay\n* `dotpay` - Dotpay\n* `other` - Payment Methods other than the above types\n* `app_store` - **(Deprecated)** App Store\n* `upi` - upi\n* `netbanking_emandates` - netbanking_emandates\n* `play_store` - **(Deprecated)** Play Store\n* `custom` - Custom\n* `boleto` - boleto\n* `venmo` - Venmo\n* `pay_to` - PayTo\n* `faster_payments` - Faster Payments\n* `sepa_instant_transfer` - Sepa Instant Transfer\n* `automated_bank_transfer` - Automated Bank Transfer\n* `klarna_pay_now` - Klarna Pay Now\n* `online_banking_poland` - Online Banking Poland\n* `payconiq_by_bancontact` - Payconiq by Bancontact\n* `electronic_payment_standard` - Payments made via Electronic Payment Standard.\n* `kbc_payment_button` - Payments made via KBC Payment Button.\n* `pay_by_bank` - Payments made via Pay By Bank.\n* `trustly` - Payments made via Trustly.\n* `stablecoin` - Stablecoin\n* `kakao_pay` - Kakao Pay\n* `naver_pay` - Naver Pay\n* `revolut_pay` - Revolut Pay\n* `cash_app_pay` - Cash App Pay\n* `pix` - Payments made via Pix\n* `twint` - Twint\n* `go_pay` - Go Pay\n* `grab_pay` - Grab Pay\n* `pay_co` - Pay Co\n* `after_pay` - After Pay\n* `swish` - Swish\n* `payme` - PayMe\n* `klarna` - Payments made via Klarna\n* `alipay_hk` - Alipay HK\n* `paypay` - PayPay\n* `gcash` - GCash\n* `south_korean_cards` - Payments made via South Korean Cards\n* `paynow` - Payments made via PayNow\n* `bizum` - Payments made via Bizum\n* `promptpay` - Payments made via PromptPay\n* `dana` - Dana\n* `touch_n_go` - Touch 'n Go\n* `tamara` - Tamara\n* `qpay` - Qpay\n* `ovo` - OVO\n* `momo` - MoMo\n* `mercado_pago` - Mercado Pago\n* `nequi` - Nequi\n* `nupay` - NuPay\n* `picpay` - PicPay\n* `thai_qr` - Thai QR\n* `blik` - BLIK\n* `fpx` - FPX\n* `wero` - Wero\n* `p24` - Przelewy24 (P24)\n* `affirm_pay` - Affirm Pay\n* `rakuten_pay` - Rakuten Pay\n",
            ),
          'not_in?': type
            .enumerated(
              'card',
              'cash',
              'check',
              'chargeback',
              'bank_transfer',
              'amazon_payments',
              'paypal_express_checkout',
              'direct_debit',
              'alipay',
              'unionpay',
              'apple_pay',
              'wechat_pay',
              'ach_credit',
              'sepa_credit',
              'ideal',
              'google_pay',
              'sofort',
              'bancontact',
              'giropay',
              'dotpay',
              'other',
              'upi',
              'netbanking_emandates',
              'custom',
              'boleto',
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
              'pix',
              'twint',
              'go_pay',
              'grab_pay',
              'pay_co',
              'after_pay',
              'swish',
              'payme',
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
            )
            .describe(
              "* `card` - Card\n* `cash` - Cash\n* `check` - Check\n* `chargeback` - Only applicable for a transaction of [type](transactions#transaction_type) = `refund`. This value is set by Chargebee when an automated [chargeback](https://www.chargebee.com/docs/chargeback.html#chargeback-process) occurs. You can also set this explicitly when [recording a refund](transactions#record_an_offline_refund).\n* `bank_transfer` - Bank Transfer\n* `amazon_payments` - Amazon Payments\n* `paypal_express_checkout` - Paypal Express Checkout\n* `direct_debit` - Direct Debit\n* `alipay` - Alipay\n* `unionpay` - Unionpay\n* `apple_pay` - Apple Pay\n* `wechat_pay` - WeChat Pay\n* `ach_credit` - ACH Credit\n* `sepa_credit` - SEPA Credit\n* `ideal` - IDEAL\n* `google_pay` - Google Pay\n* `sofort` - Sofort\n* `bancontact` - Bancontact\n* `giropay` - giropay\n* `dotpay` - Dotpay\n* `other` - Payment Methods other than the above types\n* `app_store` - **(Deprecated)** App Store\n* `upi` - upi\n* `netbanking_emandates` - netbanking_emandates\n* `play_store` - **(Deprecated)** Play Store\n* `custom` - Custom\n* `boleto` - boleto\n* `venmo` - Venmo\n* `pay_to` - PayTo\n* `faster_payments` - Faster Payments\n* `sepa_instant_transfer` - Sepa Instant Transfer\n* `automated_bank_transfer` - Automated Bank Transfer\n* `klarna_pay_now` - Klarna Pay Now\n* `online_banking_poland` - Online Banking Poland\n* `payconiq_by_bancontact` - Payconiq by Bancontact\n* `electronic_payment_standard` - Payments made via Electronic Payment Standard.\n* `kbc_payment_button` - Payments made via KBC Payment Button.\n* `pay_by_bank` - Payments made via Pay By Bank.\n* `trustly` - Payments made via Trustly.\n* `stablecoin` - Stablecoin\n* `kakao_pay` - Kakao Pay\n* `naver_pay` - Naver Pay\n* `revolut_pay` - Revolut Pay\n* `cash_app_pay` - Cash App Pay\n* `pix` - Payments made via Pix\n* `twint` - Twint\n* `go_pay` - Go Pay\n* `grab_pay` - Grab Pay\n* `pay_co` - Pay Co\n* `after_pay` - After Pay\n* `swish` - Swish\n* `payme` - PayMe\n* `klarna` - Payments made via Klarna\n* `alipay_hk` - Alipay HK\n* `paypay` - PayPay\n* `gcash` - GCash\n* `south_korean_cards` - Payments made via South Korean Cards\n* `paynow` - Payments made via PayNow\n* `bizum` - Payments made via Bizum\n* `promptpay` - Payments made via PromptPay\n* `dana` - Dana\n* `touch_n_go` - Touch 'n Go\n* `tamara` - Tamara\n* `qpay` - Qpay\n* `ovo` - OVO\n* `momo` - MoMo\n* `mercado_pago` - Mercado Pago\n* `nequi` - Nequi\n* `nupay` - NuPay\n* `picpay` - PicPay\n* `thai_qr` - Thai QR\n* `blik` - BLIK\n* `fpx` - FPX\n* `wero` - Wero\n* `p24` - Przelewy24 (P24)\n* `affirm_pay` - Affirm Pay\n* `rakuten_pay` - Rakuten Pay\n",
            ),
        }),
      ),
      'gateway?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        },
        type({
          'is?': type
            .enumerated(
              'chargebee',
              'chargebee_payments',
              'adyen',
              'stripe',
              'wepay',
              'braintree',
              'authorize_net',
              'paypal_pro',
              'pin',
              'eway',
              'eway_rapid',
              'worldpay',
              'balanced_payments',
              'beanstream',
              'bluepay',
              'elavon',
              'first_data_global',
              'hdfc',
              'migs',
              'nmi',
              'ogone',
              'paymill',
              'paypal_payflow_pro',
              'sage_pay',
              'tco',
              'wirecard',
              'amazon_payments',
              'paypal_express_checkout',
              'gocardless',
              'orbital',
              'moneris_us',
              'moneris',
              'bluesnap',
              'cybersource',
              'vantiv',
              'checkout_com',
              'paypal',
              'ingenico_direct',
              'exact',
              'mollie',
              'quickbooks',
              'razorpay',
              'global_payments',
              'bank_of_america',
              'ecentric',
              'metrics_global',
              'windcave',
              'pay_com',
              'ebanx',
              'dlocal',
              'nuvei',
              'solidgate',
              'paystack',
              'jp_morgan',
              'deutsche_bank',
              'ezidebit',
              'twikey',
              'tempus',
              'moyasar',
              'payway',
              'payu',
              'not_applicable',
            )
            .describe(
              '* `chargebee` - Chargebee test gateway.\n* `chargebee_payments` - Chargebee Pay gateway\n* `adyen` - Adyen is a payment gateway.\n* `stripe` - Stripe is a payment gateway.\n* `wepay` - WePay is a payment gateway.\n* `braintree` - Braintree is a payment gateway.\n* `authorize_net` - Authorize.net is a payment gateway\n* `paypal_pro` - PayPal Pro Account is a payment gateway.\n* `pin` - Pin is a payment gateway\n* `eway` - eWAY Account is a payment gateway.\n* `eway_rapid` - eWAY Rapid is a payment gateway.\n* `worldpay` - WorldPay is a payment gateway\n* `balanced_payments` - Balanced is a payment gateway\n* `beanstream` - Bambora(formerly known as Beanstream) is a payment gateway.\n* `bluepay` - BluePay is a payment gateway.\n* `elavon` - Elavon Virtual Merchant is a payment solution.\n* `first_data_global` - First Data Global Gateway Virtual Terminal Account\n* `hdfc` - HDFC Account is a payment gateway.\n* `migs` - MasterCard Internet Gateway Service payment gateway.\n* `nmi` - NMI is a payment gateway.\n* `ogone` - Ingenico ePayments (formerly known as Ogone) is a payment gateway.\n* `paymill` - PAYMILL is a payment gateway.\n* `paypal_payflow_pro` - PayPal Payflow Pro is a payment gateway.\n* `sage_pay` - Sage Pay is a payment gateway.\n* `tco` - 2Checkout is a payment gateway.\n* `wirecard` - WireCard Account is a payment service provider.\n* `amazon_payments` - Amazon Payments is a payment service provider.\n* `paypal_express_checkout` - PayPal Express Checkout is a payment gateway.\n* `gocardless` - GoCardless is a payment service provider.\n* `orbital` - Chase Paymentech(Orbital) is a payment gateway.\n* `moneris_us` - Moneris USA is a payment gateway.\n* `moneris` - Moneris is a payment gateway.\n* `bluesnap` - BlueSnap is a payment gateway.\n* `cybersource` - CyberSource is a payment gateway.\n* `vantiv` - Vantiv is a payment gateway.\n* `checkout_com` - Checkout.com is a payment gateway.\n* `paypal` - PayPal Commerce is a payment gateway.\n* `ingenico_direct` - Worldline Online Payments is a payment gateway.\n* `exact` - Exact Payments is a payment gateway.\n* `mollie` - Mollie is a payment gateway.\n* `quickbooks` - Intuit QuickBooks Payments gateway\n* `razorpay` - Razorpay is a fast growing payment service provider in India working with all leading banks and support for major local payment methods including Netbanking, UPI etc.\n* `global_payments` - Global Payments is a payment service provider.\n* `bank_of_america` - Bank of America Gateway\n* `ecentric` - Ecentric provides a seamless payment processing service in South Africa specializing on omnichannel capabilities.\n* `metrics_global` - Metrics global is a leading payment service provider providing unified payment services in the US.\n* `windcave` - Windcave provides an end to end payment processing solution in ANZ and other leading global markets.\n* `pay_com` - Pay.com provides payment services focused on simplicity and hassle-free operations for businesses of all sizes.\n* `ebanx` - EBANX is a payment gateway, enabling businesses to accept diverse local payment methods from various countries for increased market reach and conversion.\n* `dlocal` - Dlocal provides payment solutions for global commerce by accepting local payment methods.\n* `nuvei` - Nuvei is a secure and reliable payment processing solution that allows you to accept payments from customers and suitable for various types of businesses.\n* `solidgate` - Solidgate is a secure and reliable payment processing solution that allows you to accept payments from customers and suitable for various types of businesses.\n* `paystack` - Paystack is a payment gateway for businesses in Africa. It enables secure payment acceptance both online and offline.\n* `jp_morgan` - J.P. Morgan Mobility Payment Solutions is a payment gateway that enables you to securely accept and manage digital payments across different `payment_source_type`.\n* `deutsche_bank` - Deutsche Bank is the leading German bank with strong European roots and a global network.\n* `ezidebit` -\n  Ezidebit is a payment gateway integration based in Australia that supports automated direct debit, BPAY, and card payments for businesses.  \n  Ezidebit is in beta.\n* `twikey` - Twikey is a payment gateway that provides automated payment collection and mandate management solutions.\n* `tempus` - Tempus Technologies is a payment gateway and payments technology provider offering secure payment processing with end-to-end encryption (P2PE) and tokenization.\n* `moyasar` - Moyasar is a fully integrated online payment services that makes accepting payments simple and secure\n* `payway` - Payway is a payment gateway that enables secure card and payment acceptance.\n* `payu` - PayU is a payment gateway that enables secure card payment acceptance via PaymentsOS.\n* `not_applicable` - Indicates that payment gateway is not applicable for this resource.\n',
            ),
          'is_not?': type
            .enumerated(
              'chargebee',
              'chargebee_payments',
              'adyen',
              'stripe',
              'wepay',
              'braintree',
              'authorize_net',
              'paypal_pro',
              'pin',
              'eway',
              'eway_rapid',
              'worldpay',
              'balanced_payments',
              'beanstream',
              'bluepay',
              'elavon',
              'first_data_global',
              'hdfc',
              'migs',
              'nmi',
              'ogone',
              'paymill',
              'paypal_payflow_pro',
              'sage_pay',
              'tco',
              'wirecard',
              'amazon_payments',
              'paypal_express_checkout',
              'gocardless',
              'orbital',
              'moneris_us',
              'moneris',
              'bluesnap',
              'cybersource',
              'vantiv',
              'checkout_com',
              'paypal',
              'ingenico_direct',
              'exact',
              'mollie',
              'quickbooks',
              'razorpay',
              'global_payments',
              'bank_of_america',
              'ecentric',
              'metrics_global',
              'windcave',
              'pay_com',
              'ebanx',
              'dlocal',
              'nuvei',
              'solidgate',
              'paystack',
              'jp_morgan',
              'deutsche_bank',
              'ezidebit',
              'twikey',
              'tempus',
              'moyasar',
              'payway',
              'payu',
              'not_applicable',
            )
            .describe(
              '* `chargebee` - Chargebee test gateway.\n* `chargebee_payments` - Chargebee Pay gateway\n* `adyen` - Adyen is a payment gateway.\n* `stripe` - Stripe is a payment gateway.\n* `wepay` - WePay is a payment gateway.\n* `braintree` - Braintree is a payment gateway.\n* `authorize_net` - Authorize.net is a payment gateway\n* `paypal_pro` - PayPal Pro Account is a payment gateway.\n* `pin` - Pin is a payment gateway\n* `eway` - eWAY Account is a payment gateway.\n* `eway_rapid` - eWAY Rapid is a payment gateway.\n* `worldpay` - WorldPay is a payment gateway\n* `balanced_payments` - Balanced is a payment gateway\n* `beanstream` - Bambora(formerly known as Beanstream) is a payment gateway.\n* `bluepay` - BluePay is a payment gateway.\n* `elavon` - Elavon Virtual Merchant is a payment solution.\n* `first_data_global` - First Data Global Gateway Virtual Terminal Account\n* `hdfc` - HDFC Account is a payment gateway.\n* `migs` - MasterCard Internet Gateway Service payment gateway.\n* `nmi` - NMI is a payment gateway.\n* `ogone` - Ingenico ePayments (formerly known as Ogone) is a payment gateway.\n* `paymill` - PAYMILL is a payment gateway.\n* `paypal_payflow_pro` - PayPal Payflow Pro is a payment gateway.\n* `sage_pay` - Sage Pay is a payment gateway.\n* `tco` - 2Checkout is a payment gateway.\n* `wirecard` - WireCard Account is a payment service provider.\n* `amazon_payments` - Amazon Payments is a payment service provider.\n* `paypal_express_checkout` - PayPal Express Checkout is a payment gateway.\n* `gocardless` - GoCardless is a payment service provider.\n* `orbital` - Chase Paymentech(Orbital) is a payment gateway.\n* `moneris_us` - Moneris USA is a payment gateway.\n* `moneris` - Moneris is a payment gateway.\n* `bluesnap` - BlueSnap is a payment gateway.\n* `cybersource` - CyberSource is a payment gateway.\n* `vantiv` - Vantiv is a payment gateway.\n* `checkout_com` - Checkout.com is a payment gateway.\n* `paypal` - PayPal Commerce is a payment gateway.\n* `ingenico_direct` - Worldline Online Payments is a payment gateway.\n* `exact` - Exact Payments is a payment gateway.\n* `mollie` - Mollie is a payment gateway.\n* `quickbooks` - Intuit QuickBooks Payments gateway\n* `razorpay` - Razorpay is a fast growing payment service provider in India working with all leading banks and support for major local payment methods including Netbanking, UPI etc.\n* `global_payments` - Global Payments is a payment service provider.\n* `bank_of_america` - Bank of America Gateway\n* `ecentric` - Ecentric provides a seamless payment processing service in South Africa specializing on omnichannel capabilities.\n* `metrics_global` - Metrics global is a leading payment service provider providing unified payment services in the US.\n* `windcave` - Windcave provides an end to end payment processing solution in ANZ and other leading global markets.\n* `pay_com` - Pay.com provides payment services focused on simplicity and hassle-free operations for businesses of all sizes.\n* `ebanx` - EBANX is a payment gateway, enabling businesses to accept diverse local payment methods from various countries for increased market reach and conversion.\n* `dlocal` - Dlocal provides payment solutions for global commerce by accepting local payment methods.\n* `nuvei` - Nuvei is a secure and reliable payment processing solution that allows you to accept payments from customers and suitable for various types of businesses.\n* `solidgate` - Solidgate is a secure and reliable payment processing solution that allows you to accept payments from customers and suitable for various types of businesses.\n* `paystack` - Paystack is a payment gateway for businesses in Africa. It enables secure payment acceptance both online and offline.\n* `jp_morgan` - J.P. Morgan Mobility Payment Solutions is a payment gateway that enables you to securely accept and manage digital payments across different `payment_source_type`.\n* `deutsche_bank` - Deutsche Bank is the leading German bank with strong European roots and a global network.\n* `ezidebit` -\n  Ezidebit is a payment gateway integration based in Australia that supports automated direct debit, BPAY, and card payments for businesses.  \n  Ezidebit is in beta.\n* `twikey` - Twikey is a payment gateway that provides automated payment collection and mandate management solutions.\n* `tempus` - Tempus Technologies is a payment gateway and payments technology provider offering secure payment processing with end-to-end encryption (P2PE) and tokenization.\n* `moyasar` - Moyasar is a fully integrated online payment services that makes accepting payments simple and secure\n* `payway` - Payway is a payment gateway that enables secure card and payment acceptance.\n* `payu` - PayU is a payment gateway that enables secure card payment acceptance via PaymentsOS.\n* `not_applicable` - Indicates that payment gateway is not applicable for this resource.\n',
            ),
          'in?': type
            .enumerated(
              'chargebee',
              'chargebee_payments',
              'adyen',
              'stripe',
              'wepay',
              'braintree',
              'authorize_net',
              'paypal_pro',
              'pin',
              'eway',
              'eway_rapid',
              'worldpay',
              'balanced_payments',
              'beanstream',
              'bluepay',
              'elavon',
              'first_data_global',
              'hdfc',
              'migs',
              'nmi',
              'ogone',
              'paymill',
              'paypal_payflow_pro',
              'sage_pay',
              'tco',
              'wirecard',
              'amazon_payments',
              'paypal_express_checkout',
              'gocardless',
              'orbital',
              'moneris_us',
              'moneris',
              'bluesnap',
              'cybersource',
              'vantiv',
              'checkout_com',
              'paypal',
              'ingenico_direct',
              'exact',
              'mollie',
              'quickbooks',
              'razorpay',
              'global_payments',
              'bank_of_america',
              'ecentric',
              'metrics_global',
              'windcave',
              'pay_com',
              'ebanx',
              'dlocal',
              'nuvei',
              'solidgate',
              'paystack',
              'jp_morgan',
              'deutsche_bank',
              'ezidebit',
              'twikey',
              'tempus',
              'moyasar',
              'payway',
              'payu',
              'not_applicable',
            )
            .describe(
              '* `chargebee` - Chargebee test gateway.\n* `chargebee_payments` - Chargebee Pay gateway\n* `adyen` - Adyen is a payment gateway.\n* `stripe` - Stripe is a payment gateway.\n* `wepay` - WePay is a payment gateway.\n* `braintree` - Braintree is a payment gateway.\n* `authorize_net` - Authorize.net is a payment gateway\n* `paypal_pro` - PayPal Pro Account is a payment gateway.\n* `pin` - Pin is a payment gateway\n* `eway` - eWAY Account is a payment gateway.\n* `eway_rapid` - eWAY Rapid is a payment gateway.\n* `worldpay` - WorldPay is a payment gateway\n* `balanced_payments` - Balanced is a payment gateway\n* `beanstream` - Bambora(formerly known as Beanstream) is a payment gateway.\n* `bluepay` - BluePay is a payment gateway.\n* `elavon` - Elavon Virtual Merchant is a payment solution.\n* `first_data_global` - First Data Global Gateway Virtual Terminal Account\n* `hdfc` - HDFC Account is a payment gateway.\n* `migs` - MasterCard Internet Gateway Service payment gateway.\n* `nmi` - NMI is a payment gateway.\n* `ogone` - Ingenico ePayments (formerly known as Ogone) is a payment gateway.\n* `paymill` - PAYMILL is a payment gateway.\n* `paypal_payflow_pro` - PayPal Payflow Pro is a payment gateway.\n* `sage_pay` - Sage Pay is a payment gateway.\n* `tco` - 2Checkout is a payment gateway.\n* `wirecard` - WireCard Account is a payment service provider.\n* `amazon_payments` - Amazon Payments is a payment service provider.\n* `paypal_express_checkout` - PayPal Express Checkout is a payment gateway.\n* `gocardless` - GoCardless is a payment service provider.\n* `orbital` - Chase Paymentech(Orbital) is a payment gateway.\n* `moneris_us` - Moneris USA is a payment gateway.\n* `moneris` - Moneris is a payment gateway.\n* `bluesnap` - BlueSnap is a payment gateway.\n* `cybersource` - CyberSource is a payment gateway.\n* `vantiv` - Vantiv is a payment gateway.\n* `checkout_com` - Checkout.com is a payment gateway.\n* `paypal` - PayPal Commerce is a payment gateway.\n* `ingenico_direct` - Worldline Online Payments is a payment gateway.\n* `exact` - Exact Payments is a payment gateway.\n* `mollie` - Mollie is a payment gateway.\n* `quickbooks` - Intuit QuickBooks Payments gateway\n* `razorpay` - Razorpay is a fast growing payment service provider in India working with all leading banks and support for major local payment methods including Netbanking, UPI etc.\n* `global_payments` - Global Payments is a payment service provider.\n* `bank_of_america` - Bank of America Gateway\n* `ecentric` - Ecentric provides a seamless payment processing service in South Africa specializing on omnichannel capabilities.\n* `metrics_global` - Metrics global is a leading payment service provider providing unified payment services in the US.\n* `windcave` - Windcave provides an end to end payment processing solution in ANZ and other leading global markets.\n* `pay_com` - Pay.com provides payment services focused on simplicity and hassle-free operations for businesses of all sizes.\n* `ebanx` - EBANX is a payment gateway, enabling businesses to accept diverse local payment methods from various countries for increased market reach and conversion.\n* `dlocal` - Dlocal provides payment solutions for global commerce by accepting local payment methods.\n* `nuvei` - Nuvei is a secure and reliable payment processing solution that allows you to accept payments from customers and suitable for various types of businesses.\n* `solidgate` - Solidgate is a secure and reliable payment processing solution that allows you to accept payments from customers and suitable for various types of businesses.\n* `paystack` - Paystack is a payment gateway for businesses in Africa. It enables secure payment acceptance both online and offline.\n* `jp_morgan` - J.P. Morgan Mobility Payment Solutions is a payment gateway that enables you to securely accept and manage digital payments across different `payment_source_type`.\n* `deutsche_bank` - Deutsche Bank is the leading German bank with strong European roots and a global network.\n* `ezidebit` -\n  Ezidebit is a payment gateway integration based in Australia that supports automated direct debit, BPAY, and card payments for businesses.  \n  Ezidebit is in beta.\n* `twikey` - Twikey is a payment gateway that provides automated payment collection and mandate management solutions.\n* `tempus` - Tempus Technologies is a payment gateway and payments technology provider offering secure payment processing with end-to-end encryption (P2PE) and tokenization.\n* `moyasar` - Moyasar is a fully integrated online payment services that makes accepting payments simple and secure\n* `payway` - Payway is a payment gateway that enables secure card and payment acceptance.\n* `payu` - PayU is a payment gateway that enables secure card payment acceptance via PaymentsOS.\n* `not_applicable` - Indicates that payment gateway is not applicable for this resource.\n',
            ),
          'not_in?': type
            .enumerated(
              'chargebee',
              'chargebee_payments',
              'adyen',
              'stripe',
              'wepay',
              'braintree',
              'authorize_net',
              'paypal_pro',
              'pin',
              'eway',
              'eway_rapid',
              'worldpay',
              'balanced_payments',
              'beanstream',
              'bluepay',
              'elavon',
              'first_data_global',
              'hdfc',
              'migs',
              'nmi',
              'ogone',
              'paymill',
              'paypal_payflow_pro',
              'sage_pay',
              'tco',
              'wirecard',
              'amazon_payments',
              'paypal_express_checkout',
              'gocardless',
              'orbital',
              'moneris_us',
              'moneris',
              'bluesnap',
              'cybersource',
              'vantiv',
              'checkout_com',
              'paypal',
              'ingenico_direct',
              'exact',
              'mollie',
              'quickbooks',
              'razorpay',
              'global_payments',
              'bank_of_america',
              'ecentric',
              'metrics_global',
              'windcave',
              'pay_com',
              'ebanx',
              'dlocal',
              'nuvei',
              'solidgate',
              'paystack',
              'jp_morgan',
              'deutsche_bank',
              'ezidebit',
              'twikey',
              'tempus',
              'moyasar',
              'payway',
              'payu',
              'not_applicable',
            )
            .describe(
              '* `chargebee` - Chargebee test gateway.\n* `chargebee_payments` - Chargebee Pay gateway\n* `adyen` - Adyen is a payment gateway.\n* `stripe` - Stripe is a payment gateway.\n* `wepay` - WePay is a payment gateway.\n* `braintree` - Braintree is a payment gateway.\n* `authorize_net` - Authorize.net is a payment gateway\n* `paypal_pro` - PayPal Pro Account is a payment gateway.\n* `pin` - Pin is a payment gateway\n* `eway` - eWAY Account is a payment gateway.\n* `eway_rapid` - eWAY Rapid is a payment gateway.\n* `worldpay` - WorldPay is a payment gateway\n* `balanced_payments` - Balanced is a payment gateway\n* `beanstream` - Bambora(formerly known as Beanstream) is a payment gateway.\n* `bluepay` - BluePay is a payment gateway.\n* `elavon` - Elavon Virtual Merchant is a payment solution.\n* `first_data_global` - First Data Global Gateway Virtual Terminal Account\n* `hdfc` - HDFC Account is a payment gateway.\n* `migs` - MasterCard Internet Gateway Service payment gateway.\n* `nmi` - NMI is a payment gateway.\n* `ogone` - Ingenico ePayments (formerly known as Ogone) is a payment gateway.\n* `paymill` - PAYMILL is a payment gateway.\n* `paypal_payflow_pro` - PayPal Payflow Pro is a payment gateway.\n* `sage_pay` - Sage Pay is a payment gateway.\n* `tco` - 2Checkout is a payment gateway.\n* `wirecard` - WireCard Account is a payment service provider.\n* `amazon_payments` - Amazon Payments is a payment service provider.\n* `paypal_express_checkout` - PayPal Express Checkout is a payment gateway.\n* `gocardless` - GoCardless is a payment service provider.\n* `orbital` - Chase Paymentech(Orbital) is a payment gateway.\n* `moneris_us` - Moneris USA is a payment gateway.\n* `moneris` - Moneris is a payment gateway.\n* `bluesnap` - BlueSnap is a payment gateway.\n* `cybersource` - CyberSource is a payment gateway.\n* `vantiv` - Vantiv is a payment gateway.\n* `checkout_com` - Checkout.com is a payment gateway.\n* `paypal` - PayPal Commerce is a payment gateway.\n* `ingenico_direct` - Worldline Online Payments is a payment gateway.\n* `exact` - Exact Payments is a payment gateway.\n* `mollie` - Mollie is a payment gateway.\n* `quickbooks` - Intuit QuickBooks Payments gateway\n* `razorpay` - Razorpay is a fast growing payment service provider in India working with all leading banks and support for major local payment methods including Netbanking, UPI etc.\n* `global_payments` - Global Payments is a payment service provider.\n* `bank_of_america` - Bank of America Gateway\n* `ecentric` - Ecentric provides a seamless payment processing service in South Africa specializing on omnichannel capabilities.\n* `metrics_global` - Metrics global is a leading payment service provider providing unified payment services in the US.\n* `windcave` - Windcave provides an end to end payment processing solution in ANZ and other leading global markets.\n* `pay_com` - Pay.com provides payment services focused on simplicity and hassle-free operations for businesses of all sizes.\n* `ebanx` - EBANX is a payment gateway, enabling businesses to accept diverse local payment methods from various countries for increased market reach and conversion.\n* `dlocal` - Dlocal provides payment solutions for global commerce by accepting local payment methods.\n* `nuvei` - Nuvei is a secure and reliable payment processing solution that allows you to accept payments from customers and suitable for various types of businesses.\n* `solidgate` - Solidgate is a secure and reliable payment processing solution that allows you to accept payments from customers and suitable for various types of businesses.\n* `paystack` - Paystack is a payment gateway for businesses in Africa. It enables secure payment acceptance both online and offline.\n* `jp_morgan` - J.P. Morgan Mobility Payment Solutions is a payment gateway that enables you to securely accept and manage digital payments across different `payment_source_type`.\n* `deutsche_bank` - Deutsche Bank is the leading German bank with strong European roots and a global network.\n* `ezidebit` -\n  Ezidebit is a payment gateway integration based in Australia that supports automated direct debit, BPAY, and card payments for businesses.  \n  Ezidebit is in beta.\n* `twikey` - Twikey is a payment gateway that provides automated payment collection and mandate management solutions.\n* `tempus` - Tempus Technologies is a payment gateway and payments technology provider offering secure payment processing with end-to-end encryption (P2PE) and tokenization.\n* `moyasar` - Moyasar is a fully integrated online payment services that makes accepting payments simple and secure\n* `payway` - Payway is a payment gateway that enables secure card and payment acceptance.\n* `payu` - PayU is a payment gateway that enables secure card payment acceptance via PaymentsOS.\n* `not_applicable` - Indicates that payment gateway is not applicable for this resource.\n',
            ),
        }),
      ),
      'gateway_account_id?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        },
        type({
          'is?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'is_not?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'starts_with?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'in?': type('string').and(/^\[(.*)(,.*)*\]$/),
          'not_in?': type('string').and(/^\[(.*)(,.*)*\]$/),
        }),
      ),
      'id_at_gateway?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        },
        type({
          'is?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'is_not?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'starts_with?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        }),
      ),
      'reference_number?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        },
        type({
          'is?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'is_not?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'starts_with?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'is_present?': "'true' | 'false'",
        }),
      ),
      'type?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        },
        type({
          'is?': type("'authorization' | 'payment' | 'refund' | 'payment_reversal'").describe(
            "* `authorization` - The transaction represents an authorization for capturing the [amount](transactions#transaction_amount) from the customer's [payment_source](payment_sources).\n* `payment` - The transaction represents capture of [amount](transactions#transaction_amount) from the customer's [payment_source](payment_sources).\n* `refund` - The transaction represents a refund of [amount](transactions#transaction_amount) to the customer's [payment_source](payment_sources).\n* `payment_reversal` - Indicates a reversal transaction.\n",
          ),
          'is_not?': type("'authorization' | 'payment' | 'refund' | 'payment_reversal'").describe(
            "* `authorization` - The transaction represents an authorization for capturing the [amount](transactions#transaction_amount) from the customer's [payment_source](payment_sources).\n* `payment` - The transaction represents capture of [amount](transactions#transaction_amount) from the customer's [payment_source](payment_sources).\n* `refund` - The transaction represents a refund of [amount](transactions#transaction_amount) to the customer's [payment_source](payment_sources).\n* `payment_reversal` - Indicates a reversal transaction.\n",
          ),
          'in?': type("'authorization' | 'payment' | 'refund' | 'payment_reversal'").describe(
            "* `authorization` - The transaction represents an authorization for capturing the [amount](transactions#transaction_amount) from the customer's [payment_source](payment_sources).\n* `payment` - The transaction represents capture of [amount](transactions#transaction_amount) from the customer's [payment_source](payment_sources).\n* `refund` - The transaction represents a refund of [amount](transactions#transaction_amount) to the customer's [payment_source](payment_sources).\n* `payment_reversal` - Indicates a reversal transaction.\n",
          ),
          'not_in?': type("'authorization' | 'payment' | 'refund' | 'payment_reversal'").describe(
            "* `authorization` - The transaction represents an authorization for capturing the [amount](transactions#transaction_amount) from the customer's [payment_source](payment_sources).\n* `payment` - The transaction represents capture of [amount](transactions#transaction_amount) from the customer's [payment_source](payment_sources).\n* `refund` - The transaction represents a refund of [amount](transactions#transaction_amount) to the customer's [payment_source](payment_sources).\n* `payment_reversal` - Indicates a reversal transaction.\n",
          ),
        }),
      ),
      'date?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        },
        type({
          'after?': type('string').and(/^\d{10}$/),
          'before?': type('string').and(/^\d{10}$/),
          'on?': type('string').and(/^\d{10}$/),
          'between?': type('string').and(/^\[\d{10},\d{10}\]$/),
        }),
      ),
      'amount?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        },
        type({
          'is?': type('string').and(/^-?\d+$/),
          'is_not?': type('string').and(/^-?\d+$/),
          'lt?': type('string').and(/^-?\d+$/),
          'lte?': type('string').and(/^-?\d+$/),
          'gt?': type('string').and(/^-?\d+$/),
          'gte?': type('string').and(/^-?\d+$/),
          'between?': type('string').and(/^\[-?\d+,-?\d+\]$/),
        }),
      ),
      'amount_capturable?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        },
        type({
          'is?': type('string').and(/^-?\d+$/),
          'is_not?': type('string').and(/^-?\d+$/),
          'lt?': type('string').and(/^-?\d+$/),
          'lte?': type('string').and(/^-?\d+$/),
          'gt?': type('string').and(/^-?\d+$/),
          'gte?': type('string').and(/^-?\d+$/),
          'between?': type('string').and(/^\[-?\d+,-?\d+\]$/),
        }),
      ),
      'status?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        },
        type({
          'is?': type(
            "'in_progress' | 'success' | 'voided' | 'failure' | 'timeout' | 'needs_attention' | 'late_failure'",
          ).describe(
            "* `in_progress` - Transaction is being processed by the gateway. This typically happens for [direct debit transactions](https://www.chargebee.com/docs/direct-debit-payments.html) or, in case of cards, refund transactions. Such transactions can take 2-7 days to complete, depending on the gateway and payment method.\n* `success` - The transaction is successful.\n* `voided` - The transaction got voided or authorization expired at gateway.\n* `failure` - Transaction failed. Refer the 'error_code' and 'error_text' fields to know the reason for failure\n* `timeout` - Transaction failed because of Gateway not accepting the connection.\n* `needs_attention` - Connection with Gateway got terminated abruptly. So, status of this transaction needs to be resolved manually\n* `late_failure` - This status indicates that late failure has been recorded for the transaction that has encountered success state in the previous stage.\n",
          ),
          'is_not?': type(
            "'in_progress' | 'success' | 'voided' | 'failure' | 'timeout' | 'needs_attention' | 'late_failure'",
          ).describe(
            "* `in_progress` - Transaction is being processed by the gateway. This typically happens for [direct debit transactions](https://www.chargebee.com/docs/direct-debit-payments.html) or, in case of cards, refund transactions. Such transactions can take 2-7 days to complete, depending on the gateway and payment method.\n* `success` - The transaction is successful.\n* `voided` - The transaction got voided or authorization expired at gateway.\n* `failure` - Transaction failed. Refer the 'error_code' and 'error_text' fields to know the reason for failure\n* `timeout` - Transaction failed because of Gateway not accepting the connection.\n* `needs_attention` - Connection with Gateway got terminated abruptly. So, status of this transaction needs to be resolved manually\n* `late_failure` - This status indicates that late failure has been recorded for the transaction that has encountered success state in the previous stage.\n",
          ),
          'in?': type(
            "'in_progress' | 'success' | 'voided' | 'failure' | 'timeout' | 'needs_attention' | 'late_failure'",
          ).describe(
            "* `in_progress` - Transaction is being processed by the gateway. This typically happens for [direct debit transactions](https://www.chargebee.com/docs/direct-debit-payments.html) or, in case of cards, refund transactions. Such transactions can take 2-7 days to complete, depending on the gateway and payment method.\n* `success` - The transaction is successful.\n* `voided` - The transaction got voided or authorization expired at gateway.\n* `failure` - Transaction failed. Refer the 'error_code' and 'error_text' fields to know the reason for failure\n* `timeout` - Transaction failed because of Gateway not accepting the connection.\n* `needs_attention` - Connection with Gateway got terminated abruptly. So, status of this transaction needs to be resolved manually\n* `late_failure` - This status indicates that late failure has been recorded for the transaction that has encountered success state in the previous stage.\n",
          ),
          'not_in?': type(
            "'in_progress' | 'success' | 'voided' | 'failure' | 'timeout' | 'needs_attention' | 'late_failure'",
          ).describe(
            "* `in_progress` - Transaction is being processed by the gateway. This typically happens for [direct debit transactions](https://www.chargebee.com/docs/direct-debit-payments.html) or, in case of cards, refund transactions. Such transactions can take 2-7 days to complete, depending on the gateway and payment method.\n* `success` - The transaction is successful.\n* `voided` - The transaction got voided or authorization expired at gateway.\n* `failure` - Transaction failed. Refer the 'error_code' and 'error_text' fields to know the reason for failure\n* `timeout` - Transaction failed because of Gateway not accepting the connection.\n* `needs_attention` - Connection with Gateway got terminated abruptly. So, status of this transaction needs to be resolved manually\n* `late_failure` - This status indicates that late failure has been recorded for the transaction that has encountered success state in the previous stage.\n",
          ),
        }),
      ),
      'updated_at?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        },
        type({
          'after?': type('string').and(/^\d{10}$/),
          'before?': type('string').and(/^\d{10}$/),
          'on?': type('string').and(/^\d{10}$/),
          'between?': type('string').and(/^\[\d{10},\d{10}\]$/),
        }),
      ),
      'sort_by?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        },
        type({ 'asc?': "'date' | 'updated_at'", 'desc?': "'date' | 'updated_at'", '+': 'delete' }),
      ),
    }),
  )
  .output(
    type({
      list: type(
        type({
          transaction: TransactionSchema.describe('Resource object representing transaction\n'),
        }),
      ).array(),
      'next_offset?': type('string')
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe(
          'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTransactionsTransactionIdReconcile = os
  .route({
    method: 'POST',
    path: '/transactions/{transaction-id}/reconcile',
    tags: ['transactions'],
    summary: 'Reconcile transaction',
    description:
      'Update selected attributes of the transaction resource: `status`, `id_at_gateway`, and `customer_id`. Use this API for reconciliation purposes where the status of a transaction is in [needs_attention](/docs/api/transactions/transaction-object#status) that can be updated to either [success](/docs/api/transactions/transaction-object#status) or [failure](/docs/api/transactions/transaction-object#status) status.\n',
  })
  .input(type({ 'transaction-id': type('string') }))
  .output(
    type({ transaction: TransactionSchema.describe('Resource object representing transaction\n') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTransactionsTransactionId = os
  .route({
    method: 'GET',
    path: '/transactions/{transaction-id}',
    tags: ['transactions'],
    summary: 'Retrieve a transaction',
    description: 'Retrieve a transaction identified by its unique id.\n',
  })
  .input(type({ 'transaction-id': type('string') }))
  .output(
    type({ transaction: TransactionSchema.describe('Resource object representing transaction\n') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTransactionsTransactionIdRefund = os
  .route({
    method: 'POST',
    path: '/transactions/{transaction-id}/refund',
    tags: ['transactions'],
    summary: 'Refund a payment',
    description:
      'Refunds an online payment. Applicable only for `transaction`s of [type](/docs/api/transactions/transaction-object#type) = `payment`. You can only refund a `transaction` whose [status](/docs/api/transactions/transaction-object#status) is `success`.  \n* Not supported for ach_credit, sepa_credit, cash, check, bank_transfer, other.\n* Contact [Chargebee Support](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support) to enable this endpoint.\n',
  })
  .input(type({ 'transaction-id': type('string') }))
  .output(
    type({ transaction: TransactionSchema.describe('Resource object representing transaction\n') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTransactionsTransactionIdRecordRefund = os
  .route({
    method: 'POST',
    path: '/transactions/{transaction-id}/record_refund',
    tags: ['transactions'],
    summary: 'Record an offline refund',
    description:
      'Records a refund made offline. Applicable only for `transaction`s of [type](/docs/api/transactions/transaction-object#type) = `payment`.\n',
  })
  .input(type({ 'transaction-id': type('string') }))
  .output(
    type({ transaction: TransactionSchema.describe('Resource object representing transaction\n') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTransactionsTransactionIdVoid = os
  .route({
    method: 'POST',
    path: '/transactions/{transaction-id}/void',
    tags: ['transactions'],
    summary: 'Void an authorization transaction',
    description:
      "This API voids the specific authorization transaction in order to release the blocked funds from the customer's card. Voiding an already captured or voided transaction is not possible.\n",
  })
  .input(type({ 'transaction-id': type('string') }))
  .output(
    type({ transaction: TransactionSchema.describe('Resource object representing transaction\n') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTransactionsCreateAuthorization = os
  .route({
    method: 'POST',
    path: '/transactions/create_authorization',
    tags: ['transactions'],
    summary: 'Create an authorization payment',
    description:
      "Authorizes a specific amount in customer's Credit card, which can be collected within a span of time. Read more on authorization and capture [here](https://www.chargebee.com/docs/payments/2.0/payment-gateways-and-configuration/stripe#auth-and-capture).  \n* Supported only for Card payments.\n* Currently supported only for **Stripe**.\n",
  })
  .output(
    type({ transaction: TransactionSchema.describe('Resource object representing transaction\n') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTransactionsTransactionIdDeleteOfflineTransaction = os
  .route({
    method: 'POST',
    path: '/transactions/{transaction-id}/delete_offline_transaction',
    tags: ['transactions'],
    summary: 'Delete an offline transaction',
    description:
      'This API deletes an offline transaction. However, to delete an offline transaction all payment allocations associated with the transaction must be removed.\n',
  })
  .input(type({ 'transaction-id': type('string') }))
  .output(
    type({ transaction: TransactionSchema.describe('Resource object representing transaction\n') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
