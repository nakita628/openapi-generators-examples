import { os } from '@orpc/server'
import * as v from 'valibot'

export const postOpentelemetryProtoCollectorMetricsV1MetricsServiceExport = os
  .route({
    method: 'POST',
    path: '/opentelemetry.proto.collector.metrics.v1.MetricsService/Export',
    tags: ['opentelemetry intake'],
    summary: 'Send OTLP metrics',
    description:
      'APM Server supports receiving metrics over the OpenTelemetry Protocol (OTLP). This API uses the OTLP/gRPC communication protocol.\n',
  })
  .input(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
