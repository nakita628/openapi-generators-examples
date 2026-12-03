import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
    .input(Schema.toStandardSchemaV1(Schema.Struct({ version: Schema.String })))
    .output(Schema.toStandardSchemaV1(AreaResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVVersionAreasAreaIds: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ area_Ids: Schema.String, version: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(AreaResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVVersionQualityDaily: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          siteId: Schema.String,
          start_date: Schema.String,
          end_date: Schema.String,
          version: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DailyQualityResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVVersionQualityOverall: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sites: Schema.String,
          start_date: Schema.String,
          end_date: Schema.String,
          version: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OverallQualityResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVVersionReportsReportType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          report_type: Schema.String,
          sites: Schema.String,
          start_date: Schema.String,
          end_date: Schema.String,
          page: Schema.Number.check(Schema.isInt32()),
          page_size: Schema.Number.check(Schema.isInt32()),
          reportSubTypeId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          version: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ObjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVVersionReportsStartDateToEndDateReportType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          report_type: Schema.String,
          sites: Schema.String,
          start_date: Schema.String,
          end_date: Schema.String,
          page: Schema.Number.check(Schema.isInt32()),
          page_size: Schema.Number.check(Schema.isInt32()),
          reportSubTypeId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          version: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ObjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVVersionSites: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ version: Schema.String })))
    .output(Schema.toStandardSchemaV1(SiteResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVVersionSitesSiteIds: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ site_Ids: Schema.String, version: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(SiteResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVVersionSitetypes: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ version: Schema.String })))
    .output(Schema.toStandardSchemaV1(SiteTypeResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVVersionSitetypesSiteTypeIdSites: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          siteType_Id: Schema.Number.check(Schema.isInt32()),
          version: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SiteTypeLayerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
