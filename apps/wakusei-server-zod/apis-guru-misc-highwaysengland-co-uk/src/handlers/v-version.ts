import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ version: z.string() }))
  .output(AreaResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVVersionAreasAreaIds = os
  .route({
    method: 'GET',
    path: '/v{version}/areas/{area_Ids}',
    tags: ['Areas'],
    summary: 'Returns details of selected area',
  })
  .input(z.object({ area_Ids: z.string(), version: z.string() }))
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
    z.object({
      version: z.string(),
      siteId: z.string(),
      start_date: z.string(),
      end_date: z.string(),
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
    z.object({
      version: z.string(),
      sites: z.string(),
      start_date: z.string(),
      end_date: z.string(),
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
    z.object({
      report_type: z.string(),
      version: z.string(),
      sites: z.string(),
      start_date: z.string(),
      end_date: z.string(),
      page: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      page_size: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      reportSubTypeId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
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
    z.object({
      report_type: z.string(),
      start_date: z.string(),
      end_date: z.string(),
      version: z.string(),
      sites: z.string(),
      page: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      page_size: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      reportSubTypeId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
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
  .input(z.object({ version: z.string() }))
  .output(SiteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVVersionSitesSiteIds = os
  .route({
    method: 'GET',
    path: '/v{version}/sites/{site_Ids}',
    tags: ['Sites'],
    summary: 'Get selected sites',
  })
  .input(z.object({ site_Ids: z.string(), version: z.string() }))
  .output(SiteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVVersionSitetypes = os
  .route({
    method: 'GET',
    path: '/v{version}/sitetypes',
    tags: ['SiteTypes'],
    summary: 'Return list of site types',
  })
  .input(z.object({ version: z.string() }))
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
    z.object({
      siteType_Id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      version: z.string(),
    }),
  )
  .output(SiteTypeLayerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
