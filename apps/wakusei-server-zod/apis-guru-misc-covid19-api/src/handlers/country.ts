import { os } from '@orpc/server'
import * as z from 'zod'

export const getCountry = os
  .route({
    method: 'GET',
    path: '/country',
    tags: ['Country'],
    summary: 'getLatestCountryDataByName',
    description: 'Get latest data for specific country. Country name and format are in parametars.',
    successDescription: 'Latest data about COVID-19 for selected country',
  })
  .input(
    z.object({ name: z.string(), format: z.enum(['json', 'xml']).default('json').exactOptional() }),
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCountryAll = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCountryCode = os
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
    z.object({ code: z.string(), format: z.enum(['json', 'xml']).default('json').exactOptional() }),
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
