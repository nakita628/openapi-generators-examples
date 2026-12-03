import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ name: DbaasServiceNameSchema }))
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
  .input(v.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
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
    v.object({
      'service-name': DbaasServiceNameSchema,
      username: DbaasUserUsernameSchema,
      password: v.optional(DbaasUserPasswordSchema),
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
  .input(v.object({ name: DbaasServiceNameSchema }))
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
      'fork-from-service': v.optional(DbaasServiceNameSchema),
      'grafana-settings': v.optional(JsonSchemaGrafanaSchema),
      'ip-filter': v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('Allowed CIDR address blocks for incoming connections'),
        ),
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
      'grafana-settings': v.optional(JsonSchemaGrafanaSchema),
      'ip-filter': v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('Allowed CIDR address blocks for incoming connections'),
        ),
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
  .input(v.object({ name: v.string() }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
