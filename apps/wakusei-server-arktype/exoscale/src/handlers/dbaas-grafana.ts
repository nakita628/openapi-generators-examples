import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ name: DbaasServiceNameSchema }))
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
  .input(type({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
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
    type({
      'service-name': DbaasServiceNameSchema,
      username: DbaasUserUsernameSchema,
      'password?': DbaasUserPasswordSchema,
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
  .input(type({ name: DbaasServiceNameSchema }))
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
      'fork-from-service?': DbaasServiceNameSchema,
      'grafana-settings?': JsonSchemaGrafanaSchema,
      'ip-filter?': type('string[]').describe(
        'Allowed CIDR address blocks for incoming connections',
      ),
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
      'grafana-settings?': JsonSchemaGrafanaSchema,
      'ip-filter?': type('string[]').describe(
        'Allowed CIDR address blocks for incoming connections',
      ),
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
  .input(type({ name: type('string') }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
