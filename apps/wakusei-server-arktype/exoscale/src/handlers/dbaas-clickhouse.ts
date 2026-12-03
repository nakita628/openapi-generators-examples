import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ name: DbaasServiceNameSchema }))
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
      'version?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('ClickHouse major version'),
      'ip-filter?': type('string[]').describe(
        "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
      ),
      'clickhouse-settings?': JsonSchemaClickhouseSchema,
      'fork-from-service?': DbaasServiceNameSchema,
      'recovery-backup-name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Name of a backup to recover from for services that support backup names'),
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
      'version?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('ClickHouse major version'),
      'ip-filter?': type('string[]').describe(
        "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
      ),
      'clickhouse-settings?': JsonSchemaClickhouseSchema,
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
  .input(type({ name: type('string') }))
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
  .input(type({ 'service-name': DbaasServiceNameSchema }))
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
  .input(type({ 'service-name': DbaasServiceNameSchema, 'role-uuid': type('string.uuid') }))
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
    type({
      'service-name': DbaasServiceNameSchema,
      username: DbaasUserUsernameSchema,
      'password?': DbaasUserPasswordSchema,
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
  .input(type({ 'service-name': DbaasServiceNameSchema }))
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
  .input(type({ 'service-name': DbaasServiceNameSchema }))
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
    type({
      'service-name': DbaasServiceNameSchema,
      username: DbaasUserUsernameSchema,
      'password?': DbaasUserPasswordSchema,
      'roles?': type(DbaasClickhouseUserRoleInputSchema)
        .array()
        .describe('ClickHouse roles to grant to the user'),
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
  .input(type({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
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
  .input(type({ 'service-name': DbaasServiceNameSchema, 'user-uuid': type('string.uuid') }))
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
  .input(type({ name: DbaasServiceNameSchema }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
