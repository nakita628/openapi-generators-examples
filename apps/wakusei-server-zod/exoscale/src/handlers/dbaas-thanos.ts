import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DbaasServiceNameSchema,
  DbaasServiceThanosSchema,
  DbaasUserThanosSecretsSchema,
  DbaasUserUsernameSchema,
  JsonSchemaThanosSchema,
  OperationSchema,
} from '../components'

export const putDbaasThanosNameMaintenanceStart = os
  .route({
    method: 'PUT',
    path: '/dbaas-thanos/{name}/maintenance/start',
    tags: ['dbaas'],
    summary: 'Initiate Thanos maintenance update',
    successDescription: '200',
  })
  .input(z.object({ name: DbaasServiceNameSchema }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDbaasThanosServiceNameUserUsernamePasswordReveal = os
  .route({
    method: 'GET',
    path: '/dbaas-thanos/{service-name}/user/{username}/password/reveal',
    tags: ['dbaas'],
    summary: 'Reveal the secrets of a DBaaS Thanos user',
    successDescription: '200',
  })
  .input(z.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
  .output(DbaasUserThanosSecretsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDbaasThanosName = os
  .route({
    method: 'GET',
    path: '/dbaas-thanos/{name}',
    tags: ['dbaas'],
    description: 'Get a DBaaS Thanos service',
    successDescription: '200',
  })
  .input(z.object({ name: DbaasServiceNameSchema }))
  .output(DbaasServiceThanosSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDbaasThanosName = os
  .route({
    method: 'POST',
    path: '/dbaas-thanos/{name}',
    tags: ['dbaas'],
    summary: 'Create a DBaaS Thanos service',
    description: 'Create a DBaaS Thanos service',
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
      'ip-filter': z
        .array(z.string())
        .meta({ description: 'Allowed CIDR address blocks for incoming connections' })
        .exactOptional(),
      'thanos-settings': JsonSchemaThanosSchema.exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDbaasThanosName = os
  .route({
    method: 'PUT',
    path: '/dbaas-thanos/{name}',
    tags: ['dbaas'],
    description: 'Update a DBaaS Thanos service',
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
      'ip-filter': z
        .array(z.string())
        .meta({ description: 'Allowed CIDR address blocks for incoming connections' })
        .exactOptional(),
      'thanos-settings': JsonSchemaThanosSchema.exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDbaasThanosName = os
  .route({
    method: 'DELETE',
    path: '/dbaas-thanos/{name}',
    tags: ['dbaas'],
    summary: 'Delete a Thanos service',
    successDescription: '200',
  })
  .input(z.object({ name: z.string() }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
