import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  AddressDataDtoSchema,
  CartItemDtoSchema,
  InvoiceInformationDtoSchema,
  LinkCreateRequestSchema,
  LinkResponseSchema,
  PageLinkResponseSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1PaymentLinks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          limit: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(25)),
          ),
          merchantId: Schema.String.check(Schema.isPattern(/[0-9]+/)),
          accountId: Schema.String.check(Schema.isPattern(/[0-9]+/)),
          portalId: Schema.String.check(Schema.isPattern(/[0-9]+/)),
          mode: Schema.String.check(Schema.isPattern(/live|test/)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageLinkResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PaymentLinks: t.procedure
    .input(Schema.toStandardSchemaV1(LinkCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(LinkResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PaymentLinksLinkId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          linkId: Schema.String.check(Schema.isPattern(/[0N1RWU4X6F8Z9ALBQC3EG5HJKM2PS7TVDY]{32}/)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PaymentLinksLinkId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          linkId: Schema.String.check(Schema.isPattern(/[0N1RWU4X6F8Z9ALBQC3EG5HJKM2PS7TVDY]{32}/)),
          accountId: Schema.String.check(Schema.isPattern(/[0-9]+/)).annotate({
            description: 'identifier for the subaccount',
            jsonSchemaExamples: ['12345'],
          }),
          active: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
            description: 'link activation status',
            jsonSchemaExamples: [true],
          }),
          backgroundImage: Schema.optionalKey(
            Schema.String.annotate({
              description: 'backgroundImage css property',
              jsonSchemaExamples: ['linear-gradient(to bottom right, #ffffff, #3295d6)'],
            }),
          ),
          billing: Schema.optionalKey(AddressDataDtoSchema),
          currency: Schema.Literals([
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
          ]).annotate({ description: 'currency code', jsonSchemaExamples: ['EUR'] }),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description: 'free format description of the payment',
              jsonSchemaExamples: ['This payment is awesome!!'],
            }),
          ),
          email: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 4, {
                expected: 'a string of at least 4 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 254, {
                expected: 'a string of at most 254 characters',
              }),
            ).annotate({ description: 'email the invoice should be delivered to' }),
          ),
          errorUrl: Schema.optionalKey(
            Schema.String.annotate({ description: 'final redirect after a final payment' }),
          ),
          expiration: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({
              description:
                'link expiration date, the link will only be executable until end of that day',
              jsonSchemaExamples: ['2020-02-20'],
            }),
          ),
          intent: Schema.Literals(['authorization', 'preauthorization'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('authorization')))
            .annotate({ description: 'designates the type of transaction that will be created' }),
          invoiceInformation: Schema.optionalKey(InvoiceInformationDtoSchema),
          language: Schema.optionalKey(
            Schema.Literals(['de_DE', 'en_US']).annotate({
              description: 'link ISO language code',
              jsonSchemaExamples: ['en_US'],
            }),
          ),
          logo: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'logo url',
              jsonSchemaExamples: [
                'https://www.payone.com/wp-content/uploads/2018/12/Payone-Logo-2020.jpg',
              ],
            }),
          ),
          merchantId: Schema.String.check(Schema.isPattern(/[0-9]+/)).annotate({
            description: 'identifier for the merchant',
            jsonSchemaExamples: ['12345'],
          }),
          mode: Schema.Literals(['live', 'test']).annotate({
            description: 'execution mode',
            jsonSchemaExamples: ['live'],
          }),
          notifyUrl: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Url where the notification will be send after link was executed',
            }),
          ),
          paymentMethods: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              ]).annotate({
                description: 'available payment methods',
                jsonSchemaExamples: ['visa'],
              }),
            ).annotate({
              description: 'list of available payment methods',
              jsonSchemaExamples: [['visa', 'mastercard']],
            }),
          ),
          portalId: Schema.String.check(Schema.isPattern(/[0-9]+/)).annotate({
            description: 'identifier for the portal',
            jsonSchemaExamples: ['1234567'],
          }),
          reference: Schema.String.check(Schema.isPattern(/[0-9a-zA-Z.\\-_\/]{1,20}/)).annotate({
            description: 'payment reference number, has to be unique per merchant and mode',
            jsonSchemaExamples: ['payment_1'],
          }),
          shipping: Schema.optionalKey(AddressDataDtoSchema),
          shoppingCart: Schema.Array(CartItemDtoSchema).check(
            Schema.isMinLength(1),
            Schema.isMaxLength(400),
          ),
          successUrl: Schema.optionalKey(
            Schema.String.annotate({ description: 'final redirect after a successful payment' }),
          ),
          userId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/[0-9]+/)).annotate({
              description: 'identifier for the user',
              jsonSchemaExamples: ['12345678'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
