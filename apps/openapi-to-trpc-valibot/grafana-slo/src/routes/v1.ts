import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
  getV1Report: t.procedure.output(ApiReportListResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1Report: t.procedure
    .input(ReportV1ReportSchema)
    .output(ApiReportCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReportId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(ReportV1ReportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ReportId: t.procedure
    .input(
      v.object({
        id: v.string(),
        description: v.string(),
        labels: v.optional(v.array(ReportV1LabelSchema)),
        name: v.string(),
        reportDefinition: ReportV1ReportDefinitionSloListSchema,
        timeSpan: v.string(),
        uuid: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ReportId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1Slo: t.procedure.output(ApiSLOListResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1Slo: t.procedure
    .input(SloV00SloSchema)
    .output(ApiSLOCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SloId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(SloV00SloSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1SloId: t.procedure
    .input(
      v.object({
        id: v.string(),
        alerting: v.optional(SloV00AlertingSchema),
        customDashboardUid: v.optional(v.string()),
        description: v.string(),
        destinationDatasource: v.optional(SloV00DestinationDatasourceSchema),
        folder: v.optional(SloV00FolderSchema),
        labels: v.optional(v.array(SloV00LabelSchema)),
        name: v.string(),
        objectives: v.array(SloV00ObjectiveSchema),
        query: SloV00QuerySchema,
        readOnly: v.optional(SloV00ReadOnlySchema),
        searchExpression: v.optional(v.string()),
        uuid: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1SloId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
