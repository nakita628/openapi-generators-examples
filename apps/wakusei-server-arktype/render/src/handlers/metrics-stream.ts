import { os } from '@orpc/server'
import { type } from 'arktype'

export const getMetricsStreamOwnerId = os
  .route({
    method: 'GET',
    path: '/metrics-stream/{ownerId}',
    tags: ['Metrics'],
    summary: 'Retrieve metrics stream',
    description: 'Returns metrics stream information for the specified workspace.',
    successDescription: 'The metrics stream integration for the owner',
  })
  .input(type({ ownerId: type('string') }))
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
    type({
      ownerId: type('string'),
      'provider?': type(
        "'BETTER_STACK' | 'GRAFANA' | 'DATADOG' | 'NEW_RELIC' | 'HONEYCOMB' | 'SIGNOZ' | 'GROUNDCOVER' | 'LOGFIRE' | 'CUSTOM'",
      ).describe('Provider to send metrics to'),
      'url?': type('string').describe('The endpoint URL to stream metrics to'),
      'token?': type('string').describe('Authentication token for the metrics stream'),
    }),
  )
  .output(
    type({
      ownerId: type('string').describe('The ID of the owner'),
      provider:
        Paths1metricsStream1OwnerIdPutRequestBodyContentApplication1jsonSchemaPropertiesProvider,
      url: type('string').describe('The endpoint URL to stream metrics to'),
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
  .input(type({ ownerId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
