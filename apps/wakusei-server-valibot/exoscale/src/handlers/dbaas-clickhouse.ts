import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ name: DbaasServiceNameSchema }))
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
      version: v.optional(
        v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('ClickHouse major version')),
      ),
      'ip-filter': v.optional(
        v.pipe(
          v.array(v.string()),
          v.description("Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'"),
        ),
      ),
      'clickhouse-settings': v.optional(JsonSchemaClickhouseSchema),
      'fork-from-service': v.optional(DbaasServiceNameSchema),
      'recovery-backup-name': v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Name of a backup to recover from for services that support backup names'),
        ),
      ),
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
      version: v.optional(
        v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('ClickHouse major version')),
      ),
      'ip-filter': v.optional(
        v.pipe(
          v.array(v.string()),
          v.description("Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'"),
        ),
      ),
      'clickhouse-settings': v.optional(JsonSchemaClickhouseSchema),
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
  .input(v.object({ name: v.string() }))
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
  .input(v.object({ 'service-name': DbaasServiceNameSchema }))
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
  .input(
    v.object({
      'service-name': DbaasServiceNameSchema,
      'role-uuid': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      'service-name': DbaasServiceNameSchema,
      username: DbaasUserUsernameSchema,
      password: v.optional(DbaasUserPasswordSchema),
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
  .input(v.object({ 'service-name': DbaasServiceNameSchema }))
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
  .input(v.object({ 'service-name': DbaasServiceNameSchema }))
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
    v.object({
      'service-name': DbaasServiceNameSchema,
      username: DbaasUserUsernameSchema,
      password: v.optional(DbaasUserPasswordSchema),
      roles: v.optional(
        v.pipe(
          v.array(DbaasClickhouseUserRoleInputSchema),
          v.description('ClickHouse roles to grant to the user'),
        ),
      ),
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
  .input(v.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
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
  .input(
    v.object({
      'service-name': DbaasServiceNameSchema,
      'user-uuid': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
  .input(v.object({ name: DbaasServiceNameSchema }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
