import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const vVersionRouter = t.router({
  getVVersionAreas: t.procedure
    .input(z.object({ version: z.string() }))
    .output(AreaResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVVersionAreasAreaIds: t.procedure
    .input(z.object({ area_Ids: z.string(), version: z.string() }))
    .output(AreaResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVVersionQualityDaily: t.procedure
    .input(
      z.object({
        siteId: z.string(),
        start_date: z.string(),
        end_date: z.string(),
        version: z.string(),
      }),
    )
    .output(DailyQualityResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVVersionQualityOverall: t.procedure
    .input(
      z.object({
        sites: z.string(),
        start_date: z.string(),
        end_date: z.string(),
        version: z.string(),
      }),
    )
    .output(OverallQualityResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVVersionReportsReportType: t.procedure
    .input(
      z.object({
        report_type: z.string(),
        sites: z.string(),
        start_date: z.string(),
        end_date: z.string(),
        page: z.int32(),
        page_size: z.int32(),
        reportSubTypeId: z.int32().exactOptional(),
        version: z.string(),
      }),
    )
    .output(ObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVVersionReportsStartDateToEndDateReportType: t.procedure
    .input(
      z.object({
        report_type: z.string(),
        sites: z.string(),
        start_date: z.string(),
        end_date: z.string(),
        page: z.int32(),
        page_size: z.int32(),
        reportSubTypeId: z.int32().exactOptional(),
        version: z.string(),
      }),
    )
    .output(ObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVVersionSites: t.procedure
    .input(z.object({ version: z.string() }))
    .output(SiteResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVVersionSitesSiteIds: t.procedure
    .input(z.object({ site_Ids: z.string(), version: z.string() }))
    .output(SiteResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVVersionSitetypes: t.procedure
    .input(z.object({ version: z.string() }))
    .output(SiteTypeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVVersionSitetypesSiteTypeIdSites: t.procedure
    .input(z.object({ siteType_Id: z.int32(), version: z.string() }))
    .output(SiteTypeLayerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
