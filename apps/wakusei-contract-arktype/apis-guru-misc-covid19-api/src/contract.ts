import { oc } from '@orpc/contract'
import { type } from 'arktype'

export const contract = {
  getCountry: oc
    .route({
      method: 'GET',
      path: '/country',
      tags: ['Country'],
      summary: 'getLatestCountryDataByName',
      description:
        'Get latest data for specific country. Country name and format are in parametars.',
      successDescription: 'Latest data about COVID-19 for selected country',
    })
    .input(type({ name: type('string'), 'format?': type("'json' | 'xml'") }))
    .output(
      type(
        type({
          'confirmed?': 'number.integer',
          'country?': 'string',
          'critical?': 'number.integer',
          'deaths?': 'number.integer',
          'lastChange?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'lastUpdate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'latitude?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
          'longitude?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
          'recovered?': 'number.integer',
        }),
      ).array(),
    ),
  getCountryAll: oc
    .route({
      method: 'GET',
      path: '/country/all',
      tags: ['Country'],
      summary: 'getLatestAllCountries',
      description: 'Get latest data from all countries.',
      successDescription: 'Returns all countries with latest data about COVID-19',
    })
    .input(type({ 'format?': type("'json' | 'xml'") }))
    .output(
      type(
        type({
          'confirmed?': 'number.integer',
          'country?': 'string',
          'critical?': 'number.integer',
          'deaths?': 'number.integer',
          'lastChange?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'lastUpdate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'latitude?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
          'longitude?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
          'recovered?': 'number.integer',
        }),
      ).array(),
    ),
  getCountryCode: oc
    .route({
      method: 'GET',
      path: '/country/code',
      tags: ['Country'],
      summary: 'getLatestCountryDataByCode',
      description:
        'Get latest data for specific country. Country code and format are in parametars. Country code is in ISO 3166-1 standard. It can be 2 chars (Alpha-2) or 3 chars (Alpha-3) type.',
      successDescription: 'Latest data about COVID-19 for selected country',
    })
    .input(type({ code: type('string'), 'format?': type("'json' | 'xml'") }))
    .output(
      type(
        type({
          'confirmed?': 'number.integer',
          'country?': 'string',
          'critical?': 'number.integer',
          'deaths?': 'number.integer',
          'lastChange?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'lastUpdate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'latitude?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
          'longitude?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
          'recovered?': 'number.integer',
        }),
      ).array(),
    ),
  getHelpCountries: oc
    .route({
      method: 'GET',
      path: '/help/countries',
      tags: ['Help'],
      summary: 'getListOfCountries',
      description:
        'Get name name, alpha-2, alpha-3 code, latitude and longitude for every country.',
      successDescription:
        'Get name name, alpha-2, alpha-3 code, latitude and longitude for every country',
    })
    .input(type({ 'format?': type("'json' | 'xml'") }))
    .output(
      type(
        type({
          'alpha-2-code?': 'string',
          'alpha-3-code?': 'string',
          'latitude?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
          'longitude?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
          'name?': 'string',
        }),
      ).array(),
    ),
  getReportCountryAll: oc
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
          'longitude?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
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
    ),
  getReportCountryCode: oc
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
          'longitude?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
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
    ),
  getReportCountryName: oc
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
          'longitude?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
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
    ),
  getReportTotals: oc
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
    ),
  getTotals: oc
    .route({
      method: 'GET',
      path: '/totals',
      tags: ['Totals'],
      summary: 'getLatestTotals',
      description: 'Get latest data for whole world.',
      successDescription: 'Latest data about COVID-19 for whole world',
    })
    .input(type({ 'format?': type("'json' | 'xml'") }))
    .output(
      type(
        type({
          'confirmed?': 'number.integer',
          'critical?': 'number.integer',
          'deaths?': 'number.integer',
          'lastChange?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'lastUpdate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'recovered?': 'number.integer',
        }),
      ).array(),
    ),
}
