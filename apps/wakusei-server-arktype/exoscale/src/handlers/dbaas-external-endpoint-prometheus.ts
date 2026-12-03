import { os } from '@orpc/server'
import { type } from 'arktype'
import { DbaasEndpointExternalPrometheusOutputSchema, OperationSchema } from '../components'

export const getDbaasExternalEndpointPrometheusEndpointId = os
  .route({
    method: 'GET',
    path: '/dbaas-external-endpoint-prometheus/{endpoint-id}',
    tags: ['dbaas'],
    description: '[BETA] Get Prometheus external integration endpoint settings',
    successDescription: '200',
  })
  .input(type({ 'endpoint-id': type('string.uuid') }))
  .output(DbaasEndpointExternalPrometheusOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDbaasExternalEndpointPrometheusEndpointId = os
  .route({
    method: 'PUT',
    path: '/dbaas-external-endpoint-prometheus/{endpoint-id}',
    tags: ['dbaas'],
    description: '[BETA] Update Prometheus external integration endpoint',
    successDescription: '200',
  })
  .input(
    type({
      'endpoint-id': type('string.uuid'),
      'settings?': type({
        'basic-auth-password?': type('string')
          .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Prometheus basic authentication password'),
        'basic-auth-username?': type('string')
          .and(/^[a-z0-9\-@_]{5,32}$/)
          .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
          .describe('Prometheus basic authentication username'),
      }),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDbaasExternalEndpointPrometheusEndpointId = os
  .route({
    method: 'DELETE',
    path: '/dbaas-external-endpoint-prometheus/{endpoint-id}',
    tags: ['dbaas'],
    description: '[BETA] Delete Prometheus external integration endpoint',
    successDescription: '200',
  })
  .input(type({ 'endpoint-id': type('string.uuid') }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDbaasExternalEndpointPrometheusName = os
  .route({
    method: 'POST',
    path: '/dbaas-external-endpoint-prometheus/{name}',
    tags: ['dbaas'],
    description: '[BETA] Create Prometheus external integration endpoint',
    successDescription: '200',
  })
  .input(
    type({
      name: type('string'),
      'settings?': type({
        'basic-auth-password?': type('string')
          .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Prometheus basic authentication password'),
        'basic-auth-username?': type('string')
          .and(/^[a-z0-9\-@_]{5,32}$/)
          .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
          .describe('Prometheus basic authentication username'),
      }),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
