import { os } from '@orpc/server'
import * as z from 'zod'

export const postOpentelemetryProtoCollectorLogsV1LogsServiceExport = os
  .route({
    method: 'POST',
    path: '/opentelemetry.proto.collector.logs.v1.LogsService/Export',
    tags: ['opentelemetry intake'],
    summary: 'Send OTLP logs',
    description:
      'APM Server supports receiving logs over the OpenTelemetry Protocol (OTLP). This API uses the OTLP/gRPC communication protocol.\n',
  })
  .input(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
