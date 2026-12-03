import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
    .input(type({ id: type('string') }))
    .output(ReportV1ReportSchema),
  putV1ReportId: oc
    .route({
      method: 'PUT',
      path: '/v1/report/{id}',
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(
      type({
        id: type('string'),
        description: type('string'),
        'labels?': type(ReportV1LabelSchema).array(),
        name: type('string'),
        reportDefinition: ReportV1ReportDefinitionSloListSchema,
        timeSpan: type('string'),
        uuid: type('string'),
      }),
    ),
  deleteV1ReportId: oc
    .route({ method: 'DELETE', path: '/v1/report/{id}', successStatus: 204 })
    .input(type({ id: type('string') })),
  getV1Slo: oc.route({ method: 'GET', path: '/v1/slo' }).output(ApiSLOListResponseSchema),
  postV1Slo: oc
    .route({ method: 'POST', path: '/v1/slo', successStatus: 202, successDescription: 'Accepted' })
    .input(SloV00SloSchema)
    .output(ApiSLOCreateResponseSchema),
  getV1SloId: oc
    .route({ method: 'GET', path: '/v1/slo/{id}' })
    .input(type({ id: type('string') }))
    .output(SloV00SloSchema),
  putV1SloId: oc
    .route({
      method: 'PUT',
      path: '/v1/slo/{id}',
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(
      type({
        id: type('string'),
        'alerting?': SloV00AlertingSchema,
        'customDashboardUid?': type('string'),
        description: type('string'),
        'destinationDatasource?': SloV00DestinationDatasourceSchema,
        'folder?': SloV00FolderSchema,
        'labels?': type(SloV00LabelSchema).array(),
        name: type('string'),
        objectives: type(SloV00ObjectiveSchema).array(),
        query: SloV00QuerySchema,
        'readOnly?': SloV00ReadOnlySchema,
        'searchExpression?': type('string'),
        uuid: type('string'),
      }),
    ),
  deleteV1SloId: oc
    .route({ method: 'DELETE', path: '/v1/slo/{id}', successStatus: 204 })
    .input(type({ id: type('string') })),
}
