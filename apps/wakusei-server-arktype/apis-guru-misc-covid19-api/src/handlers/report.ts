import { os } from '@orpc/server'
import { type } from 'arktype'

export const getReportCountryAll = os
  .route({
    method: 'GET',
    path: '/report/country/all',
    tags: ['Country'],
    summary: 'getDailyReportAllCountries',
    description:
      'Get daily report for all countries. Date is mandatory parametar. Date format is by ISO 8601 standard, but you can provide different format with date-format parameter.',
    successDescription: 'Daily report for COVID-19 for selected country.',
  })
  .input(
    type({
      date: type('string'),
      'date-format?': type("'YYYY-MM-DD' | 'YYYY-DD-MM' | 'DD-MM-YYYY' | 'MM-DD-YYYY'"),
      'format?': type("'json' | 'xml'"),
    }),
  )
  .output(
    type(
      type({
        'country?': 'string',
        'date?': 'string',
        'latitude?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'longitude?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'province?': type(
          type({
            'active?': 'number.integer',
            'confirmed?': 'number.integer',
            'deaths?': 'number.integer',
            'recovered?': 'number.integer',
          }),
        ).array(),
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportCountryCode = os
  .route({
    method: 'GET',
    path: '/report/country/code',
    tags: ['Country'],
    summary: 'getDailyReportByCountryCode',
    description:
      'Get daily report for specific country. Country code and date are mandatory in parametars. Country code is in ISO 3166-1 standard. It can be 2 chars (Alpha-2) or 3 chars (Alpha-3) type. Date format is by ISO 8601 standard, but you can provide different format with date-format parameter',
    successDescription: 'Daily report for COVID-19 for selected country.',
  })
  .input(
    type({
      code: type('string'),
      date: type('string'),
      'date-format?': type("'YYYY-MM-DD' | 'YYYY-DD-MM' | 'DD-MM-YYYY' | 'MM-DD-YYYY'"),
      'format?': type("'json' | 'xml'"),
    }),
  )
  .output(
    type(
      type({
        'country?': 'string',
        'date?': 'string',
        'latitude?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'longitude?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'province?': type(
          type({
            'active?': 'number.integer',
            'confirmed?': 'number.integer',
            'deaths?': 'number.integer',
            'recovered?': 'number.integer',
          }),
        ).array(),
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportCountryName = os
  .route({
    method: 'GET',
    path: '/report/country/name',
    tags: ['Country'],
    summary: 'getDailyReportByCountryName',
    description:
      'Get daily report for specific country. Country name and date are mandatory in parametars. Date format is by ISO 8601 standard, but you can provide different format with date-format parameter',
    successDescription: 'Daily report for COVID-19 for selected country.',
  })
  .input(
    type({
      name: type('string'),
      date: type('string'),
      'date-format?': type("'YYYY-MM-DD' | 'YYYY-DD-MM' | 'DD-MM-YYYY' | 'MM-DD-YYYY'"),
      'format?': type("'json' | 'xml'"),
    }),
  )
  .output(
    type(
      type({
        'country?': 'string',
        'date?': 'string',
        'latitude?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'longitude?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'province?': type(
          type({
            'active?': 'number.integer',
            'confirmed?': 'number.integer',
            'deaths?': 'number.integer',
            'recovered?': 'number.integer',
          }),
        ).array(),
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportTotals = os
  .route({
    method: 'GET',
    path: '/report/totals',
    tags: ['Totals'],
    summary: 'getDailyReportTotals',
    description: 'Get daily report data for whole world.',
    successDescription: 'Data about COVID-19 for whole world',
  })
  .input(
    type({
      'date?': type('string'),
      'date-format?': type("'YYYY-MM-DD' | 'YYYY-DD-MM' | 'DD-MM-YYYY' | 'MM-DD-YYYY'"),
      'format?': type("'json' | 'xml'"),
    }),
  )
  .output(
    type(
      type({
        'active?': 'number.integer',
        'confirmed?': 'number.integer',
        'critical?': 'number.integer',
        'date?': 'string',
        'deaths?': 'number.integer',
        'recovered?': 'number.integer',
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
