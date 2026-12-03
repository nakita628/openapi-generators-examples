import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BatchInputExchangeRateCreateRequestSchema,
  BatchInputExchangeRateUpdateRequestSchema,
  BatchInputPublicObjectIdSchema,
  BatchResponseExchangeRateSchema,
  CentralExchangeRatesInformationSchema,
  CollectionResponseCurrencyCodeInfoNoPagingSchema,
  CollectionResponseExchangeRateForwardPagingSchema,
  CollectionResponseExchangeRateNoPagingSchema,
  CompanyCurrencySchema,
  CompanyCurrencyUpdateRequestSchema,
  CurrencyCreateRequestSchema,
  CurrencyPairUpdateSchema,
  ExchangeRateCreateRequestSchema,
  ExchangeRateSchema,
} from '../components'

const t = initTRPC.create()

export const settingsRouter = t.router({
  postSettingsCurrencies202609CentralFxRatesAddCurrency: t.procedure
    .input(CurrencyCreateRequestSchema)
    .output(ExchangeRateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsCurrencies202609CentralFxRatesInformation: t.procedure
    .output(CentralExchangeRatesInformationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsCurrencies202609CentralFxRatesUnsupportedCurrencies: t.procedure
    .output(CollectionResponseCurrencyCodeInfoNoPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsCurrencies202609Codes: t.procedure
    .output(CollectionResponseCurrencyCodeInfoNoPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsCurrencies202609CompanyCurrency: t.procedure
    .output(CompanyCurrencySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSettingsCurrencies202609CompanyCurrency: t.procedure
    .input(CompanyCurrencyUpdateRequestSchema)
    .output(CompanyCurrencySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsCurrencies202609ExchangeRates: t.procedure
    .input(
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        fromCurrencyCode: z
          .enum([
            'AED',
            'AFN',
            'ALL',
            'AMD',
            'ANG',
            'AOA',
            'ARS',
            'AUD',
            'AWG',
            'AZN',
            'BAM',
            'BBD',
            'BDT',
            'BGN',
            'BHD',
            'BIF',
            'BMD',
            'BND',
            'BOB',
            'BOV',
            'BRL',
            'BSD',
            'BTN',
            'BWP',
            'BYN',
            'BZD',
            'CAD',
            'CDF',
            'CHE',
            'CHF',
            'CHW',
            'CLF',
            'CLP',
            'CNY',
            'COP',
            'COU',
            'CRC',
            'CUC',
            'CUP',
            'CVE',
            'CZK',
            'DJF',
            'DKK',
            'DOP',
            'DZD',
            'EGP',
            'ERN',
            'ETB',
            'EUR',
            'FJD',
            'FKP',
            'GBP',
            'GEL',
            'GHS',
            'GIP',
            'GMD',
            'GNF',
            'GTQ',
            'GYD',
            'HKD',
            'HNL',
            'HRK',
            'HTG',
            'HUF',
            'IDR',
            'ILS',
            'INR',
            'IQD',
            'IRR',
            'ISK',
            'JMD',
            'JOD',
            'JPY',
            'KES',
            'KGS',
            'KHR',
            'KMF',
            'KPW',
            'KRW',
            'KWD',
            'KYD',
            'KZT',
            'LAK',
            'LBP',
            'LKR',
            'LRD',
            'LSL',
            'LYD',
            'MAD',
            'MDL',
            'MGA',
            'MKD',
            'MMK',
            'MNT',
            'MOP',
            'MRU',
            'MUR',
            'MVR',
            'MWK',
            'MXN',
            'MXV',
            'MYR',
            'MZN',
            'NAD',
            'NGN',
            'NIO',
            'NOK',
            'NPR',
            'NZD',
            'OMR',
            'PAB',
            'PEN',
            'PGK',
            'PHP',
            'PKR',
            'PLN',
            'PYG',
            'QAR',
            'RON',
            'RSD',
            'RUB',
            'RWF',
            'SAR',
            'SBD',
            'SCR',
            'SDG',
            'SEK',
            'SGD',
            'SHP',
            'SLL',
            'SOS',
            'SRD',
            'SSP',
            'STN',
            'SVC',
            'SYP',
            'SZL',
            'THB',
            'TJS',
            'TMT',
            'TND',
            'TOP',
            'TRY',
            'TTD',
            'TWD',
            'TZS',
            'UAH',
            'UGX',
            'USD',
            'USN',
            'UYI',
            'UYU',
            'UZS',
            'VEF',
            'VND',
            'VUV',
            'WST',
            'XAF',
            'XAG',
            'XAU',
            'XBA',
            'XBB',
            'XBC',
            'XBD',
            'XCD',
            'XDR',
            'XOF',
            'XPD',
            'XPF',
            'XPT',
            'XSU',
            'XUA',
            'YER',
            'ZAR',
            'ZMW',
            'ZWL',
          ])
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .int32()
          .default(100)
          .meta({ examples: [null] })
          .exactOptional(),
        toCurrencyCode: z
          .enum([
            'AED',
            'AFN',
            'ALL',
            'AMD',
            'ANG',
            'AOA',
            'ARS',
            'AUD',
            'AWG',
            'AZN',
            'BAM',
            'BBD',
            'BDT',
            'BGN',
            'BHD',
            'BIF',
            'BMD',
            'BND',
            'BOB',
            'BOV',
            'BRL',
            'BSD',
            'BTN',
            'BWP',
            'BYN',
            'BZD',
            'CAD',
            'CDF',
            'CHE',
            'CHF',
            'CHW',
            'CLF',
            'CLP',
            'CNY',
            'COP',
            'COU',
            'CRC',
            'CUC',
            'CUP',
            'CVE',
            'CZK',
            'DJF',
            'DKK',
            'DOP',
            'DZD',
            'EGP',
            'ERN',
            'ETB',
            'EUR',
            'FJD',
            'FKP',
            'GBP',
            'GEL',
            'GHS',
            'GIP',
            'GMD',
            'GNF',
            'GTQ',
            'GYD',
            'HKD',
            'HNL',
            'HRK',
            'HTG',
            'HUF',
            'IDR',
            'ILS',
            'INR',
            'IQD',
            'IRR',
            'ISK',
            'JMD',
            'JOD',
            'JPY',
            'KES',
            'KGS',
            'KHR',
            'KMF',
            'KPW',
            'KRW',
            'KWD',
            'KYD',
            'KZT',
            'LAK',
            'LBP',
            'LKR',
            'LRD',
            'LSL',
            'LYD',
            'MAD',
            'MDL',
            'MGA',
            'MKD',
            'MMK',
            'MNT',
            'MOP',
            'MRU',
            'MUR',
            'MVR',
            'MWK',
            'MXN',
            'MXV',
            'MYR',
            'MZN',
            'NAD',
            'NGN',
            'NIO',
            'NOK',
            'NPR',
            'NZD',
            'OMR',
            'PAB',
            'PEN',
            'PGK',
            'PHP',
            'PKR',
            'PLN',
            'PYG',
            'QAR',
            'RON',
            'RSD',
            'RUB',
            'RWF',
            'SAR',
            'SBD',
            'SCR',
            'SDG',
            'SEK',
            'SGD',
            'SHP',
            'SLL',
            'SOS',
            'SRD',
            'SSP',
            'STN',
            'SVC',
            'SYP',
            'SZL',
            'THB',
            'TJS',
            'TMT',
            'TND',
            'TOP',
            'TRY',
            'TTD',
            'TWD',
            'TZS',
            'UAH',
            'UGX',
            'USD',
            'USN',
            'UYI',
            'UYU',
            'UZS',
            'VEF',
            'VND',
            'VUV',
            'WST',
            'XAF',
            'XAG',
            'XAU',
            'XBA',
            'XBB',
            'XBC',
            'XBD',
            'XCD',
            'XDR',
            'XOF',
            'XPD',
            'XPF',
            'XPT',
            'XSU',
            'XUA',
            'YER',
            'ZAR',
            'ZMW',
            'ZWL',
          ])
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(CollectionResponseExchangeRateForwardPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsCurrencies202609ExchangeRates: t.procedure
    .input(ExchangeRateCreateRequestSchema)
    .output(ExchangeRateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsCurrencies202609ExchangeRatesBatchCreate: t.procedure
    .input(BatchInputExchangeRateCreateRequestSchema)
    .output(BatchResponseExchangeRateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsCurrencies202609ExchangeRatesBatchRead: t.procedure
    .input(BatchInputPublicObjectIdSchema)
    .output(BatchResponseExchangeRateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsCurrencies202609ExchangeRatesBatchUpdate: t.procedure
    .input(BatchInputExchangeRateUpdateRequestSchema)
    .output(BatchResponseExchangeRateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsCurrencies202609ExchangeRatesCurrent: t.procedure
    .output(CollectionResponseExchangeRateNoPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsCurrencies202609ExchangeRatesUpdateVisibility: t.procedure
    .input(CurrencyPairUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsCurrencies202609ExchangeRatesExchangeRateId: t.procedure
    .input(z.object({ exchangeRateId: z.string().meta({ examples: [null] }) }))
    .output(ExchangeRateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSettingsCurrencies202609ExchangeRatesExchangeRateId: t.procedure
    .input(
      z.object({
        exchangeRateId: z.string().meta({ examples: [null] }),
        conversionRate: z
          .number()
          .meta({
            description:
              'The updated conversion rate between the to and from currency code of this exchange rate.',
            examples: [null],
          }),
        effectiveAt: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The date the exchange rate is in effect.', examples: [null] })
          .exactOptional(),
      }),
    )
    .output(ExchangeRateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
