import { oc } from '@orpc/contract'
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
    .input(v.object({ id: v.string() }))
    .output(ReportV1ReportSchema),
  putV1ReportId: oc
    .route({
      method: 'PUT',
      path: '/v1/report/{id}',
      successStatus: 202,
      successDescription: 'Accepted',
    })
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
    ),
  deleteV1ReportId: oc
    .route({ method: 'DELETE', path: '/v1/report/{id}', successStatus: 204 })
    .input(v.object({ id: v.string() })),
  getV1Slo: oc.route({ method: 'GET', path: '/v1/slo' }).output(ApiSLOListResponseSchema),
  postV1Slo: oc
    .route({ method: 'POST', path: '/v1/slo', successStatus: 202, successDescription: 'Accepted' })
    .input(SloV00SloSchema)
    .output(ApiSLOCreateResponseSchema),
  getV1SloId: oc
    .route({ method: 'GET', path: '/v1/slo/{id}' })
    .input(v.object({ id: v.string() }))
    .output(SloV00SloSchema),
  putV1SloId: oc
    .route({
      method: 'PUT',
      path: '/v1/slo/{id}',
      successStatus: 202,
      successDescription: 'Accepted',
    })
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
    ),
  deleteV1SloId: oc
    .route({ method: 'DELETE', path: '/v1/slo/{id}', successStatus: 204 })
    .input(v.object({ id: v.string() })),
}
