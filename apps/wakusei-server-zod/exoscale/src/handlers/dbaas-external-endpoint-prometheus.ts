import { os } from '@orpc/server'
import * as z from 'zod'
import { DbaasEndpointExternalPrometheusOutputSchema, OperationSchema } from '../components'

export const getDbaasExternalEndpointPrometheusEndpointId = os
  .route({
    method: 'GET',
    path: '/dbaas-external-endpoint-prometheus/{endpoint-id}',
    tags: ['dbaas'],
    description: '[BETA] Get Prometheus external integration endpoint settings',
    successDescription: '200',
  })
  .input(z.object({ 'endpoint-id': z.uuid() }))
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
    z.object({
      'endpoint-id': z.uuid(),
      settings: z
        .object({
          'basic-auth-password': z
            .string()
            .min(8)
            .max(64)
            .meta({ description: 'Prometheus basic authentication password' })
            .exactOptional(),
          'basic-auth-username': z
            .string()
            .regex(/^[a-z0-9\-@_]{5,32}$/)
            .min(5)
            .max(32)
            .meta({ description: 'Prometheus basic authentication username' })
            .exactOptional(),
        })
        .exactOptional(),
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
  .input(z.object({ 'endpoint-id': z.uuid() }))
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
    z.object({
      name: z.string(),
      settings: z
        .object({
          'basic-auth-password': z
            .string()
            .min(8)
            .max(64)
            .meta({ description: 'Prometheus basic authentication password' })
            .exactOptional(),
          'basic-auth-username': z
            .string()
            .regex(/^[a-z0-9\-@_]{5,32}$/)
            .min(5)
            .max(32)
            .meta({ description: 'Prometheus basic authentication username' })
            .exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
