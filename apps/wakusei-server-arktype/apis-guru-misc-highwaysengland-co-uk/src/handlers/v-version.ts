import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AreaResponseSchema,
  DailyQualityResponseSchema,
  ObjectSchema,
  OverallQualityResponseSchema,
  SiteResponseSchema,
  SiteTypeLayerSchema,
  SiteTypeResponseSchema,
} from '../components'

export const getVVersionAreas = os
  .route({
    method: 'GET',
    path: '/v{version}/areas',
    tags: ['Areas'],
    summary: 'Returns list of areas',
  })
  .input(type({ version: type('string') }))
  .output(AreaResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVVersionAreasAreaIds = os
  .route({
    method: 'GET',
    path: '/v{version}/areas/{area_Ids}',
    tags: ['Areas'],
    summary: 'Returns details of selected area',
  })
  .input(type({ area_Ids: type('string'), version: type('string') }))
  .output(AreaResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVVersionQualityDaily = os
  .route({
    method: 'GET',
    path: '/v{version}/quality/daily',
    tags: ['Quality'],
    summary: 'Get Site DailyQuality',
  })
  .input(
    type({
      version: type('string'),
      siteId: type('string'),
      start_date: type('string'),
      end_date: type('string'),
    }),
  )
  .output(DailyQualityResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVVersionQualityOverall = os
  .route({
    method: 'GET',
    path: '/v{version}/quality/overall',
    tags: ['Quality'],
    summary: 'Get Site OverallQuality',
  })
  .input(
    type({
      version: type('string'),
      sites: type('string'),
      start_date: type('string'),
      end_date: type('string'),
    }),
  )
  .output(OverallQualityResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVVersionReportsReportType = os
  .route({
    method: 'GET',
    path: '/v{version}/reports/{report_type}',
    tags: ['Reports'],
    summary: 'Gets the daily report.',
    description: "Get's the report.",
  })
  .input(
    type({
      report_type: type('string'),
      version: type('string'),
      sites: type('string'),
      start_date: type('string'),
      end_date: type('string'),
      page: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      page_size: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'reportSubTypeId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(ObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVVersionReportsStartDateToEndDateReportType = os
  .route({
    method: 'GET',
    path: '/v{version}/reports/{start_date}/to/{end_date}/{report_type}',
    tags: ['Reports'],
    summary: 'Gets the daily report.',
    description: "Get's the report.",
  })
  .input(
    type({
      report_type: type('string'),
      start_date: type('string'),
      end_date: type('string'),
      version: type('string'),
      sites: type('string'),
      page: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      page_size: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'reportSubTypeId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(ObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVVersionSites = os
  .route({
    method: 'GET',
    path: '/v{version}/sites',
    tags: ['Sites'],
    summary: 'Get a list of sites',
  })
  .input(type({ version: type('string') }))
  .output(SiteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVVersionSitesSiteIds = os
  .route({
    method: 'GET',
    path: '/v{version}/sites/{site_Ids}',
    tags: ['Sites'],
    summary: 'Get selected sites',
  })
  .input(type({ site_Ids: type('string'), version: type('string') }))
  .output(SiteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVVersionSitetypes = os
  .route({
    method: 'GET',
    path: '/v{version}/sitetypes',
    tags: ['SiteTypes'],
    summary: 'Return list of site types',
  })
  .input(type({ version: type('string') }))
  .output(SiteTypeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVVersionSitetypesSiteTypeIdSites = os
  .route({
    method: 'GET',
    path: '/v{version}/sitetypes/{siteType_Id}/sites',
    tags: ['SiteTypes'],
    summary: 'Returns the layer metadata for the LayerId specified.',
  })
  .input(
    type({
      siteType_Id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      version: type('string'),
    }),
  )
  .output(SiteTypeLayerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
