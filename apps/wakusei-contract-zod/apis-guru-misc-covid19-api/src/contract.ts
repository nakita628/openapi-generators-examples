import { oc } from '@orpc/contract'
import * as z from 'zod'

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
      z.object({
        name: z.string(),
        format: z.enum(['json', 'xml']).default('json').exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          confirmed: z.int().exactOptional(),
          country: z.string().exactOptional(),
          critical: z.int().exactOptional(),
          deaths: z.int().exactOptional(),
          lastChange: z.iso.datetime({ offset: true }).exactOptional(),
          lastUpdate: z.iso.datetime({ offset: true }).exactOptional(),
          latitude: z.float32().exactOptional(),
          longitude: z.float32().exactOptional(),
          recovered: z.int().exactOptional(),
        }),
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
    .input(z.object({ format: z.enum(['json', 'xml']).default('json').exactOptional() }))
    .output(
      z.array(
        z.object({
          confirmed: z.int().exactOptional(),
          country: z.string().exactOptional(),
          critical: z.int().exactOptional(),
          deaths: z.int().exactOptional(),
          lastChange: z.iso.datetime({ offset: true }).exactOptional(),
          lastUpdate: z.iso.datetime({ offset: true }).exactOptional(),
          latitude: z.float32().exactOptional(),
          longitude: z.float32().exactOptional(),
          recovered: z.int().exactOptional(),
        }),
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
      z.object({
        code: z.string(),
        format: z.enum(['json', 'xml']).default('json').exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          confirmed: z.int().exactOptional(),
          country: z.string().exactOptional(),
          critical: z.int().exactOptional(),
          deaths: z.int().exactOptional(),
          lastChange: z.iso.datetime({ offset: true }).exactOptional(),
          lastUpdate: z.iso.datetime({ offset: true }).exactOptional(),
          latitude: z.float32().exactOptional(),
          longitude: z.float32().exactOptional(),
          recovered: z.int().exactOptional(),
        }),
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
    .input(z.object({ format: z.enum(['json', 'xml']).default('json').exactOptional() }))
    .output(
      z.array(
        z.object({
          'alpha-2-code': z.string().exactOptional(),
          'alpha-3-code': z.string().exactOptional(),
          latitude: z.float32().exactOptional(),
          longitude: z.float32().exactOptional(),
          name: z.string().exactOptional(),
        }),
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
      z.object({
        date: z.string(),
        'date-format': z
          .enum(['YYYY-MM-DD', 'YYYY-DD-MM', 'DD-MM-YYYY', 'MM-DD-YYYY'])
          .default('YYYY-MM-DD')
          .exactOptional(),
        format: z.enum(['json', 'xml']).default('json').exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          country: z.string().exactOptional(),
          date: z.string().exactOptional(),
          latitude: z.float32().exactOptional(),
          longitude: z.float32().exactOptional(),
          province: z
            .array(
              z.object({
                active: z.int().exactOptional(),
                confirmed: z.int().exactOptional(),
                deaths: z.int().exactOptional(),
                recovered: z.int().exactOptional(),
              }),
            )
            .exactOptional(),
        }),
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
      z.object({
        code: z.string(),
        date: z.string(),
        'date-format': z
          .enum(['YYYY-MM-DD', 'YYYY-DD-MM', 'DD-MM-YYYY', 'MM-DD-YYYY'])
          .default('YYYY-MM-DD')
          .exactOptional(),
        format: z.enum(['json', 'xml']).default('json').exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          country: z.string().exactOptional(),
          date: z.string().exactOptional(),
          latitude: z.float32().exactOptional(),
          longitude: z.float32().exactOptional(),
          province: z
            .array(
              z.object({
                active: z.int().exactOptional(),
                confirmed: z.int().exactOptional(),
                deaths: z.int().exactOptional(),
                recovered: z.int().exactOptional(),
              }),
            )
            .exactOptional(),
        }),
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
      z.object({
        name: z.string(),
        date: z.string(),
        'date-format': z
          .enum(['YYYY-MM-DD', 'YYYY-DD-MM', 'DD-MM-YYYY', 'MM-DD-YYYY'])
          .default('YYYY-MM-DD')
          .exactOptional(),
        format: z.enum(['json', 'xml']).default('json').exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          country: z.string().exactOptional(),
          date: z.string().exactOptional(),
          latitude: z.float32().exactOptional(),
          longitude: z.float32().exactOptional(),
          province: z
            .array(
              z.object({
                active: z.int().exactOptional(),
                confirmed: z.int().exactOptional(),
                deaths: z.int().exactOptional(),
                recovered: z.int().exactOptional(),
              }),
            )
            .exactOptional(),
        }),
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
      z.object({
        date: z.string().exactOptional(),
        'date-format': z
          .enum(['YYYY-MM-DD', 'YYYY-DD-MM', 'DD-MM-YYYY', 'MM-DD-YYYY'])
          .default('YYYY-MM-DD')
          .exactOptional(),
        format: z.enum(['json', 'xml']).default('json').exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          active: z.int().exactOptional(),
          confirmed: z.int().exactOptional(),
          critical: z.int().exactOptional(),
          date: z.string().exactOptional(),
          deaths: z.int().exactOptional(),
          recovered: z.int().exactOptional(),
        }),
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
    .input(z.object({ format: z.enum(['json', 'xml']).default('json').exactOptional() }))
    .output(
      z.array(
        z.object({
          confirmed: z.int().exactOptional(),
          critical: z.int().exactOptional(),
          deaths: z.int().exactOptional(),
          lastChange: z.iso.datetime({ offset: true }).exactOptional(),
          lastUpdate: z.iso.datetime({ offset: true }).exactOptional(),
          recovered: z.int().exactOptional(),
        }),
      ),
    ),
}
