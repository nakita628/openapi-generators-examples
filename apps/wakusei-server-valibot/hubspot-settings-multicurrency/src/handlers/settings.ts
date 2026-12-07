import { os } from '@orpc/server'
import * as v from 'valibot'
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

export const postSettingsCurrencies202609CentralFxRatesAddCurrency = os
  .route({
    method: 'POST',
    path: '/settings/currencies/2026-09/central-fx-rates/add-currency',
    tags: ['Central FX rates'],
    summary: 'Add a new currency with central exchange rates.',
    description:
      'Create a new currency with central exchange rates in the portal. Unsupported currencies cannot be added here.',
    successDescription: 'successful operation',
  })
  .input(CurrencyCreateRequestSchema)
  .output(ExchangeRateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsCurrencies202609CentralFxRatesInformation = os
  .route({
    method: 'GET',
    path: '/settings/currencies/2026-09/central-fx-rates/information',
    tags: ['Central FX rates'],
    summary: 'Retrieve information about the central exchange rates feature.',
    description:
      'Retrieve details on whether the central exchange rates feature is enabled for the portal.',
    successDescription: 'successful operation',
  })
  .output(CentralExchangeRatesInformationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsCurrencies202609CentralFxRatesUnsupportedCurrencies = os
  .route({
    method: 'GET',
    path: '/settings/currencies/2026-09/central-fx-rates/unsupported-currencies',
    tags: ['Central FX rates'],
    summary: 'Retrieve currencies not supported by central exchange rates.',
    description:
      'Retrieve a list of currency codes that are not supported by the central exchange rates. Unsupported currencies will need to be manually updated.',
    successDescription: 'successful operation',
  })
  .output(CollectionResponseCurrencyCodeInfoNoPagingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsCurrencies202609Codes = os
  .route({
    method: 'GET',
    path: '/settings/currencies/2026-09/codes',
    tags: ['Basic'],
    summary: 'Get all currency codes',
    description: 'Retrieve a list of all available currency codes and their names.',
    successDescription: 'successful operation',
  })
  .output(CollectionResponseCurrencyCodeInfoNoPagingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsCurrencies202609CompanyCurrency = os
  .route({
    method: 'GET',
    path: '/settings/currencies/2026-09/company-currency',
    tags: ['Basic'],
    summary: 'Get the company currency',
    description:
      'Get the details for the company currency. The company currency is used in deal totals, reports, and the default currency for new deals.',
    successDescription: 'successful operation',
  })
  .output(CompanyCurrencySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSettingsCurrencies202609CompanyCurrency = os
  .route({
    method: 'PUT',
    path: '/settings/currencies/2026-09/company-currency',
    tags: ['Basic'],
    summary: 'Set or update the company currency.',
    description: 'Set or update the primary company currency.',
    successDescription: 'successful operation',
  })
  .input(CompanyCurrencyUpdateRequestSchema)
  .output(CompanyCurrencySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsCurrencies202609ExchangeRates = os
  .route({
    method: 'GET',
    path: '/settings/currencies/2026-09/exchange-rates',
    tags: ['Exchange rates'],
    summary: 'Get exchange rates',
    description: 'Get a list of exchange rates',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      after: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      fromCurrencyCode: v.optional(
        v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: [null] }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                examples: [null],
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '100',
          ),
          v.metadata({ examples: [null], default: 100 }),
        ),
      ),
      toCurrencyCode: v.optional(
        v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
  )
  .output(CollectionResponseExchangeRateForwardPagingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsCurrencies202609ExchangeRates = os
  .route({
    method: 'POST',
    path: '/settings/currencies/2026-09/exchange-rates',
    tags: ['Exchange rates'],
    summary: 'Add a new exchange rate',
    description: 'Create a new exchange rate with specified conversion rate and currency codes.',
    successDescription: 'successful operation',
  })
  .input(ExchangeRateCreateRequestSchema)
  .output(ExchangeRateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsCurrencies202609ExchangeRatesBatchCreate = os
  .route({
    method: 'POST',
    path: '/settings/currencies/2026-09/exchange-rates/batch/create',
    tags: ['Batch'],
    summary: 'Create multiple exchange rates',
    description: 'Create multiple exchange rates in a single request.',
    successStatus: 201,
    successDescription: 'successful operation',
  })
  .input(BatchInputExchangeRateCreateRequestSchema)
  .output(BatchResponseExchangeRateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsCurrencies202609ExchangeRatesBatchRead = os
  .route({
    method: 'POST',
    path: '/settings/currencies/2026-09/exchange-rates/batch/read',
    tags: ['Batch'],
    summary: 'Retrieve multiple rates',
    description:
      'Retrieve the details of multiple exchange rates in a single request, specified by their IDs.',
    successDescription: 'successful operation',
  })
  .input(BatchInputPublicObjectIdSchema)
  .output(BatchResponseExchangeRateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsCurrencies202609ExchangeRatesBatchUpdate = os
  .route({
    method: 'POST',
    path: '/settings/currencies/2026-09/exchange-rates/batch/update',
    tags: ['Batch'],
    summary: 'Update multiple exchange rates',
    description: 'Update the conversion rates for multiple exchange rates in a batch operation.',
    successDescription: 'successful operation',
  })
  .input(BatchInputExchangeRateUpdateRequestSchema)
  .output(BatchResponseExchangeRateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsCurrencies202609ExchangeRatesCurrent = os
  .route({
    method: 'GET',
    path: '/settings/currencies/2026-09/exchange-rates/current',
    tags: ['Exchange rates'],
    summary: 'Get all current exchange rates',
    description: 'Retrieve all current exchange rates for all currency pairs.',
    successDescription: 'successful operation',
  })
  .output(CollectionResponseExchangeRateNoPagingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsCurrencies202609ExchangeRatesUpdateVisibility = os
  .route({
    method: 'POST',
    path: '/settings/currencies/2026-09/exchange-rates/update-visibility',
    tags: ['Exchange rates'],
    summary: 'Change the visibility of a specific currency pairs',
    description:
      'Change the visibility setting for a currency pair. This will hide or display a currency pair for users in the HubSpot app.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(CurrencyPairUpdateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsCurrencies202609ExchangeRatesExchangeRateId = os
  .route({
    method: 'GET',
    path: '/settings/currencies/2026-09/exchange-rates/{exchangeRateId}',
    tags: ['Exchange rates'],
    summary: 'Get the details for a specific exchange rate',
    description: 'Retrieve the details for a specific exchange rate specified by its ID.',
    successDescription: 'successful operation',
  })
  .input(v.object({ exchangeRateId: v.pipe(v.string(), v.metadata({ examples: [null] })) }))
  .output(ExchangeRateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSettingsCurrencies202609ExchangeRatesExchangeRateId = os
  .route({
    method: 'PATCH',
    path: '/settings/currencies/2026-09/exchange-rates/{exchangeRateId}',
    tags: ['Exchange rates'],
    summary: 'Update a conversion rate',
    description: 'Update an existing conversion rate, specified by its ID.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      exchangeRateId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      conversionRate: v.pipe(
        v.number(),
        v.description(
          'The updated conversion rate between the to and from currency code of this exchange rate.',
        ),
        v.metadata({ examples: [null] }),
      ),
      effectiveAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date the exchange rate is in effect.'),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
  )
  .output(ExchangeRateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
