import { os } from '@orpc/server'
import {
  ContinentListSchema,
  CountryListSchema,
  CurrencyListSchema,
  LanguageListSchema,
  LocaleCodeListSchema,
  LocaleSchema,
  PhoneListSchema,
} from '../components'

export const getLocale = os
  .route({
    method: 'GET',
    path: '/locale',
    tags: ['locale'],
    summary: 'Get user locale',
    description:
      'Get the current user location based on IP. Returns an object with user country code, country name, continent name, continent code, ip address and suggested currency. You can use the locale header to get the data in a supported language.\n\n([IP Geolocation by DB-IP](https://db-ip.com))',
    successDescription: 'Locale',
  })
  .output(LocaleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLocaleCodes = os
  .route({
    method: 'GET',
    path: '/locale/codes',
    tags: ['locale'],
    summary: 'List locale codes',
    description:
      'List of all locale codes in [ISO 639-1](https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes).',
    successDescription: 'Locale codes list',
  })
  .output(LocaleCodeListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLocaleContinents = os
  .route({
    method: 'GET',
    path: '/locale/continents',
    tags: ['locale'],
    summary: 'List continents',
    description:
      'List of all continents. You can use the locale header to get the data in a supported language.',
    successDescription: 'Continents List',
  })
  .output(ContinentListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLocaleCountries = os
  .route({
    method: 'GET',
    path: '/locale/countries',
    tags: ['locale'],
    summary: 'List countries',
    description:
      'List of all countries. You can use the locale header to get the data in a supported language.',
    successDescription: 'Countries List',
  })
  .output(CountryListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLocaleCountriesEu = os
  .route({
    method: 'GET',
    path: '/locale/countries/eu',
    tags: ['locale'],
    summary: 'List EU countries',
    description:
      'List of all countries that are currently members of the EU. You can use the locale header to get the data in a supported language.',
    successDescription: 'Countries List',
  })
  .output(CountryListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLocaleCountriesPhones = os
  .route({
    method: 'GET',
    path: '/locale/countries/phones',
    tags: ['locale'],
    summary: 'List countries phone codes',
    description:
      'List of all countries phone codes. You can use the locale header to get the data in a supported language.',
    successDescription: 'Phones List',
  })
  .output(PhoneListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLocaleCurrencies = os
  .route({
    method: 'GET',
    path: '/locale/currencies',
    tags: ['locale'],
    summary: 'List currencies',
    description:
      'List of all currencies, including currency symbol, name, plural, and decimal digits for all major and minor currencies. You can use the locale header to get the data in a supported language.',
    successDescription: 'Currencies List',
  })
  .output(CurrencyListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLocaleLanguages = os
  .route({
    method: 'GET',
    path: '/locale/languages',
    tags: ['locale'],
    summary: 'List languages',
    description:
      'List of all languages classified by ISO 639-1 including 2-letter code, name in English, and name in the respective language.',
    successDescription: 'Languages List',
  })
  .output(LanguageListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
