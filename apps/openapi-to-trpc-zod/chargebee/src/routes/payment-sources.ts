import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CustomerSchema,
  GatewayPaymentMethodTokenSchema,
  PaymentSourceSchema,
  ThirdPartyPaymentMethodSchema,
} from '../components'

const t = initTRPC.create()

export const paymentSourcesRouter = t.router({
  postPaymentSourcesCreateUsingPermanentToken: t.procedure
    .output(
      z
        .object({
          customer: CustomerSchema.meta({ description: 'Resource object representing customer\n' }),
          payment_source: PaymentSourceSchema.meta({
            description: 'Resource object representing payment_source\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentSourcesCustPaymentSourceIdDelete: t.procedure
    .input(z.object({ 'cust-payment-source-id': z.string() }))
    .output(
      z
        .object({
          customer: CustomerSchema.meta({ description: 'Resource object representing customer\n' }),
          payment_source: PaymentSourceSchema.meta({
            description: 'Resource object representing payment_source\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentSourcesCreateCard: t.procedure
    .output(
      z
        .object({
          customer: CustomerSchema.meta({ description: 'Resource object representing customer\n' }),
          payment_source: PaymentSourceSchema.meta({
            description: 'Resource object representing payment_source\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPaymentSourcesCustPaymentSourceIdGatewayPaymentMethodTokens: t.procedure
    .input(
      z.object({
        'cust-payment-source-id': z.string(),
        limit: z
          .int32()
          .min(1)
          .max(100)
          .default(10)
          .meta({ examples: [null] })
          .exactOptional(),
        offset: z
          .string()
          .max(1000)
          .meta({ examples: [null] })
          .exactOptional(),
        include_deleted: z
          .boolean()
          .default(false)
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          list: z
            .array(
              z
                .object({
                  gateway_payment_method_token: GatewayPaymentMethodTokenSchema.meta({
                    description: 'Resource object representing gateway_payment_method_token',
                  }),
                })
                .meta({ examples: [null] }),
            )
            .meta({ examples: [null] }),
          next_offset: z
            .string()
            .max(1000)
            .meta({
              description:
                'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
              examples: [null],
            })
            .exactOptional(),
        })
        .meta({ examples: [null] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentSourcesCustPaymentSourceIdVerifyBankAccount: t.procedure
    .input(z.object({ 'cust-payment-source-id': z.string() }))
    .output(
      z
        .object({
          payment_source: PaymentSourceSchema.meta({
            description: 'Resource object representing payment_source\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPaymentSources: t.procedure
    .input(
      z.object({
        limit: z
          .int32()
          .min(1)
          .max(100)
          .default(10)
          .meta({ examples: [null] })
          .exactOptional(),
        offset: z
          .string()
          .max(1000)
          .meta({ examples: [null] })
          .exactOptional(),
        subscription_id: z
          .string()
          .max(50)
          .meta({ examples: [null], deprecated: false })
          .exactOptional(),
        include_deleted: z
          .boolean()
          .default(false)
          .meta({ examples: [null] })
          .exactOptional(),
        customer_id: z
          .object({
            is: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            is_not: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            starts_with: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            in: z
              .string()
              .regex(/^\[(.*)(,.*)*\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
            not_in: z
              .string()
              .regex(/^\[(.*)(,.*)*\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: ['3bdjnDnsdQn'], deprecated: false })
          .exactOptional(),
        type: z
          .object({
            is: z
              .enum([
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
              ])
              .meta({
                description:
                  "* `card` - Card based payment including credit cards and debit cards. Details about the card can be obtained from the card resource.\n* `paypal_express_checkout` - Payments made via PayPal Express Checkout.\n* `amazon_payments` - Payments made via Amazon Payments.\n* `direct_debit` - Represents bank account for which the direct debit or ACH agreement/mandate is created.\n* `generic` - Payments made via Generic Payment Method.\n* `alipay` - Payments made via Alipay\n* `unionpay` - Payments made via UnionPay.\n* `apple_pay` - Payments made via Apple Pay.\n* `wechat_pay` - Payments made via WeChat Pay\n* `ideal` - Payments made via iDEAL.\n* `google_pay` - Payments made via Google Pay.\n* `sofort` - Payments made via Sofort.\n* `bancontact` - Payments made via Bancontact Card.\n* `giropay` - Payments made via giropay.\n* `dotpay` - Payments made via Dotpay.\n* `upi` - UPI Payments.\n* `netbanking_emandates` - Netbanking (eMandates) Payments.\n* `venmo` - Payments made via Venmo\n* `pay_to` - Payments made via PayTo\n* `faster_payments` - Payments made via Faster Payments\n* `sepa_instant_transfer` - Payments made via Sepa Instant Transfer\n* `automated_bank_transfer` - Represents virtual bank account using which the payment will be done.\n* `klarna_pay_now` - Payments made via Klarna Pay Now\n* `online_banking_poland` - Payments made via Online Banking Poland\n* `payconiq_by_bancontact` - Payments made via Payconiq by Bancontact\n* `electronic_payment_standard` - Payments made via Electronic Payment Standard.\n* `kbc_payment_button` - Payments made via KBC Payment Button.\n* `pay_by_bank` - Payments made via Pay By Bank.\n* `trustly` - Payments made via Trustly.\n* `stablecoin` - Payments made via Stablecoin\n* `kakao_pay` - Payments made via Kakao Pay\n* `naver_pay` - Payments made via Naver Pay\n* `revolut_pay` - Payments made via Revolut Pay\n* `cash_app_pay` - Payments made via Cash App Pay\n* `twint` - Payments made via Twint\n* `go_pay` - Payments made via Go Pay\n* `grab_pay` - Payments made via Grab Pay\n* `pay_co` - Payments made via Pay Co\n* `after_pay` - Payments made via After pay\n* `swish` - Payments made via Swish\n* `payme` - Payments made via PayMe\n* `pix` - Payments made via Pix\n* `klarna` - Payments made via Klarna\n* `alipay_hk` - Payments made via Alipay HK\n* `paypay` - Payments made via PayPay\n* `gcash` - Payments made via GCash\n* `south_korean_cards` - Payments made via South Korean Cards\n* `paynow` - Payments made via PayNow\n* `bizum` - Payments made via Bizum\n* `promptpay` - Payments made via PromptPay\n* `dana` - Payments made via Dana\n* `touch_n_go` - Payments made via Touch 'n Go\n* `tamara` - Payments made via Tamara\n* `qpay` - Payments made via Qpay\n* `ovo` - Payments made via OVO.\n* `momo` - Payments made via MoMo.\n* `mercado_pago` - Payments made via Mercado Pago.\n* `nequi` - Payments made via Nequi.\n* `nupay` - Payments made via NuPay.\n* `picpay` - Payments made via PicPay.\n* `thai_qr` - Payments made via Thai QR.\n* `blik` - Payments made via BLIK.\n* `fpx` - Payments made via FPX.\n* `wero` - Payments made via Wero.\n* `p24` - Payments made via Przelewy24 (P24).\n* `affirm_pay` - Payments made via Affirm Pay.\n* `rakuten_pay` - Payments made via Rakuten Pay.\n",
                examples: [null],
              })
              .exactOptional(),
            is_not: z
              .enum([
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
              ])
              .meta({
                description:
                  "* `card` - Card based payment including credit cards and debit cards. Details about the card can be obtained from the card resource.\n* `paypal_express_checkout` - Payments made via PayPal Express Checkout.\n* `amazon_payments` - Payments made via Amazon Payments.\n* `direct_debit` - Represents bank account for which the direct debit or ACH agreement/mandate is created.\n* `generic` - Payments made via Generic Payment Method.\n* `alipay` - Payments made via Alipay\n* `unionpay` - Payments made via UnionPay.\n* `apple_pay` - Payments made via Apple Pay.\n* `wechat_pay` - Payments made via WeChat Pay\n* `ideal` - Payments made via iDEAL.\n* `google_pay` - Payments made via Google Pay.\n* `sofort` - Payments made via Sofort.\n* `bancontact` - Payments made via Bancontact Card.\n* `giropay` - Payments made via giropay.\n* `dotpay` - Payments made via Dotpay.\n* `upi` - UPI Payments.\n* `netbanking_emandates` - Netbanking (eMandates) Payments.\n* `venmo` - Payments made via Venmo\n* `pay_to` - Payments made via PayTo\n* `faster_payments` - Payments made via Faster Payments\n* `sepa_instant_transfer` - Payments made via Sepa Instant Transfer\n* `automated_bank_transfer` - Represents virtual bank account using which the payment will be done.\n* `klarna_pay_now` - Payments made via Klarna Pay Now\n* `online_banking_poland` - Payments made via Online Banking Poland\n* `payconiq_by_bancontact` - Payments made via Payconiq by Bancontact\n* `electronic_payment_standard` - Payments made via Electronic Payment Standard.\n* `kbc_payment_button` - Payments made via KBC Payment Button.\n* `pay_by_bank` - Payments made via Pay By Bank.\n* `trustly` - Payments made via Trustly.\n* `stablecoin` - Payments made via Stablecoin\n* `kakao_pay` - Payments made via Kakao Pay\n* `naver_pay` - Payments made via Naver Pay\n* `revolut_pay` - Payments made via Revolut Pay\n* `cash_app_pay` - Payments made via Cash App Pay\n* `twint` - Payments made via Twint\n* `go_pay` - Payments made via Go Pay\n* `grab_pay` - Payments made via Grab Pay\n* `pay_co` - Payments made via Pay Co\n* `after_pay` - Payments made via After pay\n* `swish` - Payments made via Swish\n* `payme` - Payments made via PayMe\n* `pix` - Payments made via Pix\n* `klarna` - Payments made via Klarna\n* `alipay_hk` - Payments made via Alipay HK\n* `paypay` - Payments made via PayPay\n* `gcash` - Payments made via GCash\n* `south_korean_cards` - Payments made via South Korean Cards\n* `paynow` - Payments made via PayNow\n* `bizum` - Payments made via Bizum\n* `promptpay` - Payments made via PromptPay\n* `dana` - Payments made via Dana\n* `touch_n_go` - Payments made via Touch 'n Go\n* `tamara` - Payments made via Tamara\n* `qpay` - Payments made via Qpay\n* `ovo` - Payments made via OVO.\n* `momo` - Payments made via MoMo.\n* `mercado_pago` - Payments made via Mercado Pago.\n* `nequi` - Payments made via Nequi.\n* `nupay` - Payments made via NuPay.\n* `picpay` - Payments made via PicPay.\n* `thai_qr` - Payments made via Thai QR.\n* `blik` - Payments made via BLIK.\n* `fpx` - Payments made via FPX.\n* `wero` - Payments made via Wero.\n* `p24` - Payments made via Przelewy24 (P24).\n* `affirm_pay` - Payments made via Affirm Pay.\n* `rakuten_pay` - Payments made via Rakuten Pay.\n",
                examples: [null],
              })
              .exactOptional(),
            in: z
              .enum([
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
              ])
              .meta({
                description:
                  "* `card` - Card based payment including credit cards and debit cards. Details about the card can be obtained from the card resource.\n* `paypal_express_checkout` - Payments made via PayPal Express Checkout.\n* `amazon_payments` - Payments made via Amazon Payments.\n* `direct_debit` - Represents bank account for which the direct debit or ACH agreement/mandate is created.\n* `generic` - Payments made via Generic Payment Method.\n* `alipay` - Payments made via Alipay\n* `unionpay` - Payments made via UnionPay.\n* `apple_pay` - Payments made via Apple Pay.\n* `wechat_pay` - Payments made via WeChat Pay\n* `ideal` - Payments made via iDEAL.\n* `google_pay` - Payments made via Google Pay.\n* `sofort` - Payments made via Sofort.\n* `bancontact` - Payments made via Bancontact Card.\n* `giropay` - Payments made via giropay.\n* `dotpay` - Payments made via Dotpay.\n* `upi` - UPI Payments.\n* `netbanking_emandates` - Netbanking (eMandates) Payments.\n* `venmo` - Payments made via Venmo\n* `pay_to` - Payments made via PayTo\n* `faster_payments` - Payments made via Faster Payments\n* `sepa_instant_transfer` - Payments made via Sepa Instant Transfer\n* `automated_bank_transfer` - Represents virtual bank account using which the payment will be done.\n* `klarna_pay_now` - Payments made via Klarna Pay Now\n* `online_banking_poland` - Payments made via Online Banking Poland\n* `payconiq_by_bancontact` - Payments made via Payconiq by Bancontact\n* `electronic_payment_standard` - Payments made via Electronic Payment Standard.\n* `kbc_payment_button` - Payments made via KBC Payment Button.\n* `pay_by_bank` - Payments made via Pay By Bank.\n* `trustly` - Payments made via Trustly.\n* `stablecoin` - Payments made via Stablecoin\n* `kakao_pay` - Payments made via Kakao Pay\n* `naver_pay` - Payments made via Naver Pay\n* `revolut_pay` - Payments made via Revolut Pay\n* `cash_app_pay` - Payments made via Cash App Pay\n* `twint` - Payments made via Twint\n* `go_pay` - Payments made via Go Pay\n* `grab_pay` - Payments made via Grab Pay\n* `pay_co` - Payments made via Pay Co\n* `after_pay` - Payments made via After pay\n* `swish` - Payments made via Swish\n* `payme` - Payments made via PayMe\n* `pix` - Payments made via Pix\n* `klarna` - Payments made via Klarna\n* `alipay_hk` - Payments made via Alipay HK\n* `paypay` - Payments made via PayPay\n* `gcash` - Payments made via GCash\n* `south_korean_cards` - Payments made via South Korean Cards\n* `paynow` - Payments made via PayNow\n* `bizum` - Payments made via Bizum\n* `promptpay` - Payments made via PromptPay\n* `dana` - Payments made via Dana\n* `touch_n_go` - Payments made via Touch 'n Go\n* `tamara` - Payments made via Tamara\n* `qpay` - Payments made via Qpay\n* `ovo` - Payments made via OVO.\n* `momo` - Payments made via MoMo.\n* `mercado_pago` - Payments made via Mercado Pago.\n* `nequi` - Payments made via Nequi.\n* `nupay` - Payments made via NuPay.\n* `picpay` - Payments made via PicPay.\n* `thai_qr` - Payments made via Thai QR.\n* `blik` - Payments made via BLIK.\n* `fpx` - Payments made via FPX.\n* `wero` - Payments made via Wero.\n* `p24` - Payments made via Przelewy24 (P24).\n* `affirm_pay` - Payments made via Affirm Pay.\n* `rakuten_pay` - Payments made via Rakuten Pay.\n",
                examples: [null],
              })
              .exactOptional(),
            not_in: z
              .enum([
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
              ])
              .meta({
                description:
                  "* `card` - Card based payment including credit cards and debit cards. Details about the card can be obtained from the card resource.\n* `paypal_express_checkout` - Payments made via PayPal Express Checkout.\n* `amazon_payments` - Payments made via Amazon Payments.\n* `direct_debit` - Represents bank account for which the direct debit or ACH agreement/mandate is created.\n* `generic` - Payments made via Generic Payment Method.\n* `alipay` - Payments made via Alipay\n* `unionpay` - Payments made via UnionPay.\n* `apple_pay` - Payments made via Apple Pay.\n* `wechat_pay` - Payments made via WeChat Pay\n* `ideal` - Payments made via iDEAL.\n* `google_pay` - Payments made via Google Pay.\n* `sofort` - Payments made via Sofort.\n* `bancontact` - Payments made via Bancontact Card.\n* `giropay` - Payments made via giropay.\n* `dotpay` - Payments made via Dotpay.\n* `upi` - UPI Payments.\n* `netbanking_emandates` - Netbanking (eMandates) Payments.\n* `venmo` - Payments made via Venmo\n* `pay_to` - Payments made via PayTo\n* `faster_payments` - Payments made via Faster Payments\n* `sepa_instant_transfer` - Payments made via Sepa Instant Transfer\n* `automated_bank_transfer` - Represents virtual bank account using which the payment will be done.\n* `klarna_pay_now` - Payments made via Klarna Pay Now\n* `online_banking_poland` - Payments made via Online Banking Poland\n* `payconiq_by_bancontact` - Payments made via Payconiq by Bancontact\n* `electronic_payment_standard` - Payments made via Electronic Payment Standard.\n* `kbc_payment_button` - Payments made via KBC Payment Button.\n* `pay_by_bank` - Payments made via Pay By Bank.\n* `trustly` - Payments made via Trustly.\n* `stablecoin` - Payments made via Stablecoin\n* `kakao_pay` - Payments made via Kakao Pay\n* `naver_pay` - Payments made via Naver Pay\n* `revolut_pay` - Payments made via Revolut Pay\n* `cash_app_pay` - Payments made via Cash App Pay\n* `twint` - Payments made via Twint\n* `go_pay` - Payments made via Go Pay\n* `grab_pay` - Payments made via Grab Pay\n* `pay_co` - Payments made via Pay Co\n* `after_pay` - Payments made via After pay\n* `swish` - Payments made via Swish\n* `payme` - Payments made via PayMe\n* `pix` - Payments made via Pix\n* `klarna` - Payments made via Klarna\n* `alipay_hk` - Payments made via Alipay HK\n* `paypay` - Payments made via PayPay\n* `gcash` - Payments made via GCash\n* `south_korean_cards` - Payments made via South Korean Cards\n* `paynow` - Payments made via PayNow\n* `bizum` - Payments made via Bizum\n* `promptpay` - Payments made via PromptPay\n* `dana` - Payments made via Dana\n* `touch_n_go` - Payments made via Touch 'n Go\n* `tamara` - Payments made via Tamara\n* `qpay` - Payments made via Qpay\n* `ovo` - Payments made via OVO.\n* `momo` - Payments made via MoMo.\n* `mercado_pago` - Payments made via Mercado Pago.\n* `nequi` - Payments made via Nequi.\n* `nupay` - Payments made via NuPay.\n* `picpay` - Payments made via PicPay.\n* `thai_qr` - Payments made via Thai QR.\n* `blik` - Payments made via BLIK.\n* `fpx` - Payments made via FPX.\n* `wero` - Payments made via Wero.\n* `p24` - Payments made via Przelewy24 (P24).\n* `affirm_pay` - Payments made via Affirm Pay.\n* `rakuten_pay` - Payments made via Rakuten Pay.\n",
                examples: [null],
              })
              .exactOptional(),
          })
          .meta({ examples: ['card'], deprecated: false })
          .exactOptional(),
        status: z
          .object({
            is: z
              .enum(['valid', 'expiring', 'expired', 'invalid', 'pending_verification'])
              .meta({
                description:
                  "* `valid` - A payment source that is valid and active.\n* `expiring` - A payment source that is expiring (like card's status based on its expiry date).\n* `expired` - A payment source that has expired\n* `invalid` - The billing agreement cannot be used. It might become valid again either automatically or due to  customer action.\n* `pending_verification` - The payment source needs to be verified",
                examples: [null],
              })
              .exactOptional(),
            is_not: z
              .enum(['valid', 'expiring', 'expired', 'invalid', 'pending_verification'])
              .meta({
                description:
                  "* `valid` - A payment source that is valid and active.\n* `expiring` - A payment source that is expiring (like card's status based on its expiry date).\n* `expired` - A payment source that has expired\n* `invalid` - The billing agreement cannot be used. It might become valid again either automatically or due to  customer action.\n* `pending_verification` - The payment source needs to be verified",
                examples: [null],
              })
              .exactOptional(),
            in: z
              .enum(['valid', 'expiring', 'expired', 'invalid', 'pending_verification'])
              .meta({
                description:
                  "* `valid` - A payment source that is valid and active.\n* `expiring` - A payment source that is expiring (like card's status based on its expiry date).\n* `expired` - A payment source that has expired\n* `invalid` - The billing agreement cannot be used. It might become valid again either automatically or due to  customer action.\n* `pending_verification` - The payment source needs to be verified",
                examples: [null],
              })
              .exactOptional(),
            not_in: z
              .enum(['valid', 'expiring', 'expired', 'invalid', 'pending_verification'])
              .meta({
                description:
                  "* `valid` - A payment source that is valid and active.\n* `expiring` - A payment source that is expiring (like card's status based on its expiry date).\n* `expired` - A payment source that has expired\n* `invalid` - The billing agreement cannot be used. It might become valid again either automatically or due to  customer action.\n* `pending_verification` - The payment source needs to be verified",
                examples: [null],
              })
              .exactOptional(),
          })
          .meta({ examples: ['valid'], deprecated: false })
          .exactOptional(),
        updated_at: z
          .object({
            after: z
              .string()
              .regex(/^\d{10}$/)
              .meta({ examples: [null] })
              .exactOptional(),
            before: z
              .string()
              .regex(/^\d{10}$/)
              .meta({ examples: [null] })
              .exactOptional(),
            on: z
              .string()
              .regex(/^\d{10}$/)
              .meta({ examples: [null] })
              .exactOptional(),
            between: z
              .string()
              .regex(/^\[\d{10},\d{10}\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: ['1435054328'], deprecated: false })
          .exactOptional(),
        created_at: z
          .object({
            after: z
              .string()
              .regex(/^\d{10}$/)
              .meta({ examples: [null] })
              .exactOptional(),
            before: z
              .string()
              .regex(/^\d{10}$/)
              .meta({ examples: [null] })
              .exactOptional(),
            on: z
              .string()
              .regex(/^\d{10}$/)
              .meta({ examples: [null] })
              .exactOptional(),
            between: z
              .string()
              .regex(/^\[\d{10},\d{10}\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: ['1435054328'], deprecated: false })
          .exactOptional(),
        sort_by: z
          .looseObject({
            asc: z
              .enum(['created_at', 'updated_at'])
              .meta({ examples: [null] })
              .exactOptional(),
            desc: z
              .enum(['created_at', 'updated_at'])
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          list: z
            .array(
              z
                .object({
                  payment_source: PaymentSourceSchema.meta({
                    description: 'Resource object representing payment_source',
                  }),
                })
                .meta({ examples: [null] }),
            )
            .meta({ examples: [null] }),
          next_offset: z
            .string()
            .max(1000)
            .meta({
              description:
                'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
              examples: [null],
            })
            .exactOptional(),
        })
        .meta({ examples: [null] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentSourcesCustPaymentSourceIdExportPaymentSource: t.procedure
    .input(z.object({ 'cust-payment-source-id': z.string() }))
    .output(
      z
        .object({
          third_party_payment_method: ThirdPartyPaymentMethodSchema.meta({
            description: 'Resource object representing third_party_payment_method\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentSourcesCreateUsingPaymentIntent: t.procedure
    .output(
      z
        .object({
          customer: CustomerSchema.meta({ description: 'Resource object representing customer\n' }),
          payment_source: PaymentSourceSchema.meta({
            description: 'Resource object representing payment_source\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPaymentSourcesCustPaymentSourceId: t.procedure
    .input(z.object({ 'cust-payment-source-id': z.string() }))
    .output(
      z
        .object({
          payment_source: PaymentSourceSchema.meta({
            description: 'Resource object representing payment_source\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentSourcesCreateVoucherPaymentSource: t.procedure
    .output(
      z
        .object({
          customer: CustomerSchema.meta({ description: 'Resource object representing customer\n' }),
          payment_source: PaymentSourceSchema.meta({
            description: 'Resource object representing payment_source\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentSourcesCreateUsingTempToken: t.procedure
    .output(
      z
        .object({
          customer: CustomerSchema.meta({ description: 'Resource object representing customer\n' }),
          payment_source: PaymentSourceSchema.meta({
            description: 'Resource object representing payment_source\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentSourcesCustPaymentSourceIdUpdateCard: t.procedure
    .input(z.object({ 'cust-payment-source-id': z.string() }))
    .output(
      z
        .object({
          customer: CustomerSchema.meta({ description: 'Resource object representing customer\n' }),
          payment_source: PaymentSourceSchema.meta({
            description: 'Resource object representing payment_source\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentSourcesCustPaymentSourceIdSwitchGatewayAccount: t.procedure
    .input(z.object({ 'cust-payment-source-id': z.string() }))
    .output(
      z
        .object({
          customer: CustomerSchema.meta({ description: 'Resource object representing customer\n' }),
          payment_source: PaymentSourceSchema.meta({
            description: 'Resource object representing payment_source\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentSourcesCreateUsingToken: t.procedure
    .output(
      z
        .object({
          customer: CustomerSchema.meta({ description: 'Resource object representing customer\n' }),
          payment_source: PaymentSourceSchema.meta({
            description: 'Resource object representing payment_source\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentSourcesCustPaymentSourceIdDeleteLocal: t.procedure
    .input(z.object({ 'cust-payment-source-id': z.string() }))
    .output(
      z
        .object({
          customer: CustomerSchema.meta({ description: 'Resource object representing customer\n' }),
          payment_source: PaymentSourceSchema.meta({
            description: 'Resource object representing payment_source\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentSourcesCreateBankAccount: t.procedure
    .output(
      z
        .object({
          customer: CustomerSchema.meta({ description: 'Resource object representing customer\n' }),
          payment_source: PaymentSourceSchema.meta({
            description: 'Resource object representing payment_source\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentSourcesCustPaymentSourceIdUpdateBankAccount: t.procedure
    .input(z.object({ 'cust-payment-source-id': z.string() }))
    .output(
      z
        .object({
          customer: CustomerSchema.meta({ description: 'Resource object representing customer\n' }),
          payment_source: PaymentSourceSchema.meta({
            description: 'Resource object representing payment_source\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
