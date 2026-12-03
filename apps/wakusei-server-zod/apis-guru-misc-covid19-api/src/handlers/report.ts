import { os } from '@orpc/server'
import * as z from 'zod'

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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
