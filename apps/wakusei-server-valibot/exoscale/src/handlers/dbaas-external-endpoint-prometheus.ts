import { os } from '@orpc/server'
import * as v from 'valibot'
import { DbaasEndpointExternalPrometheusOutputSchema, OperationSchema } from '../components'

export const getDbaasExternalEndpointPrometheusEndpointId = os
  .route({
    method: 'GET',
    path: '/dbaas-external-endpoint-prometheus/{endpoint-id}',
    tags: ['dbaas'],
    description: '[BETA] Get Prometheus external integration endpoint settings',
    successDescription: '200',
  })
  .input(
    v.object({
      'endpoint-id': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      'endpoint-id': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      settings: v.optional(
        v.partial(
          v.object({
            'basic-auth-password': v.pipe(
              v.pipe(v.string(), v.minCodePoints(8), v.maxCodePoints(64)),
              v.description('Prometheus basic authentication password'),
            ),
            'basic-auth-username': v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^[a-z0-9\-@_]{5,32}$/),
                v.minCodePoints(5),
                v.maxCodePoints(32),
              ),
              v.description('Prometheus basic authentication username'),
            ),
          }),
        ),
      ),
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
  .input(
    v.object({
      'endpoint-id': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      name: v.string(),
      settings: v.optional(
        v.partial(
          v.object({
            'basic-auth-password': v.pipe(
              v.pipe(v.string(), v.minCodePoints(8), v.maxCodePoints(64)),
              v.description('Prometheus basic authentication password'),
            ),
            'basic-auth-username': v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^[a-z0-9\-@_]{5,32}$/),
                v.minCodePoints(5),
                v.maxCodePoints(32),
              ),
              v.description('Prometheus basic authentication username'),
            ),
          }),
        ),
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
