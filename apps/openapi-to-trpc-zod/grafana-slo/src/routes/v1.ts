import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ id: z.string() }))
    .output(ReportV1ReportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ReportId: t.procedure
    .input(
      z.object({
        id: z.string(),
        description: z.string(),
        labels: z.array(ReportV1LabelSchema).exactOptional(),
        name: z.string(),
        reportDefinition: ReportV1ReportDefinitionSloListSchema,
        timeSpan: z.string(),
        uuid: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ReportId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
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
    .input(z.object({ id: z.string() }))
    .output(SloV00SloSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1SloId: t.procedure
    .input(
      z.object({
        id: z.string(),
        alerting: SloV00AlertingSchema.exactOptional(),
        customDashboardUid: z.string().exactOptional(),
        description: z.string(),
        destinationDatasource: SloV00DestinationDatasourceSchema.exactOptional(),
        folder: SloV00FolderSchema.exactOptional(),
        labels: z.array(SloV00LabelSchema).exactOptional(),
        name: z.string(),
        objectives: z.array(SloV00ObjectiveSchema),
        query: SloV00QuerySchema,
        readOnly: SloV00ReadOnlySchema.exactOptional(),
        searchExpression: z.string().exactOptional(),
        uuid: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1SloId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
