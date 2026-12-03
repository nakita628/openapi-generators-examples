import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
    .input(v.object({ version: v.string() }))
    .output(AreaResponseSchema),
  getVVersionAreasAreaIds: oc
    .route({
      method: 'GET',
      path: '/v{version}/areas/{area_Ids}',
      tags: ['Areas'],
      summary: 'Returns details of selected area',
    })
    .input(v.object({ area_Ids: v.string(), version: v.string() }))
    .output(AreaResponseSchema),
  getVVersionQualityDaily: oc
    .route({
      method: 'GET',
      path: '/v{version}/quality/daily',
      tags: ['Quality'],
      summary: 'Get Site DailyQuality',
    })
    .input(
      v.object({
        version: v.string(),
        siteId: v.string(),
        start_date: v.string(),
        end_date: v.string(),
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
      v.object({
        version: v.string(),
        sites: v.string(),
        start_date: v.string(),
        end_date: v.string(),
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
      v.object({
        report_type: v.string(),
        version: v.string(),
        sites: v.string(),
        start_date: v.string(),
        end_date: v.string(),
        page: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        page_size: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        reportSubTypeId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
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
      v.object({
        report_type: v.string(),
        start_date: v.string(),
        end_date: v.string(),
        version: v.string(),
        sites: v.string(),
        page: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        page_size: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        reportSubTypeId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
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
    .input(v.object({ version: v.string() }))
    .output(SiteResponseSchema),
  getVVersionSitesSiteIds: oc
    .route({
      method: 'GET',
      path: '/v{version}/sites/{site_Ids}',
      tags: ['Sites'],
      summary: 'Get selected sites',
    })
    .input(v.object({ site_Ids: v.string(), version: v.string() }))
    .output(SiteResponseSchema),
  getVVersionSitetypes: oc
    .route({
      method: 'GET',
      path: '/v{version}/sitetypes',
      tags: ['SiteTypes'],
      summary: 'Return list of site types',
    })
    .input(v.object({ version: v.string() }))
    .output(SiteTypeResponseSchema),
  getVVersionSitetypesSiteTypeIdSites: oc
    .route({
      method: 'GET',
      path: '/v{version}/sitetypes/{siteType_Id}/sites',
      tags: ['SiteTypes'],
      summary: 'Returns the layer metadata for the LayerId specified.',
    })
    .input(
      v.object({
        siteType_Id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        version: v.string(),
      }),
    )
    .output(SiteTypeLayerSchema),
}
