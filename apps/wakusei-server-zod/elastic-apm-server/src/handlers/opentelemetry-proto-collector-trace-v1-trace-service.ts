import { os } from '@orpc/server'
import * as z from 'zod'

export const postOpentelemetryProtoCollectorTraceV1TraceServiceExport = os
  .route({
    method: 'POST',
    path: '/opentelemetry.proto.collector.trace.v1.TraceService/Export',
    tags: ['opentelemetry intake'],
    summary: 'Send OTLP traces',
    description:
      'APM Server supports receiving traces over the OpenTelemetry Protocol (OTLP). This API uses the OTLP/gRPC communication protocol.\n',
  })
  .input(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
