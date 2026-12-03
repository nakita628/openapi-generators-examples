import { oc } from '@orpc/contract'
import { type } from 'arktype'
import { EventSummarySchema, ReportSchema, StateSchema } from './components'

export const contract = {
  getMetrics: oc.route({
    method: 'GET',
    path: '/metrics',
    summary: 'Retrieve Prometheus metrics for checks',
    successDescription: 'Metrics in Prometheus format',
  }),
  getHealthz: oc.route({
    method: 'GET',
    path: '/healthz',
    summary: 'Quick health check',
    successDescription: 'Service is healthy',
  }),
  getJson: oc
    .route({
      method: 'GET',
      path: '/json',
      summary: 'Get current status of all checks',
      successDescription: 'Health status',
    })
    .input(type({ 'namespace?': type('string') }))
    .output(StateSchema),
  getApiEvents: oc
    .route({
      method: 'GET',
      path: '/api/events',
      summary: 'List Kubernetes events for a check',
      successDescription: 'Event list',
    })
    .input(type({ namespace: type('string'), healthcheck: type('string') }))
    .output(type(EventSummarySchema).array()),
  getApiLogs: oc
    .route({
      method: 'GET',
      path: '/api/logs',
      summary: 'Retrieve logs for a checker pod',
      successDescription: 'Pod logs',
    })
    .input(
      type({
        namespace: type('string'),
        healthcheck: type('string'),
        pod: type('string'),
        format: type("'text'"),
      }),
    ),
  getApiLogsStream: oc
    .route({
      method: 'GET',
      path: '/api/logs/stream',
      summary: 'Stream logs for a running checker pod',
      successDescription: 'Streaming pod logs',
    })
    .input(type({ namespace: type('string'), healthcheck: type('string'), pod: type('string') })),
  getOpenapiYaml: oc.route({
    method: 'GET',
    path: '/openapi.yaml',
    summary: 'Get OpenAPI specification',
    successDescription: 'OpenAPI specification in YAML',
  }),
  getOpenapiJson: oc
    .route({
      method: 'GET',
      path: '/openapi.json',
      summary: 'Get OpenAPI specification',
      successDescription: 'OpenAPI specification in JSON',
    })
    .output(type({})),
  postApiRun: oc
    .route({
      method: 'POST',
      path: '/api/run',
      summary: 'Trigger an immediate healthcheck run',
      successStatus: 202,
      successDescription: 'Run started',
    })
    .input(type({ namespace: type('string'), healthcheck: type('string') })),
  postCheck: oc
    .route({
      method: 'POST',
      path: '/check',
      summary: 'Report an external check result',
      successDescription: 'Report accepted',
    })
    .input(ReportSchema),
  get: oc.route({
    method: 'GET',
    path: '/',
    summary: 'HTML status page',
    successDescription: 'Status page',
  }),
}
