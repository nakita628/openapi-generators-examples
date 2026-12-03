import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AreaResponseSchema,
  DailyQualityResponseSchema,
  ObjectSchema,
  OverallQualityResponseSchema,
  SiteResponseSchema,
  SiteTypeLayerSchema,
  SiteTypeResponseSchema,
} from './components'

export const contract = {
  getVVersionAreas: oc
    .route({
      method: 'GET',
      path: '/v{version}/areas',
      tags: ['Areas'],
      summary: 'Returns list of areas',
    })
    .input(z.object({ version: z.string() }))
    .output(AreaResponseSchema),
  getVVersionAreasAreaIds: oc
    .route({
      method: 'GET',
      path: '/v{version}/areas/{area_Ids}',
      tags: ['Areas'],
      summary: 'Returns details of selected area',
    })
    .input(z.object({ area_Ids: z.string(), version: z.string() }))
    .output(AreaResponseSchema),
  getVVersionQualityDaily: oc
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
    .output(DailyQualityResponseSchema),
  getVVersionQualityOverall: oc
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
    .output(OverallQualityResponseSchema),
  getVVersionReportsReportType: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    )
    .output(ObjectSchema),
  getVVersionReportsStartDateToEndDateReportType: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    )
    .output(ObjectSchema),
  getVVersionSites: oc
    .route({
      method: 'GET',
      path: '/v{version}/sites',
      tags: ['Sites'],
      summary: 'Get a list of sites',
    })
    .input(z.object({ version: z.string() }))
    .output(SiteResponseSchema),
  getVVersionSitesSiteIds: oc
    .route({
      method: 'GET',
      path: '/v{version}/sites/{site_Ids}',
      tags: ['Sites'],
      summary: 'Get selected sites',
    })
    .input(z.object({ site_Ids: z.string(), version: z.string() }))
    .output(SiteResponseSchema),
  getVVersionSitetypes: oc
    .route({
      method: 'GET',
      path: '/v{version}/sitetypes',
      tags: ['SiteTypes'],
      summary: 'Return list of site types',
    })
    .input(z.object({ version: z.string() }))
    .output(SiteTypeResponseSchema),
  getVVersionSitetypesSiteTypeIdSites: oc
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
    .output(SiteTypeLayerSchema),
}
