import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DbaasServiceGrafanaSchema,
  DbaasServiceNameSchema,
  DbaasUserGrafanaSecretsSchema,
  DbaasUserPasswordSchema,
  DbaasUserUsernameSchema,
  JsonSchemaGrafanaSchema,
  OperationSchema,
} from '../components'

export const putDbaasGrafanaNameMaintenanceStart = os
  .route({
    method: 'PUT',
    path: '/dbaas-grafana/{name}/maintenance/start',
    tags: ['dbaas'],
    summary: 'Initiate Grafana maintenance update',
    successDescription: '200',
  })
  .input(z.object({ name: DbaasServiceNameSchema }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDbaasGrafanaServiceNameUserUsernamePasswordReveal = os
  .route({
    method: 'GET',
    path: '/dbaas-grafana/{service-name}/user/{username}/password/reveal',
    tags: ['dbaas'],
    summary: 'Reveal the secrets of a DBaaS Grafana user',
    successDescription: '200',
  })
  .input(z.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
  .output(DbaasUserGrafanaSecretsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDbaasGrafanaServiceNameUserUsernamePasswordReset = os
  .route({
    method: 'PUT',
    path: '/dbaas-grafana/{service-name}/user/{username}/password/reset',
    tags: ['dbaas'],
    summary: 'Reset the credentials of a DBaaS Grafana user',
    description: 'If no password is provided one will be generated automatically.',
    successDescription: '200',
  })
  .input(
    z.object({
      'service-name': DbaasServiceNameSchema,
      username: DbaasUserUsernameSchema,
      password: DbaasUserPasswordSchema.exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDbaasGrafanaName = os
  .route({
    method: 'GET',
    path: '/dbaas-grafana/{name}',
    tags: ['dbaas'],
    summary: 'Get a DBaaS Grafana service',
    successDescription: '200',
  })
  .input(z.object({ name: DbaasServiceNameSchema }))
  .output(DbaasServiceGrafanaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDbaasGrafanaName = os
  .route({
    method: 'POST',
    path: '/dbaas-grafana/{name}',
    tags: ['dbaas'],
    description: 'Create a DBaaS Grafana service',
    successDescription: '200',
  })
  .input(
    z.object({
      name: DbaasServiceNameSchema,
      maintenance: z
        .object({
          dow: z
            .enum([
              'saturday',
              'tuesday',
              'never',
              'wednesday',
              'sunday',
              'friday',
              'monday',
              'thursday',
            ])
            .meta({ description: 'Day of week for installing updates' }),
          time: z.string().length(8).meta({ description: 'Time for installing updates, UTC' }),
        })
        .meta({ description: 'Automatic maintenance settings' })
        .exactOptional(),
      plan: z.string().min(1).max(128).meta({ description: 'Subscription plan' }),
      'termination-protection': z
        .boolean()
        .meta({ description: 'Service is protected against termination and powering off' })
        .exactOptional(),
      'fork-from-service': DbaasServiceNameSchema.exactOptional(),
      'grafana-settings': JsonSchemaGrafanaSchema.exactOptional(),
      'ip-filter': z
        .array(z.string())
        .meta({ description: 'Allowed CIDR address blocks for incoming connections' })
        .exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDbaasGrafanaName = os
  .route({
    method: 'PUT',
    path: '/dbaas-grafana/{name}',
    tags: ['dbaas'],
    summary: 'Update a DBaaS Grafana service',
    successDescription: '200',
  })
  .input(
    z.object({
      name: DbaasServiceNameSchema,
      maintenance: z
        .object({
          dow: z
            .enum([
              'saturday',
              'tuesday',
              'never',
              'wednesday',
              'sunday',
              'friday',
              'monday',
              'thursday',
            ])
            .meta({ description: 'Day of week for installing updates' }),
          time: z.string().length(8).meta({ description: 'Time for installing updates, UTC' }),
        })
        .meta({ description: 'Automatic maintenance settings' })
        .exactOptional(),
      plan: z.string().min(1).max(128).meta({ description: 'Subscription plan' }).exactOptional(),
      'termination-protection': z
        .boolean()
        .meta({ description: 'Service is protected against termination and powering off' })
        .exactOptional(),
      'grafana-settings': JsonSchemaGrafanaSchema.exactOptional(),
      'ip-filter': z
        .array(z.string())
        .meta({ description: 'Allowed CIDR address blocks for incoming connections' })
        .exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDbaasGrafanaName = os
  .route({
    method: 'DELETE',
    path: '/dbaas-grafana/{name}',
    tags: ['dbaas'],
    summary: 'Delete a Grafana service',
    successDescription: '200',
  })
  .input(z.object({ name: z.string() }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
