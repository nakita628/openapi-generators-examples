import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ApiReportCreateResponseSchema,
  ApiReportListResponseSchema,
  ApiSLOCreateResponseSchema,
  ApiSLOListResponseSchema,
  ReportV1LabelSchema,
  ReportV1ReportDefinitionSloListSchema,
  ReportV1ReportSchema,
  SloV00AlertingSchema,
  SloV00DestinationDatasourceSchema,
  SloV00FolderSchema,
  SloV00LabelSchema,
  SloV00ObjectiveSchema,
  SloV00QuerySchema,
  SloV00ReadOnlySchema,
  SloV00SloSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Report: t.procedure
    .output(Schema.toStandardSchemaV1(ApiReportListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Report: t.procedure
    .input(Schema.toStandardSchemaV1(ReportV1ReportSchema))
    .output(Schema.toStandardSchemaV1(ApiReportCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReportId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ReportV1ReportSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ReportId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          description: Schema.String,
          labels: Schema.optionalKey(Schema.Array(ReportV1LabelSchema)),
          name: Schema.String,
          reportDefinition: ReportV1ReportDefinitionSloListSchema,
          timeSpan: Schema.String,
          uuid: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ReportId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Slo: t.procedure.output(Schema.toStandardSchemaV1(ApiSLOListResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1Slo: t.procedure
    .input(Schema.toStandardSchemaV1(SloV00SloSchema))
    .output(Schema.toStandardSchemaV1(ApiSLOCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SloId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(SloV00SloSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1SloId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          alerting: Schema.optionalKey(SloV00AlertingSchema),
          customDashboardUid: Schema.optionalKey(Schema.String),
          description: Schema.String,
          destinationDatasource: Schema.optionalKey(SloV00DestinationDatasourceSchema),
          folder: Schema.optionalKey(SloV00FolderSchema),
          labels: Schema.optionalKey(Schema.Array(SloV00LabelSchema)),
          name: Schema.String,
          objectives: Schema.Array(SloV00ObjectiveSchema),
          query: SloV00QuerySchema,
          readOnly: Schema.optionalKey(SloV00ReadOnlySchema),
          searchExpression: Schema.optionalKey(Schema.String),
          uuid: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1SloId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
