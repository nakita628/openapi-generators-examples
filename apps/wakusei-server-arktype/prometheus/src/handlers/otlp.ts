import { os } from '@orpc/server'

export const postOtlpV1Metrics = os
  .route({
    method: 'POST',
    path: '/otlp/v1/metrics',
    tags: ['otlp'],
    summary: 'OTLP metrics write endpoint',
    description:
      'OpenTelemetry Protocol metrics ingestion endpoint. Accepts OTLP/HTTP metrics in Protocol Buffer format.',
    successStatus: 204,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
