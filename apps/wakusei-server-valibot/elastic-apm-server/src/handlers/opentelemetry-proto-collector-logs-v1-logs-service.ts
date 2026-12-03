import { os } from '@orpc/server'
import * as v from 'valibot'

export const postOpentelemetryProtoCollectorLogsV1LogsServiceExport = os
  .route({
    method: 'POST',
    path: '/opentelemetry.proto.collector.logs.v1.LogsService/Export',
    tags: ['opentelemetry intake'],
    summary: 'Send OTLP logs',
    description:
      'APM Server supports receiving logs over the OpenTelemetry Protocol (OTLP). This API uses the OTLP/gRPC communication protocol.\n',
  })
  .input(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
