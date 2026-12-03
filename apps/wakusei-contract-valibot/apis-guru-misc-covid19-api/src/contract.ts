import { oc } from '@orpc/contract'
import * as v from 'valibot'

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
    .input(
      v.object({
        name: v.string(),
        format: v.optional(v.optional(v.picklist(['json', 'xml']), 'json')),
      }),
    )
    .output(
      v.array(
        v.partial(
          v.object({
            confirmed: v.pipe(v.number(), v.integer()),
            country: v.string(),
            critical: v.pipe(v.number(), v.integer()),
            deaths: v.pipe(v.number(), v.integer()),
            lastChange: v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            lastUpdate: v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            latitude: v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            longitude: v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            recovered: v.pipe(v.number(), v.integer()),
          }),
        ),
      ),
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
    .input(v.object({ format: v.optional(v.optional(v.picklist(['json', 'xml']), 'json')) }))
    .output(
      v.array(
        v.partial(
          v.object({
            confirmed: v.pipe(v.number(), v.integer()),
            country: v.string(),
            critical: v.pipe(v.number(), v.integer()),
            deaths: v.pipe(v.number(), v.integer()),
            lastChange: v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            lastUpdate: v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            latitude: v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            longitude: v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            recovered: v.pipe(v.number(), v.integer()),
          }),
        ),
      ),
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
    .input(
      v.object({
        code: v.string(),
        format: v.optional(v.optional(v.picklist(['json', 'xml']), 'json')),
      }),
    )
    .output(
      v.array(
        v.partial(
          v.object({
            confirmed: v.pipe(v.number(), v.integer()),
            country: v.string(),
            critical: v.pipe(v.number(), v.integer()),
            deaths: v.pipe(v.number(), v.integer()),
            lastChange: v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            lastUpdate: v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            latitude: v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            longitude: v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            recovered: v.pipe(v.number(), v.integer()),
          }),
        ),
      ),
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
    .input(v.object({ format: v.optional(v.optional(v.picklist(['json', 'xml']), 'json')) }))
    .output(
      v.array(
        v.partial(
          v.object({
            'alpha-2-code': v.string(),
            'alpha-3-code': v.string(),
            latitude: v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            longitude: v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            name: v.string(),
          }),
        ),
      ),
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
      v.object({
        date: v.string(),
        'date-format': v.optional(
          v.optional(
            v.picklist(['YYYY-MM-DD', 'YYYY-DD-MM', 'DD-MM-YYYY', 'MM-DD-YYYY']),
            'YYYY-MM-DD',
          ),
        ),
        format: v.optional(v.optional(v.picklist(['json', 'xml']), 'json')),
      }),
    )
    .output(
      v.array(
        v.partial(
          v.object({
            country: v.string(),
            date: v.string(),
            latitude: v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            longitude: v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            province: v.array(
              v.partial(
                v.object({
                  active: v.pipe(v.number(), v.integer()),
                  confirmed: v.pipe(v.number(), v.integer()),
                  deaths: v.pipe(v.number(), v.integer()),
                  recovered: v.pipe(v.number(), v.integer()),
                }),
              ),
            ),
          }),
        ),
      ),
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
      v.object({
        code: v.string(),
        date: v.string(),
        'date-format': v.optional(
          v.optional(
            v.picklist(['YYYY-MM-DD', 'YYYY-DD-MM', 'DD-MM-YYYY', 'MM-DD-YYYY']),
            'YYYY-MM-DD',
          ),
        ),
        format: v.optional(v.optional(v.picklist(['json', 'xml']), 'json')),
      }),
    )
    .output(
      v.array(
        v.partial(
          v.object({
            country: v.string(),
            date: v.string(),
            latitude: v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            longitude: v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            province: v.array(
              v.partial(
                v.object({
                  active: v.pipe(v.number(), v.integer()),
                  confirmed: v.pipe(v.number(), v.integer()),
                  deaths: v.pipe(v.number(), v.integer()),
                  recovered: v.pipe(v.number(), v.integer()),
                }),
              ),
            ),
          }),
        ),
      ),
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
      v.object({
        name: v.string(),
        date: v.string(),
        'date-format': v.optional(
          v.optional(
            v.picklist(['YYYY-MM-DD', 'YYYY-DD-MM', 'DD-MM-YYYY', 'MM-DD-YYYY']),
            'YYYY-MM-DD',
          ),
        ),
        format: v.optional(v.optional(v.picklist(['json', 'xml']), 'json')),
      }),
    )
    .output(
      v.array(
        v.partial(
          v.object({
            country: v.string(),
            date: v.string(),
            latitude: v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            longitude: v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            province: v.array(
              v.partial(
                v.object({
                  active: v.pipe(v.number(), v.integer()),
                  confirmed: v.pipe(v.number(), v.integer()),
                  deaths: v.pipe(v.number(), v.integer()),
                  recovered: v.pipe(v.number(), v.integer()),
                }),
              ),
            ),
          }),
        ),
      ),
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
      v.object({
        date: v.optional(v.string()),
        'date-format': v.optional(
          v.optional(
            v.picklist(['YYYY-MM-DD', 'YYYY-DD-MM', 'DD-MM-YYYY', 'MM-DD-YYYY']),
            'YYYY-MM-DD',
          ),
        ),
        format: v.optional(v.optional(v.picklist(['json', 'xml']), 'json')),
      }),
    )
    .output(
      v.array(
        v.partial(
          v.object({
            active: v.pipe(v.number(), v.integer()),
            confirmed: v.pipe(v.number(), v.integer()),
            critical: v.pipe(v.number(), v.integer()),
            date: v.string(),
            deaths: v.pipe(v.number(), v.integer()),
            recovered: v.pipe(v.number(), v.integer()),
          }),
        ),
      ),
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
    .input(v.object({ format: v.optional(v.optional(v.picklist(['json', 'xml']), 'json')) }))
    .output(
      v.array(
        v.partial(
          v.object({
            confirmed: v.pipe(v.number(), v.integer()),
            critical: v.pipe(v.number(), v.integer()),
            deaths: v.pipe(v.number(), v.integer()),
            lastChange: v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            lastUpdate: v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            recovered: v.pipe(v.number(), v.integer()),
          }),
        ),
      ),
    ),
}
