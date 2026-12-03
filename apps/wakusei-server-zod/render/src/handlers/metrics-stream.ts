import { os } from '@orpc/server'
import * as z from 'zod'

export const getMetricsStreamOwnerId = os
  .route({
    method: 'GET',
    path: '/metrics-stream/{ownerId}',
    tags: ['Metrics'],
    summary: 'Retrieve metrics stream',
    description: 'Returns metrics stream information for the specified workspace.',
    successDescription: 'The metrics stream integration for the owner',
  })
  .input(z.object({ ownerId: z.string() }))
  .output(Paths1metricsStream1OwnerIdPutResponses200ContentApplication1jsonSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMetricsStreamOwnerId = os
  .route({
    method: 'PUT',
    path: '/metrics-stream/{ownerId}',
    tags: ['Metrics'],
    summary: 'Create or update metrics stream',
    description: 'Creates or updates the metrics stream for the specified workspace.',
    successDescription: 'metrics stream successfully updated',
  })
  .input(
    z.object({
      ownerId: z.string(),
      provider: z
        .enum([
          'BETTER_STACK',
          'GRAFANA',
          'DATADOG',
          'NEW_RELIC',
          'HONEYCOMB',
          'SIGNOZ',
          'GROUNDCOVER',
          'LOGFIRE',
          'CUSTOM',
        ])
        .meta({ description: 'Provider to send metrics to' })
        .exactOptional(),
      url: z
        .string()
        .meta({ description: 'The endpoint URL to stream metrics to' })
        .exactOptional(),
      token: z
        .string()
        .meta({ description: 'Authentication token for the metrics stream' })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      ownerId: z.string().meta({ description: 'The ID of the owner' }),
      provider: z.lazy(
        () =>
          Paths1metricsStream1OwnerIdPutRequestBodyContentApplication1jsonSchemaPropertiesProvider,
      ),
      url: z.string().meta({ description: 'The endpoint URL to stream metrics to' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMetricsStreamOwnerId = os
  .route({
    method: 'DELETE',
    path: '/metrics-stream/{ownerId}',
    tags: ['Metrics'],
    summary: 'Delete metrics stream',
    description: 'Deletes the metrics stream for the specified workspace.',
    successStatus: 204,
    successDescription: 'metrics stream integration deleted successfully',
  })
  .input(z.object({ ownerId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
