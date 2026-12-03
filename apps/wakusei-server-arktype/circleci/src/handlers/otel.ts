import { os } from '@orpc/server'
import { type } from 'arktype'
import { CreateExporterRequestSchema, ExporterListSchema, ExporterSchema } from '../components'

export const getOtelExporters = os
  .route({
    method: 'GET',
    path: '/otel/exporters',
    tags: ['OTel'],
    summary: '🧪 List OTLP exporters',
    description:
      '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\n[__EXPERIMENTAL__] Returns a list of OTLP exporter configurations for the given organization.',
    successDescription: 'List of OTLP exporters.',
  })
  .input(type({ 'org-id': type('string.uuid') }))
  .output(ExporterListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOtelExporters = os
  .route({
    method: 'POST',
    path: '/otel/exporters',
    tags: ['OTel'],
    summary: '🧪 Create an OTLP exporter',
    description:
      '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\n[__EXPERIMENTAL__] Creates a new OTLP exporter configuration for the given organization. A maximum of 5 exporter configurations are allowed per organization.',
    successStatus: 201,
    successDescription: 'OTLP exporter created.',
  })
  .input(CreateExporterRequestSchema)
  .output(ExporterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOtelExportersOtelExporterId = os
  .route({
    method: 'DELETE',
    path: '/otel/exporters/{otel_exporter_id}',
    tags: ['OTel'],
    summary: '🧪 Delete an OTLP exporter',
    description:
      '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\n[__EXPERIMENTAL__] Deletes an OTLP exporter configuration by ID.',
    successStatus: 204,
    successDescription: 'OTLP exporter deleted.',
  })
  .input(type({ otel_exporter_id: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
