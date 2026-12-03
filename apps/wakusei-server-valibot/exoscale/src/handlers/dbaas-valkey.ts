import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  DbaasServiceNameSchema,
  DbaasServiceValkeySchema,
  DbaasUserPasswordSchema,
  DbaasUserUsernameSchema,
  DbaasUserValkeySecretsSchema,
  DbaasValkeyUserAccessControlSchema,
  DbaasValkeyUsersSchema,
  EnumMigrationMethodSchema,
  JsonSchemaValkeySchema,
  OperationSchema,
} from '../components'

export const postDbaasValkeyNameMigrationStop = os
  .route({
    method: 'POST',
    path: '/dbaas-valkey/{name}/migration/stop',
    tags: ['dbaas'],
    summary: 'Stop a DBaaS Valkey migration',
    successDescription: '200',
  })
  .input(v.object({ name: DbaasServiceNameSchema }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDbaasValkeyServiceNameUserUsernamePasswordReset = os
  .route({
    method: 'PUT',
    path: '/dbaas-valkey/{service-name}/user/{username}/password/reset',
    tags: ['dbaas'],
    summary: 'Reset the credentials of a DBaaS Valkey user',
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

export const putDbaasValkeyServiceNameUserUsername = os
  .route({
    method: 'PUT',
    path: '/dbaas-valkey/{service-name}/user/{username}',
    tags: ['dbaas'],
    summary: 'Update access control for one DBaaS Valkey service user',
    successDescription: '200',
  })
  .input(
    v.object({
      'service-name': DbaasServiceNameSchema,
      username: DbaasUserUsernameSchema,
      'access-control': v.optional(DbaasValkeyUserAccessControlSchema),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDbaasValkeyServiceNameUserUsername = os
  .route({
    method: 'DELETE',
    path: '/dbaas-valkey/{service-name}/user/{username}',
    tags: ['dbaas'],
    summary: 'Delete a DBaaS Valkey user',
    successDescription: '200',
  })
  .input(v.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDbaasValkeyName = os
  .route({
    method: 'GET',
    path: '/dbaas-valkey/{name}',
    tags: ['dbaas'],
    description: 'Get a DBaaS Valkey service',
    successDescription: '200',
  })
  .input(v.object({ name: DbaasServiceNameSchema }))
  .output(DbaasServiceValkeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDbaasValkeyName = os
  .route({
    method: 'POST',
    path: '/dbaas-valkey/{name}',
    tags: ['dbaas'],
    summary: 'Create a DBaaS Valkey service',
    description: 'Create a DBaaS Valkey service',
    successDescription: '200',
  })
  .input(
    v.object({
      name: DbaasServiceNameSchema,
      'valkey-settings': v.optional(JsonSchemaValkeySchema),
      'ip-filter': v.optional(
        v.pipe(
          v.array(v.string()),
          v.description("Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'"),
        ),
      ),
      'termination-protection': v.optional(
        v.pipe(
          v.boolean(),
          v.description('Service is protected against termination and powering off'),
        ),
      ),
      'fork-from-service': v.optional(DbaasServiceNameSchema),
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
      version: v.optional(
        v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Valkey major version')),
      ),
      'recovery-backup-name': v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Name of a backup to recover from for services that support backup names'),
        ),
      ),
      plan: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        v.description('Subscription plan'),
      ),
      migration: v.optional(
        v.pipe(
          v.object({
            host: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
              v.description('Hostname or IP address of the server where to migrate data from'),
            ),
            port: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
                v.minValue(1n),
                v.maxValue(65535n),
              ),
              v.description('Port number of the server where to migrate data from'),
            ),
            password: v.optional(
              v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
                v.description(
                  'Password for authentication with the server where to migrate data from',
                ),
              ),
            ),
            ssl: v.optional(
              v.pipe(
                v.boolean(),
                v.description('The server where to migrate data from is secured with SSL'),
              ),
            ),
            username: v.optional(
              v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
                v.description(
                  'User name for authentication with the server where to migrate data from',
                ),
              ),
            ),
            dbname: v.optional(
              v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(63)),
                v.description('Database name for bootstrapping the initial connection'),
              ),
            ),
            'ignore-dbs': v.optional(
              v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
                v.description(
                  'Comma-separated list of databases, which should be ignored during migration (supported by MySQL only at the moment)',
                ),
              ),
            ),
            method: v.optional(
              v.pipe(EnumMigrationMethodSchema, v.description('The migration method to be used')),
            ),
          }),
          v.description('Migrate data from existing server'),
        ),
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDbaasValkeyName = os
  .route({
    method: 'PUT',
    path: '/dbaas-valkey/{name}',
    tags: ['dbaas'],
    description: 'Update a DBaaS Valkey service',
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
          v.description("Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'"),
        ),
      ),
      migration: v.optional(
        v.pipe(
          v.object({
            host: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
              v.description('Hostname or IP address of the server where to migrate data from'),
            ),
            port: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
                v.minValue(1n),
                v.maxValue(65535n),
              ),
              v.description('Port number of the server where to migrate data from'),
            ),
            password: v.optional(
              v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
                v.description(
                  'Password for authentication with the server where to migrate data from',
                ),
              ),
            ),
            ssl: v.optional(
              v.pipe(
                v.boolean(),
                v.description('The server where to migrate data from is secured with SSL'),
              ),
            ),
            username: v.optional(
              v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
                v.description(
                  'User name for authentication with the server where to migrate data from',
                ),
              ),
            ),
            dbname: v.optional(
              v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(63)),
                v.description('Database name for bootstrapping the initial connection'),
              ),
            ),
            'ignore-dbs': v.optional(
              v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
                v.description(
                  'Comma-separated list of databases, which should be ignored during migration (supported by MySQL only at the moment)',
                ),
              ),
            ),
            method: v.optional(
              v.pipe(EnumMigrationMethodSchema, v.description('The migration method to be used')),
            ),
          }),
          v.description('Migrate data from existing server'),
        ),
      ),
      version: v.optional(
        v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Valkey major version')),
      ),
      'valkey-settings': v.optional(JsonSchemaValkeySchema),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDbaasValkeyName = os
  .route({
    method: 'DELETE',
    path: '/dbaas-valkey/{name}',
    tags: ['dbaas'],
    summary: 'Delete a Valkey service',
    successDescription: '200',
  })
  .input(v.object({ name: v.string() }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDbaasValkeyNameMaintenanceStart = os
  .route({
    method: 'PUT',
    path: '/dbaas-valkey/{name}/maintenance/start',
    tags: ['dbaas'],
    summary: 'Initiate Valkey maintenance update',
    successDescription: '200',
  })
  .input(v.object({ name: DbaasServiceNameSchema }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDbaasValkeyServiceNameUserUsernamePasswordReveal = os
  .route({
    method: 'GET',
    path: '/dbaas-valkey/{service-name}/user/{username}/password/reveal',
    tags: ['dbaas'],
    summary: 'Reveal the secrets of a DBaaS Valkey user',
    successDescription: '200',
  })
  .input(v.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
  .output(DbaasUserValkeySecretsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDbaasValkeyServiceNameUser = os
  .route({
    method: 'GET',
    path: '/dbaas-valkey/{service-name}/user',
    tags: ['dbaas'],
    summary: 'List DBaaS Valkey users with ACL configuration',
    successDescription: '200',
  })
  .input(v.object({ 'service-name': DbaasServiceNameSchema }))
  .output(DbaasValkeyUsersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDbaasValkeyServiceNameUser = os
  .route({
    method: 'POST',
    path: '/dbaas-valkey/{service-name}/user',
    tags: ['dbaas'],
    summary: 'Create a DBaaS Valkey user',
    successDescription: '200',
  })
  .input(
    v.object({
      'service-name': DbaasServiceNameSchema,
      username: DbaasUserUsernameSchema,
      'access-control': v.optional(DbaasValkeyUserAccessControlSchema),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
