import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AreaResponseSchema,
  DailyQualityResponseSchema,
  ObjectSchema,
  OverallQualityResponseSchema,
  SiteResponseSchema,
  SiteTypeLayerSchema,
  SiteTypeResponseSchema,
} from '../components'

const t = initTRPC.create()

export const vVersionRouter = t.router({
  getVVersionAreas: t.procedure
    .input(v.object({ version: v.string() }))
    .output(AreaResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVVersionAreasAreaIds: t.procedure
    .input(v.object({ area_Ids: v.string(), version: v.string() }))
    .output(AreaResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVVersionQualityDaily: t.procedure
    .input(
      v.object({
        siteId: v.string(),
        start_date: v.string(),
        end_date: v.string(),
        version: v.string(),
      }),
    )
    .output(DailyQualityResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVVersionQualityOverall: t.procedure
    .input(
      v.object({
        sites: v.string(),
        start_date: v.string(),
        end_date: v.string(),
        version: v.string(),
      }),
    )
    .output(OverallQualityResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVVersionReportsReportType: t.procedure
    .input(
      v.object({
        report_type: v.string(),
        sites: v.string(),
        start_date: v.string(),
        end_date: v.string(),
        page: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        page_size: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        reportSubTypeId: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        version: v.string(),
      }),
    )
    .output(ObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVVersionReportsStartDateToEndDateReportType: t.procedure
    .input(
      v.object({
        report_type: v.string(),
        sites: v.string(),
        start_date: v.string(),
        end_date: v.string(),
        page: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        page_size: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        reportSubTypeId: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        version: v.string(),
      }),
    )
    .output(ObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVVersionSites: t.procedure
    .input(v.object({ version: v.string() }))
    .output(SiteResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVVersionSitesSiteIds: t.procedure
    .input(v.object({ site_Ids: v.string(), version: v.string() }))
    .output(SiteResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVVersionSitetypes: t.procedure
    .input(v.object({ version: v.string() }))
    .output(SiteTypeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVVersionSitetypesSiteTypeIdSites: t.procedure
    .input(
      v.object({
        siteType_Id: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        version: v.string(),
      }),
    )
    .output(SiteTypeLayerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
