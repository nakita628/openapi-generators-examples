import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ name: DbaasServiceNameSchema }))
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
  .input(type({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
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
  .input(type({ name: DbaasServiceNameSchema }))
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
    type({
      name: DbaasServiceNameSchema,
      'maintenance?': type({
        dow: type(
          "'saturday' | 'tuesday' | 'never' | 'wednesday' | 'sunday' | 'friday' | 'monday' | 'thursday'",
        ).describe('Day of week for installing updates'),
        time: type('string')
          .narrow((data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'))
          .describe('Time for installing updates, UTC'),
      }).describe('Automatic maintenance settings'),
      plan: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Subscription plan'),
      'termination-protection?': type('boolean').describe(
        'Service is protected against termination and powering off',
      ),
      'ip-filter?': type('string[]').describe(
        'Allowed CIDR address blocks for incoming connections',
      ),
      'thanos-settings?': JsonSchemaThanosSchema,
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
    type({
      name: DbaasServiceNameSchema,
      'maintenance?': type({
        dow: type(
          "'saturday' | 'tuesday' | 'never' | 'wednesday' | 'sunday' | 'friday' | 'monday' | 'thursday'",
        ).describe('Day of week for installing updates'),
        time: type('string')
          .narrow((data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'))
          .describe('Time for installing updates, UTC'),
      }).describe('Automatic maintenance settings'),
      'plan?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Subscription plan'),
      'termination-protection?': type('boolean').describe(
        'Service is protected against termination and powering off',
      ),
      'ip-filter?': type('string[]').describe(
        'Allowed CIDR address blocks for incoming connections',
      ),
      'thanos-settings?': JsonSchemaThanosSchema,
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
  .input(type({ name: type('string') }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
