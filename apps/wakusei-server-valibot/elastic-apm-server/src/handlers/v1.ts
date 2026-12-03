import { os } from '@orpc/server'
import * as v from 'valibot'

export const postV1Metrics = os
  .route({
    method: 'POST',
    path: '/v1/metrics',
    tags: ['opentelemetry intake'],
    summary: 'Send OTLP metrics',
    description:
      'APM Server supports receiving metrics over the OpenTelemetry Protocol (OTLP). This API uses the OTLP/HTTP (protobuf) communication protocol.\n',
  })
  .input(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Traces = os
  .route({
    method: 'POST',
    path: '/v1/traces',
    tags: ['opentelemetry intake'],
    summary: 'Send OTLP traces',
    description:
      'APM Server supports receiving traces over the OpenTelemetry Protocol (OTLP). This API uses the OTLP/HTTP (protobuf) communication protocol.\n',
  })
  .input(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Logs = os
  .route({
    method: 'POST',
    path: '/v1/logs',
    tags: ['opentelemetry intake'],
    summary: 'Send OTLP logs',
    description:
      'APM Server supports receiving logs over the OpenTelemetry Protocol (OTLP). This API uses the OTLP/HTTP (protobuf) communication protocol.\n',
  })
  .input(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
