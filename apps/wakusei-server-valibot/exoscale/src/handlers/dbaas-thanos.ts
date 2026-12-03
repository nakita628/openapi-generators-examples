import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ name: DbaasServiceNameSchema }))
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
  .input(v.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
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
  .input(v.object({ name: DbaasServiceNameSchema }))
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
    v.object({
      name: DbaasServiceNameSchema,
      maintenance: v.optional(
        v.pipe(
          v.object({
            dow: v.pipe(
              v.picklist([
                'saturday',
                'tuesday',
                'never',
                'wednesday',
                'sunday',
                'friday',
                'monday',
                'thursday',
              ]),
              v.description('Day of week for installing updates'),
            ),
            time: v.pipe(
              v.pipe(v.string(), v.codePoints(8)),
              v.description('Time for installing updates, UTC'),
            ),
          }),
          v.description('Automatic maintenance settings'),
        ),
      ),
      plan: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        v.description('Subscription plan'),
      ),
      'termination-protection': v.optional(
        v.pipe(
          v.boolean(),
          v.description('Service is protected against termination and powering off'),
        ),
      ),
      'ip-filter': v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('Allowed CIDR address blocks for incoming connections'),
        ),
      ),
      'thanos-settings': v.optional(JsonSchemaThanosSchema),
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
    v.object({
      name: DbaasServiceNameSchema,
      maintenance: v.optional(
        v.pipe(
          v.object({
            dow: v.pipe(
              v.picklist([
                'saturday',
                'tuesday',
                'never',
                'wednesday',
                'sunday',
                'friday',
                'monday',
                'thursday',
              ]),
              v.description('Day of week for installing updates'),
            ),
            time: v.pipe(
              v.pipe(v.string(), v.codePoints(8)),
              v.description('Time for installing updates, UTC'),
            ),
          }),
          v.description('Automatic maintenance settings'),
        ),
      ),
      plan: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description('Subscription plan'),
        ),
      ),
      'termination-protection': v.optional(
        v.pipe(
          v.boolean(),
          v.description('Service is protected against termination and powering off'),
        ),
      ),
      'ip-filter': v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('Allowed CIDR address blocks for incoming connections'),
        ),
      ),
      'thanos-settings': v.optional(JsonSchemaThanosSchema),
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
  .input(v.object({ name: v.string() }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
