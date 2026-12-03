import { oc } from '@orpc/contract'
import * as v from 'valibot'

export const contract = {
  get: oc
    .route({
      method: 'GET',
      path: '/',
      tags: ['server info'],
      summary: 'Get general server information',
      description:
        'This lightweight endpoint is useful as a server up/down health check.\nTo configure authenticated access to the APM server, the instructions at [APM API key](https://www.elastic.co/guide/en/observability/current/api-key.html) or [APM Secret Token](https://www.elastic.co/guide/en/observability/current/secret-token.html) must be followed to configure the correct permissions for APM access.\n',
      successDescription: 'A successful response indicates that the server is up.',
    })
    .output(
      v.pipe(
        v.partial(
          v.object({
            build_date: v.string(),
            build_sha: v.string(),
            publish_ready: v.boolean(),
            version: v.string(),
          }),
        ),
        v.description(
          'If an API key or a secret token is passed along with the request, the response payload includes some information about the APM server.',
        ),
      ),
    ),
  post: oc
    .route({
      method: 'POST',
      path: '/',
      tags: ['server info'],
      summary: 'Get general server information',
      successDescription: 'A successful response indicates that the server is up.',
    })
    .output(
      v.pipe(
        v.partial(
          v.object({
            build_date: v.string(),
            build_sha: v.string(),
            publish_ready: v.boolean(),
            version: v.string(),
          }),
        ),
        v.description(
          'If an API key or a secret token is passed along with the request, the response payload includes some information about the APM server.',
        ),
      ),
    ),
  getConfigV1Agents: oc
    .route({
      method: 'GET',
      path: '/config/v1/agents',
      tags: ['agent config'],
      summary: 'Get agent configuration changes',
      description:
        'To configure authenticated access to the APM server, the instructions at [APM API key](https://www.elastic.co/guide/en/observability/current/api-key.html) or [APM Secret Token](https://www.elastic.co/guide/en/observability/current/secret-token.html) must be followed to configure the correct permissions for APM access.\n',
      successDescription: 'A successful response.',
    })
    .input(v.object({ 'service.name': v.string(), 'service.environment': v.optional(v.string()) }))
    .output(v.object({})),
  postConfigV1Agents: oc
    .route({
      method: 'POST',
      path: '/config/v1/agents',
      tags: ['agent config'],
      summary: 'Get agent configuration changes',
      description:
        'To configure authenticated access to the APM server, the instructions at [APM API key](https://www.elastic.co/guide/en/observability/current/api-key.html) or [APM Secret Token](https://www.elastic.co/guide/en/observability/current/secret-token.html) must be followed to configure the correct permissions for APM access.\n',
      successDescription: 'Successful response',
    })
    .input(
      v.looseObject({
        CAPTURE_BODY: v.optional(v.pipe(v.string(), v.metadata({ examples: ['off'] }))),
        service: v.object({
          environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['all'] }))),
          name: v.pipe(v.string(), v.metadata({ examples: ['test-service'] })),
        }),
      }),
    )
    .output(
      v.partial(
        v.looseObject({
          capture_body: v.pipe(
            v.picklist(['off', 'errors', 'transactions', 'all']),
            v.description(
              'For transactions that are HTTP requests, the agent can optionally capture the request body (for example, POST variables). For transactions that are initiated by receiving a message from a message broker, the agent can capture the textual message body.\n',
            ),
            v.metadata({ examples: ['off'] }),
          ),
          transaction_max_spans: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description('The maximum number of spans that are recorded per transaction.'),
            v.metadata({ examples: [500] }),
          ),
          transaction_sample_rate: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
              v.minValue(0),
              v.maxValue(1),
            ),
            v.description('The agent samples transactions at this rate.'),
            v.metadata({ examples: [0.3] }),
          ),
        }),
      ),
    ),
  getConfigV1RumAgents: oc.route({
    method: 'GET',
    path: '/config/v1/rum/agents',
    tags: ['agent config'],
    summary: 'Get RUM agent configuration changes',
    description:
      'To configure authenticated access to the APM server, the instructions at [APM API key](https://www.elastic.co/guide/en/observability/current/api-key.html) or [APM Secret Token](https://www.elastic.co/guide/en/observability/current/secret-token.html) must be followed to configure the correct permissions for APM access.\n',
    successDescription: 'Successful response.',
  }),
  postIntakeV2Events: oc.route({
    method: 'POST',
    path: '/intake/v2/events',
    tags: ['event intake'],
    summary: 'Send APM agent events',
    description:
      'NOTE: Most users do not need to interact directly with the events intake API. Agents communicate with the APM Server by sending events--captured pieces of information--in an HTTP request. Events can be transactions, spans, errors, or metrics. Each event is sent as its own line in the HTTP request body, which is known as newline delimited JSON (NDJSON). With NDJSON, agents can open an HTTP POST request and use chunked encoding to stream events to the APM Server as soon as they are recorded in the agent. This makes it simple for agents to serialize each event to a stream of newline delimited JSON. The APM Server also treats the HTTP body as a compressed stream and thus reads and handles each event independently. See the [APM data model](https://www.elastic.co/guide/en/observability/current/apm-data-model.html) to learn more about the different types of events.\n',
    successStatus: 202,
    successDescription: 'Successful response; all events succeeded.',
  }),
  postIntakeV2RumEvents: oc.route({
    method: 'POST',
    path: '/intake/v2/rum/events',
    tags: ['event intake'],
    summary: 'Send RUM events',
    description: 'NOTE: Most users do not need to interact directly with the events intake API.\n',
    successStatus: 202,
    successDescription: 'Successful response; all events succeeded.',
  }),
  postIntakeV3RumEvents: oc.route({
    method: 'POST',
    path: '/intake/v3/rum/events',
    tags: ['event intake'],
    summary: 'Send RUM events',
    description: 'NOTE: Most users do not need to interact directly with the events intake API.\n',
    successStatus: 202,
    successDescription: 'Successful response; all events succeeded.',
  }),
  postOpentelemetryProtoCollectorMetricsV1MetricsServiceExport: oc
    .route({
      method: 'POST',
      path: '/opentelemetry.proto.collector.metrics.v1.MetricsService/Export',
      tags: ['opentelemetry intake'],
      summary: 'Send OTLP metrics',
      description:
        'APM Server supports receiving metrics over the OpenTelemetry Protocol (OTLP). This API uses the OTLP/gRPC communication protocol.\n',
    })
    .input(v.object({})),
  postOpentelemetryProtoCollectorTraceV1TraceServiceExport: oc
    .route({
      method: 'POST',
      path: '/opentelemetry.proto.collector.trace.v1.TraceService/Export',
      tags: ['opentelemetry intake'],
      summary: 'Send OTLP traces',
      description:
        'APM Server supports receiving traces over the OpenTelemetry Protocol (OTLP). This API uses the OTLP/gRPC communication protocol.\n',
    })
    .input(v.object({})),
  postOpentelemetryProtoCollectorLogsV1LogsServiceExport: oc
    .route({
      method: 'POST',
      path: '/opentelemetry.proto.collector.logs.v1.LogsService/Export',
      tags: ['opentelemetry intake'],
      summary: 'Send OTLP logs',
      description:
        'APM Server supports receiving logs over the OpenTelemetry Protocol (OTLP). This API uses the OTLP/gRPC communication protocol.\n',
    })
    .input(v.object({})),
  postV1Metrics: oc
    .route({
      method: 'POST',
      path: '/v1/metrics',
      tags: ['opentelemetry intake'],
      summary: 'Send OTLP metrics',
      description:
        'APM Server supports receiving metrics over the OpenTelemetry Protocol (OTLP). This API uses the OTLP/HTTP (protobuf) communication protocol.\n',
    })
    .input(v.object({})),
  postV1Traces: oc
    .route({
      method: 'POST',
      path: '/v1/traces',
      tags: ['opentelemetry intake'],
      summary: 'Send OTLP traces',
      description:
        'APM Server supports receiving traces over the OpenTelemetry Protocol (OTLP). This API uses the OTLP/HTTP (protobuf) communication protocol.\n',
    })
    .input(v.object({})),
  postV1Logs: oc
    .route({
      method: 'POST',
      path: '/v1/logs',
      tags: ['opentelemetry intake'],
      summary: 'Send OTLP logs',
      description:
        'APM Server supports receiving logs over the OpenTelemetry Protocol (OTLP). This API uses the OTLP/HTTP (protobuf) communication protocol.\n',
    })
    .input(v.object({})),
}
