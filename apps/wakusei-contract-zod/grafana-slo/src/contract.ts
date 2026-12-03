import { oc } from '@orpc/contract'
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
} from './components'

export const contract = {
  getV1Report: oc.route({ method: 'GET', path: '/v1/report' }).output(ApiReportListResponseSchema),
  postV1Report: oc
    .route({
      method: 'POST',
      path: '/v1/report',
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(ReportV1ReportSchema)
    .output(ApiReportCreateResponseSchema),
  getV1ReportId: oc
    .route({ method: 'GET', path: '/v1/report/{id}' })
    .input(z.object({ id: z.string() }))
    .output(ReportV1ReportSchema),
  putV1ReportId: oc
    .route({
      method: 'PUT',
      path: '/v1/report/{id}',
      successStatus: 202,
      successDescription: 'Accepted',
    })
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
    ),
  deleteV1ReportId: oc
    .route({ method: 'DELETE', path: '/v1/report/{id}', successStatus: 204 })
    .input(z.object({ id: z.string() })),
  getV1Slo: oc.route({ method: 'GET', path: '/v1/slo' }).output(ApiSLOListResponseSchema),
  postV1Slo: oc
    .route({ method: 'POST', path: '/v1/slo', successStatus: 202, successDescription: 'Accepted' })
    .input(SloV00SloSchema)
    .output(ApiSLOCreateResponseSchema),
  getV1SloId: oc
    .route({ method: 'GET', path: '/v1/slo/{id}' })
    .input(z.object({ id: z.string() }))
    .output(SloV00SloSchema),
  putV1SloId: oc
    .route({
      method: 'PUT',
      path: '/v1/slo/{id}',
      successStatus: 202,
      successDescription: 'Accepted',
    })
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
    ),
  deleteV1SloId: oc
    .route({ method: 'DELETE', path: '/v1/slo/{id}', successStatus: 204 })
    .input(z.object({ id: z.string() })),
}
