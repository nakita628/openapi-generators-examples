import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ name: DbaasServiceNameSchema }))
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
    type({
      'service-name': DbaasServiceNameSchema,
      username: DbaasUserUsernameSchema,
      'password?': DbaasUserPasswordSchema,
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
    type({
      'service-name': DbaasServiceNameSchema,
      username: DbaasUserUsernameSchema,
      'access-control?': DbaasValkeyUserAccessControlSchema,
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
  .input(type({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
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
  .input(type({ name: DbaasServiceNameSchema }))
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
    type({
      name: DbaasServiceNameSchema,
      'valkey-settings?': JsonSchemaValkeySchema,
      'ip-filter?': type('string[]').describe(
        "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
      ),
      'termination-protection?': type('boolean').describe(
        'Service is protected against termination and powering off',
      ),
      'fork-from-service?': DbaasServiceNameSchema,
      'maintenance?': type({
        dow: type(
          "'saturday' | 'tuesday' | 'never' | 'wednesday' | 'sunday' | 'friday' | 'monday' | 'thursday'",
        ).describe('Day of week for installing updates'),
        time: type('string')
          .narrow((data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'))
          .describe('Time for installing updates, UTC'),
      }).describe('Automatic maintenance settings'),
      'version?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Valkey major version'),
      'recovery-backup-name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Name of a backup to recover from for services that support backup names'),
      plan: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Subscription plan'),
      'migration?': type({
        host: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Hostname or IP address of the server where to migrate data from'),
        port: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 65535n || ctx.mustBe('at most 65535'))
          .describe('Port number of the server where to migrate data from'),
        'password?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Password for authentication with the server where to migrate data from'),
        'ssl?': type('boolean').describe(
          'The server where to migrate data from is secured with SSL',
        ),
        'username?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('User name for authentication with the server where to migrate data from'),
        'dbname?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
          .describe('Database name for bootstrapping the initial connection'),
        'ignore-dbs?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            'Comma-separated list of databases, which should be ignored during migration (supported by MySQL only at the moment)',
          ),
        'method?': EnumMigrationMethodSchema.describe('The migration method to be used'),
      }).describe('Migrate data from existing server'),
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
        "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
      ),
      'migration?': type({
        host: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Hostname or IP address of the server where to migrate data from'),
        port: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 65535n || ctx.mustBe('at most 65535'))
          .describe('Port number of the server where to migrate data from'),
        'password?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Password for authentication with the server where to migrate data from'),
        'ssl?': type('boolean').describe(
          'The server where to migrate data from is secured with SSL',
        ),
        'username?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('User name for authentication with the server where to migrate data from'),
        'dbname?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
          .describe('Database name for bootstrapping the initial connection'),
        'ignore-dbs?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            'Comma-separated list of databases, which should be ignored during migration (supported by MySQL only at the moment)',
          ),
        'method?': EnumMigrationMethodSchema.describe('The migration method to be used'),
      }).describe('Migrate data from existing server'),
      'version?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Valkey major version'),
      'valkey-settings?': JsonSchemaValkeySchema,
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
  .input(type({ name: type('string') }))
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
  .input(type({ name: DbaasServiceNameSchema }))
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
  .input(type({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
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
  .input(type({ 'service-name': DbaasServiceNameSchema }))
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
    type({
      'service-name': DbaasServiceNameSchema,
      username: DbaasUserUsernameSchema,
      'access-control?': DbaasValkeyUserAccessControlSchema,
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
