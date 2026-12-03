import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        merchantId: type('string').and(/[0-9]+/),
        accountId: type('string').and(/[0-9]+/),
        portalId: type('string').and(/[0-9]+/),
        mode: type('string').and(/live|test/),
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
    .input(type({ linkId: type('string').and(/[0N1RWU4X6F8Z9ALBQC3EG5HJKM2PS7TVDY]{32}/) }))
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
      type({
        linkId: type('string').and(/[0N1RWU4X6F8Z9ALBQC3EG5HJKM2PS7TVDY]{32}/),
        accountId: type('string')
          .and(/[0-9]+/)
          .describe('identifier for the subaccount'),
        'active?': type('boolean').describe('link activation status'),
        'backgroundImage?': type('string').describe('backgroundImage css property'),
        'billing?': AddressDataDtoSchema,
        currency: type
          .enumerated(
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
          )
          .describe('currency code'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('free format description of the payment'),
        'email?': type('string')
          .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
          .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'))
          .describe('email the invoice should be delivered to'),
        'errorUrl?': type('string').describe('final redirect after a final payment'),
        'expiration?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('link expiration date, the link will only be executable until end of that day'),
        'intent?': type("'authorization' | 'preauthorization'").describe(
          'designates the type of transaction that will be created',
        ),
        'invoiceInformation?': InvoiceInformationDtoSchema,
        'language?': type("'de_DE' | 'en_US'").describe('link ISO language code'),
        'logo?': type('string.url').describe('logo url'),
        merchantId: type('string')
          .and(/[0-9]+/)
          .describe('identifier for the merchant'),
        mode: type("'live' | 'test'").describe('execution mode'),
        'notifyUrl?': type('string').describe(
          'Url where the notification will be send after link was executed',
        ),
        'paymentMethods?': type(
          type(
            "'visa' | 'mastercard' | 'amex' | 'paypal' | 'sofort' | 'paydirekt' | 'postfinance-e' | 'postfinance-card' | 'bancontact' | 'przelewy24' | 'alipay' | 'ideal' | 'eps' | 'giropay' | 'sepa'",
          ).describe('available payment methods'),
        )
          .array()
          .describe('list of available payment methods'),
        portalId: type('string')
          .and(/[0-9]+/)
          .describe('identifier for the portal'),
        reference: type('string')
          .and(/[0-9a-zA-Z.\\-_\/]{1,20}/)
          .describe('payment reference number, has to be unique per merchant and mode'),
        'shipping?': AddressDataDtoSchema,
        shoppingCart: type(type(CartItemDtoSchema).array()).and(type('1 <= unknown[] <= 400')),
        'successUrl?': type('string').describe('final redirect after a successful payment'),
        'userId?': type('string')
          .and(/[0-9]+/)
          .describe('identifier for the user'),
      }),
    )
    .output(LinkResponseSchema),
}
