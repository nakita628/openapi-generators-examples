import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AddressDataDtoSchema,
  CartItemDtoSchema,
  InvoiceInformationDtoSchema,
  LinkCreateRequestSchema,
  LinkResponseSchema,
  PageLinkResponseSchema,
} from './components'

export const contract = {
  getV1PaymentLinks: oc
    .route({
      method: 'GET',
      path: '/v1/payment-links',
      tags: ['Link Management'],
      summary: 'List all payment links.',
      successDescription: 'default response',
    })
    .input(
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(25)
          .exactOptional(),
        merchantId: z.string().regex(/[0-9]+/),
        accountId: z.string().regex(/[0-9]+/),
        portalId: z.string().regex(/[0-9]+/),
        mode: z.string().regex(/live|test/),
      }),
    )
    .output(PageLinkResponseSchema),
  postV1PaymentLinks: oc
    .route({
      method: 'POST',
      path: '/v1/payment-links',
      tags: ['Link Management'],
      summary: 'Create a payment link.',
      successDescription: 'default response',
    })
    .input(LinkCreateRequestSchema)
    .output(LinkResponseSchema),
  getV1PaymentLinksLinkId: oc
    .route({
      method: 'GET',
      path: '/v1/payment-links/{linkId}',
      tags: ['Link Management'],
      summary: 'Get payment link by id.',
      successDescription: 'default response',
    })
    .input(z.object({ linkId: z.string().regex(/[0N1RWU4X6F8Z9ALBQC3EG5HJKM2PS7TVDY]{32}/) }))
    .output(LinkResponseSchema),
  putV1PaymentLinksLinkId: oc
    .route({
      method: 'PUT',
      path: '/v1/payment-links/{linkId}',
      tags: ['Link Management'],
      summary: 'Update a payment link.',
      successDescription: 'default response',
    })
    .input(
      z.object({
        linkId: z.string().regex(/[0N1RWU4X6F8Z9ALBQC3EG5HJKM2PS7TVDY]{32}/),
        accountId: z
          .string()
          .regex(/[0-9]+/)
          .meta({ description: 'identifier for the subaccount', examples: ['12345'] }),
        active: z
          .boolean()
          .default(true)
          .meta({ description: 'link activation status', examples: [true] })
          .exactOptional(),
        backgroundImage: z
          .string()
          .meta({
            description: 'backgroundImage css property',
            examples: ['linear-gradient(to bottom right, #ffffff, #3295d6)'],
          })
          .exactOptional(),
        billing: AddressDataDtoSchema.exactOptional(),
        currency: z
          .enum([
            'ALL',
            'DZD',
            'ARS',
            'AUD',
            'BSD',
            'BHD',
            'BDT',
            'AMD',
            'BBD',
            'BMD',
            'BTN',
            'BOB',
            'BWP',
            'BZD',
            'SBD',
            'BND',
            'MMK',
            'BIF',
            'KHR',
            'CAD',
            'CVE',
            'KYD',
            'LKR',
            'CLP',
            'CNY',
            'COP',
            'KMF',
            'CRC',
            'HRK',
            'CUP',
            'CZK',
            'DKK',
            'DOP',
            'SVC',
            'ETB',
            'ERN',
            'FKP',
            'FJD',
            'DJF',
            'GMD',
            'GIP',
            'GTQ',
            'GNF',
            'GYD',
            'HTG',
            'HNL',
            'HKD',
            'HUF',
            'ISK',
            'INR',
            'IDR',
            'IRR',
            'IQD',
            'ILS',
            'JMD',
            'JPY',
            'KZT',
            'JOD',
            'KES',
            'KPW',
            'KRW',
            'KWD',
            'KGS',
            'LAK',
            'LBP',
            'LSL',
            'LRD',
            'LYD',
            'MOP',
            'MWK',
            'MYR',
            'MVR',
            'MUR',
            'MXN',
            'MNT',
            'MDL',
            'MAD',
            'OMR',
            'NAD',
            'NPR',
            'ANG',
            'AWG',
            'VUV',
            'NZD',
            'NIO',
            'NGN',
            'NOK',
            'PKR',
            'PAB',
            'PGK',
            'PYG',
            'PEN',
            'PHP',
            'QAR',
            'RUB',
            'RWF',
            'SHP',
            'SAR',
            'SCR',
            'SLL',
            'SGD',
            'VND',
            'SOS',
            'ZAR',
            'SSP',
            'SZL',
            'SEK',
            'CHF',
            'SYP',
            'THB',
            'TOP',
            'TTD',
            'AED',
            'TND',
            'UGX',
            'MKD',
            'EGP',
            'GBP',
            'TZS',
            'USD',
            'UYU',
            'UZS',
            'WST',
            'YER',
            'TWD',
            'UYW',
            'VES',
            'MRU',
            'STN',
            'CUC',
            'ZWL',
            'BYN',
            'TMT',
            'GHS',
            'SDG',
            'UYI',
            'RSD',
            'MZN',
            'AZN',
            'RON',
            'CHE',
            'CHW',
            'TRY',
            'XAF',
            'XCD',
            'XOF',
            'XPF',
            'XBA',
            'XBB',
            'XBC',
            'XBD',
            'XAU',
            'XDR',
            'XAG',
            'XPT',
            'XTS',
            'XPD',
            'XUA',
            'ZMW',
            'SRD',
            'MGA',
            'COU',
            'AFN',
            'TJS',
            'AOA',
            'BGN',
            'CDF',
            'BAM',
            'EUR',
            'MXV',
            'UAH',
            'GEL',
            'BOV',
            'PLN',
            'BRL',
            'CLF',
            'XSU',
            'USN',
          ])
          .meta({ description: 'currency code', examples: ['EUR'] }),
        description: z
          .string()
          .min(0)
          .max(255)
          .meta({
            description: 'free format description of the payment',
            examples: ['This payment is awesome!!'],
          })
          .exactOptional(),
        email: z
          .string()
          .min(4)
          .max(254)
          .meta({ description: 'email the invoice should be delivered to' })
          .exactOptional(),
        errorUrl: z
          .string()
          .meta({ description: 'final redirect after a final payment' })
          .exactOptional(),
        expiration: z.iso
          .date()
          .meta({
            description:
              'link expiration date, the link will only be executable until end of that day',
            examples: ['2020-02-20'],
          })
          .exactOptional(),
        intent: z
          .enum(['authorization', 'preauthorization'])
          .default('authorization')
          .meta({ description: 'designates the type of transaction that will be created' })
          .exactOptional(),
        invoiceInformation: InvoiceInformationDtoSchema.exactOptional(),
        language: z
          .enum(['de_DE', 'en_US'])
          .meta({ description: 'link ISO language code', examples: ['en_US'] })
          .exactOptional(),
        logo: z
          .url()
          .meta({
            description: 'logo url',
            examples: ['https://www.payone.com/wp-content/uploads/2018/12/Payone-Logo-2020.jpg'],
          })
          .exactOptional(),
        merchantId: z
          .string()
          .regex(/[0-9]+/)
          .meta({ description: 'identifier for the merchant', examples: ['12345'] }),
        mode: z.enum(['live', 'test']).meta({ description: 'execution mode', examples: ['live'] }),
        notifyUrl: z
          .string()
          .meta({ description: 'Url where the notification will be send after link was executed' })
          .exactOptional(),
        paymentMethods: z
          .array(
            z
              .enum([
                'visa',
                'mastercard',
                'amex',
                'paypal',
                'sofort',
                'paydirekt',
                'postfinance-e',
                'postfinance-card',
                'bancontact',
                'przelewy24',
                'alipay',
                'ideal',
                'eps',
                'giropay',
                'sepa',
              ])
              .meta({ description: 'available payment methods', examples: ['visa'] }),
          )
          .meta({
            description: 'list of available payment methods',
            examples: [['visa', 'mastercard']],
          })
          .exactOptional(),
        portalId: z
          .string()
          .regex(/[0-9]+/)
          .meta({ description: 'identifier for the portal', examples: ['1234567'] }),
        reference: z
          .string()
          .regex(/[0-9a-zA-Z.\\-_\/]{1,20}/)
          .meta({
            description: 'payment reference number, has to be unique per merchant and mode',
            examples: ['payment_1'],
          }),
        shipping: AddressDataDtoSchema.exactOptional(),
        shoppingCart: z.array(CartItemDtoSchema).min(1).max(400),
        successUrl: z
          .string()
          .meta({ description: 'final redirect after a successful payment' })
          .exactOptional(),
        userId: z
          .string()
          .regex(/[0-9]+/)
          .meta({ description: 'identifier for the user', examples: ['12345678'] })
          .exactOptional(),
      }),
    )
    .output(LinkResponseSchema),
}
