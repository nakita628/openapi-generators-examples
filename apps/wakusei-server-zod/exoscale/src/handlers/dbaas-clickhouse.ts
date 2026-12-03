import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DbaasClickhouseAclConfigSchema,
  DbaasClickhouseRolesSchema,
  DbaasClickhouseUserRoleInputSchema,
  DbaasClickhouseUsersSchema,
  DbaasServiceClickhouseSchema,
  DbaasServiceNameSchema,
  DbaasUserClickhouseSecretsSchema,
  DbaasUserPasswordSchema,
  DbaasUserUsernameSchema,
  JsonSchemaClickhouseSchema,
  OperationSchema,
} from '../components'

export const getDbaasClickhouseName = os
  .route({
    method: 'GET',
    path: '/dbaas-clickhouse/{name}',
    tags: ['dbaas'],
    summary: '[BETA] Get a DBaaS ClickHouse service',
    successDescription: '200',
  })
  .input(z.object({ name: DbaasServiceNameSchema }))
  .output(DbaasServiceClickhouseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDbaasClickhouseName = os
  .route({
    method: 'POST',
    path: '/dbaas-clickhouse/{name}',
    tags: ['dbaas'],
    summary: '[BETA] Create a DBaaS ClickHouse service',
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
      version: z.string().min(1).meta({ description: 'ClickHouse major version' }).exactOptional(),
      'ip-filter': z
        .array(z.string())
        .meta({
          description: "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
        })
        .exactOptional(),
      'clickhouse-settings': JsonSchemaClickhouseSchema.exactOptional(),
      'fork-from-service': DbaasServiceNameSchema.exactOptional(),
      'recovery-backup-name': z
        .string()
        .min(1)
        .meta({
          description: 'Name of a backup to recover from for services that support backup names',
        })
        .exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDbaasClickhouseName = os
  .route({
    method: 'PUT',
    path: '/dbaas-clickhouse/{name}',
    tags: ['dbaas'],
    summary: '[BETA] Update a DBaaS ClickHouse service',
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
      version: z.string().min(1).meta({ description: 'ClickHouse major version' }).exactOptional(),
      'ip-filter': z
        .array(z.string())
        .meta({
          description: "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
        })
        .exactOptional(),
      'clickhouse-settings': JsonSchemaClickhouseSchema.exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDbaasClickhouseName = os
  .route({
    method: 'DELETE',
    path: '/dbaas-clickhouse/{name}',
    tags: ['dbaas'],
    summary: '[BETA] Delete a ClickHouse service',
    successDescription: '200',
  })
  .input(z.object({ name: z.string() }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDbaasClickhouseServiceNameRole = os
  .route({
    method: 'GET',
    path: '/dbaas-clickhouse/{service-name}/role',
    tags: ['dbaas'],
    summary: '[BETA] List DBaaS ClickHouse roles',
    successDescription: '200',
  })
  .input(z.object({ 'service-name': DbaasServiceNameSchema }))
  .output(DbaasClickhouseRolesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDbaasClickhouseServiceNameRoleRoleUuid = os
  .route({
    method: 'DELETE',
    path: '/dbaas-clickhouse/{service-name}/role/{role-uuid}',
    tags: ['dbaas'],
    summary: '[BETA] Delete a DBaaS ClickHouse role',
    successDescription: '200',
  })
  .input(z.object({ 'service-name': DbaasServiceNameSchema, 'role-uuid': z.uuid() }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDbaasClickhouseServiceNameUserUsernamePasswordReset = os
  .route({
    method: 'PUT',
    path: '/dbaas-clickhouse/{service-name}/user/{username}/password/reset',
    tags: ['dbaas'],
    summary: '[BETA] Reset the credentials of a DBaaS ClickHouse user',
    successDescription: '200',
  })
  .input(
    z.object({
      'service-name': DbaasServiceNameSchema,
      username: DbaasUserUsernameSchema,
      password: DbaasUserPasswordSchema.exactOptional(),
    }),
  )
  .output(DbaasUserClickhouseSecretsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDbaasClickhouseServiceNameAclConfig = os
  .route({
    method: 'GET',
    path: '/dbaas-clickhouse/{service-name}/acl-config',
    tags: ['dbaas'],
    summary: '[BETA] Get DBaaS ClickHouse ACL configuration',
    successDescription: '200',
  })
  .input(z.object({ 'service-name': DbaasServiceNameSchema }))
  .output(DbaasClickhouseAclConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDbaasClickhouseServiceNameUser = os
  .route({
    method: 'GET',
    path: '/dbaas-clickhouse/{service-name}/user',
    tags: ['dbaas'],
    summary: '[BETA] List DBaaS ClickHouse users',
    successDescription: '200',
  })
  .input(z.object({ 'service-name': DbaasServiceNameSchema }))
  .output(DbaasClickhouseUsersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDbaasClickhouseServiceNameUser = os
  .route({
    method: 'POST',
    path: '/dbaas-clickhouse/{service-name}/user',
    tags: ['dbaas'],
    summary: '[BETA] Create a DBaaS ClickHouse user',
    successDescription: '200',
  })
  .input(
    z.object({
      'service-name': DbaasServiceNameSchema,
      username: DbaasUserUsernameSchema,
      password: DbaasUserPasswordSchema.exactOptional(),
      roles: z
        .array(DbaasClickhouseUserRoleInputSchema)
        .meta({ description: 'ClickHouse roles to grant to the user' })
        .exactOptional(),
    }),
  )
  .output(DbaasUserClickhouseSecretsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDbaasClickhouseServiceNameUserUsernamePasswordReveal = os
  .route({
    method: 'GET',
    path: '/dbaas-clickhouse/{service-name}/user/{username}/password/reveal',
    tags: ['dbaas'],
    summary: '[BETA] Reveal the secrets of a DBaaS ClickHouse user',
    successDescription: '200',
  })
  .input(z.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
  .output(DbaasUserClickhouseSecretsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDbaasClickhouseServiceNameUserUserUuid = os
  .route({
    method: 'DELETE',
    path: '/dbaas-clickhouse/{service-name}/user/{user-uuid}',
    tags: ['dbaas'],
    summary: '[BETA] Delete a DBaaS ClickHouse user',
    successDescription: '200',
  })
  .input(z.object({ 'service-name': DbaasServiceNameSchema, 'user-uuid': z.uuid() }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDbaasClickhouseNameMaintenanceStart = os
  .route({
    method: 'PUT',
    path: '/dbaas-clickhouse/{name}/maintenance/start',
    tags: ['dbaas'],
    summary: '[BETA] Initiate ClickHouse maintenance update',
    successDescription: '200',
  })
  .input(z.object({ name: DbaasServiceNameSchema }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
