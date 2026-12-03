import { os } from '@orpc/server'
import * as v from 'valibot'

export const getMetricsStreamOwnerId = os
  .route({
    method: 'GET',
    path: '/metrics-stream/{ownerId}',
    tags: ['Metrics'],
    summary: 'Retrieve metrics stream',
    description: 'Returns metrics stream information for the specified workspace.',
    successDescription: 'The metrics stream integration for the owner',
  })
  .input(v.object({ ownerId: v.string() }))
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
    v.object({
      ownerId: v.string(),
      provider: v.optional(
        v.pipe(
          v.picklist([
            'BETTER_STACK',
            'GRAFANA',
            'DATADOG',
            'NEW_RELIC',
            'HONEYCOMB',
            'SIGNOZ',
            'GROUNDCOVER',
            'LOGFIRE',
            'CUSTOM',
          ]),
          v.description('Provider to send metrics to'),
        ),
      ),
      url: v.optional(v.pipe(v.string(), v.description('The endpoint URL to stream metrics to'))),
      token: v.optional(
        v.pipe(v.string(), v.description('Authentication token for the metrics stream')),
      ),
    }),
  )
  .output(
    v.object({
      ownerId: v.pipe(v.string(), v.description('The ID of the owner')),
      provider: v.lazy(
        () =>
          Paths1metricsStream1OwnerIdPutRequestBodyContentApplication1jsonSchemaPropertiesProvider,
      ),
      url: v.pipe(v.string(), v.description('The endpoint URL to stream metrics to')),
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
  .input(v.object({ ownerId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
