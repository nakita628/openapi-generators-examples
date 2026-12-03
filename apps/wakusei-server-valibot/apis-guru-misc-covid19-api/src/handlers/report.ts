import { os } from '@orpc/server'
import * as v from 'valibot'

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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
