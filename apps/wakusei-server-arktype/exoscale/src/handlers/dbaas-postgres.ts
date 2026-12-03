import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  DbaasDatabaseNameSchema,
  DbaasPgDatabaseNameSchema,
  DbaasPgPoolNameSchema,
  DbaasPgPoolSizeSchema,
  DbaasPgPoolUsernameSchema,
  DbaasPgTargetVersionsSchema,
  DbaasPostgresUsersSchema,
  DbaasServiceNameSchema,
  DbaasServicePgSchema,
  DbaasTaskSchema,
  DbaasUserPasswordSchema,
  DbaasUserPostgresSecretsSchema,
  DbaasUserUsernameSchema,
  EnumMigrationMethodSchema,
  EnumPgPoolModeSchema,
  EnumPgSynchronousReplicationSchema,
  EnumPgVariantSchema,
  JsonSchemaPgSchema,
  JsonSchemaPgauditSchema,
  JsonSchemaPgbouncerSchema,
  JsonSchemaPglookoutSchema,
  JsonSchemaTimescaledbSchema,
  OperationSchema,
} from '../components'

export const postDbaasPostgresServiceUpgradeCheck = os
  .route({
    method: 'POST',
    path: '/dbaas-postgres/{service}/upgrade-check',
    tags: ['dbaas'],
    description: 'Check whether you can upgrade Postgres service to a newer version',
    successDescription: '200',
  })
  .input(type({ service: DbaasServiceNameSchema, 'target-version': DbaasPgTargetVersionsSchema }))
  .output(DbaasTaskSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDbaasPostgresServiceNameConnectionPool = os
  .route({
    method: 'POST',
    path: '/dbaas-postgres/{service-name}/connection-pool',
    tags: ['dbaas'],
    summary: 'Create a DBaaS PostgreSQL connection pool',
    successDescription: '200',
  })
  .input(
    type({
      'service-name': DbaasServiceNameSchema,
      name: DbaasPgPoolNameSchema,
      'database-name': DbaasDatabaseNameSchema,
      'mode?': EnumPgPoolModeSchema,
      'size?': DbaasPgPoolSizeSchema,
      'username?': DbaasPgPoolUsernameSchema,
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDbaasPostgresServiceNameDatabaseDatabaseName = os
  .route({
    method: 'DELETE',
    path: '/dbaas-postgres/{service-name}/database/{database-name}',
    tags: ['dbaas'],
    summary: 'Delete a DBaaS Postgres database',
    successDescription: '200',
  })
  .input(
    type({ 'service-name': DbaasServiceNameSchema, 'database-name': DbaasPgDatabaseNameSchema }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDbaasPostgresNameMigrationStop = os
  .route({
    method: 'POST',
    path: '/dbaas-postgres/{name}/migration/stop',
    tags: ['dbaas'],
    summary: 'Stop a DBaaS PostgreSQL migration',
    successDescription: '200',
  })
  .input(type({ name: DbaasServiceNameSchema }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDbaasPostgresServiceNameUser = os
  .route({
    method: 'POST',
    path: '/dbaas-postgres/{service-name}/user',
    tags: ['dbaas'],
    summary: 'Create a DBaaS Postgres user',
    successDescription: '200',
  })
  .input(
    type({
      'service-name': DbaasServiceNameSchema,
      username: DbaasUserUsernameSchema,
      'allow-replication?': type('boolean'),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDbaasPostgresServiceNameDatabase = os
  .route({
    method: 'POST',
    path: '/dbaas-postgres/{service-name}/database',
    tags: ['dbaas'],
    summary: 'Create a DBaaS Postgres database',
    successDescription: '200',
  })
  .input(
    type({
      'service-name': DbaasServiceNameSchema,
      'database-name': DbaasDatabaseNameSchema,
      'lc-collate?': type('string')
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Default string sort order (LC_COLLATE) for PostgreSQL database'),
      'lc-ctype?': type('string')
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Default character classification (LC_CTYPE) for PostgreSQL database'),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDbaasPostgresServiceNameUserUsername = os
  .route({
    method: 'DELETE',
    path: '/dbaas-postgres/{service-name}/user/{username}',
    tags: ['dbaas'],
    summary: 'Delete a DBaaS Postgres user',
    successDescription: '200',
  })
  .input(type({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDbaasPostgresServiceNameUserUsernameAllowReplication = os
  .route({
    method: 'PUT',
    path: '/dbaas-postgres/{service-name}/user/{username}/allow-replication',
    tags: ['dbaas'],
    summary: 'Update access control for one service user',
    successDescription: '200',
  })
  .input(
    type({
      'service-name': DbaasServiceNameSchema,
      username: DbaasUserUsernameSchema,
      'allow-replication?': type('boolean'),
    }),
  )
  .output(DbaasPostgresUsersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDbaasPostgresNameMaintenanceStart = os
  .route({
    method: 'PUT',
    path: '/dbaas-postgres/{name}/maintenance/start',
    tags: ['dbaas'],
    summary: 'Initiate PostgreSQL maintenance update',
    successDescription: '200',
  })
  .input(type({ name: DbaasServiceNameSchema }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDbaasPostgresServiceNameConnectionPoolConnectionPoolName = os
  .route({
    method: 'PUT',
    path: '/dbaas-postgres/{service-name}/connection-pool/{connection-pool-name}',
    tags: ['dbaas'],
    summary: 'Update a DBaaS PostgreSQL connection pool',
    successDescription: '200',
  })
  .input(
    type({
      'service-name': DbaasServiceNameSchema,
      'connection-pool-name': DbaasPgPoolNameSchema,
      'database-name?': DbaasDatabaseNameSchema,
      'mode?': EnumPgPoolModeSchema,
      'size?': DbaasPgPoolSizeSchema,
      'username?': DbaasPgPoolUsernameSchema,
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDbaasPostgresServiceNameConnectionPoolConnectionPoolName = os
  .route({
    method: 'DELETE',
    path: '/dbaas-postgres/{service-name}/connection-pool/{connection-pool-name}',
    tags: ['dbaas'],
    summary: 'Delete a DBaaS PostgreSQL connection pool',
    successDescription: '200',
  })
  .input(
    type({ 'service-name': DbaasServiceNameSchema, 'connection-pool-name': DbaasPgPoolNameSchema }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDbaasPostgresServiceNameUserUsernamePasswordReveal = os
  .route({
    method: 'GET',
    path: '/dbaas-postgres/{service-name}/user/{username}/password/reveal',
    tags: ['dbaas'],
    summary: 'Reveal the secrets of a DBaaS Postgres user',
    successDescription: '200',
  })
  .input(type({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
  .output(DbaasUserPostgresSecretsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDbaasPostgresName = os
  .route({
    method: 'GET',
    path: '/dbaas-postgres/{name}',
    tags: ['dbaas'],
    summary: 'Get a DBaaS PostgreSQL service',
    description: 'Get a DBaaS PostgreSQL service',
    successDescription: '200',
  })
  .input(type({ name: DbaasServiceNameSchema }))
  .output(DbaasServicePgSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDbaasPostgresName = os
  .route({
    method: 'POST',
    path: '/dbaas-postgres/{name}',
    tags: ['dbaas'],
    summary: 'Create a DBaaS PostgreSQL service',
    successDescription: '200',
  })
  .input(
    type({
      name: DbaasServiceNameSchema,
      'pgbouncer-settings?': JsonSchemaPgbouncerSchema,
      'backup-schedule?': type({
        'backup-hour?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
            .narrow((data, ctx) => data <= 23n || ctx.mustBe('at most 23')),
        )
          .or('null')
          .describe(
            'The hour of day (in UTC) when backup for the service is started. New backup is only started if previous backup has already completed.',
          ),
        'backup-minute?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
            .narrow((data, ctx) => data <= 59n || ctx.mustBe('at most 59')),
        )
          .or('null')
          .describe(
            'The minute of an hour when backup for the service is started. New backup is only started if previous backup has already completed.',
          ),
      }),
      'variant?': EnumPgVariantSchema,
      'integrations?': type(
        type({
          type: type("'read_replica'").describe('Integration type'),
          'source-service?': DbaasServiceNameSchema.describe('A source service'),
          'dest-service?': DbaasServiceNameSchema.describe('A destination service'),
          'settings?': type({}).describe('Integration settings'),
        }),
      )
        .array()
        .describe('Service integrations to be enabled when creating the service.'),
      'timescaledb-settings?': JsonSchemaTimescaledbSchema,
      'ip-filter?': type('string[]').describe(
        "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
      ),
      'termination-protection?': type('boolean').describe(
        'Service is protected against termination and powering off',
      ),
      'pgaudit-settings?': JsonSchemaPgauditSchema,
      'fork-from-service?': DbaasServiceNameSchema,
      'synchronous-replication?': EnumPgSynchronousReplicationSchema,
      'recovery-backup-time?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('ISO time of a backup to recover from for services that support arbitrary times'),
      'pglookout-settings?': JsonSchemaPglookoutSchema,
      'maintenance?': type({
        dow: type(
          "'saturday' | 'tuesday' | 'never' | 'wednesday' | 'sunday' | 'friday' | 'monday' | 'thursday'",
        ).describe('Day of week for installing updates'),
        time: type('string')
          .narrow((data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'))
          .describe('Time for installing updates, UTC'),
      }).describe('Automatic maintenance settings'),
      'admin-username?': type('string')
        .and(/^[_A-Za-z0-9][-._A-Za-z0-9]{0,63}$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          'Custom username for admin user. This must be set only when a new service is being created.',
        ),
      'version?': DbaasPgTargetVersionsSchema,
      plan: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Subscription plan'),
      'work-mem?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 1024n || ctx.mustBe('at most 1024'))
        .describe(
          'Sets the maximum amount of memory to be used by a query operation (such as a sort or hash table) before writing to temporary disk files, in MB. Default is 1MB + 0.075% of total RAM (up to 32MB).',
        ),
      'shared-buffers-percentage?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 20n || ctx.mustBe('at least 20'))
        .narrow((data, ctx) => data <= 60n || ctx.mustBe('at most 60'))
        .describe(
          'Percentage of total RAM that the database server uses for shared memory buffers. Valid range is 20-60 (float), which corresponds to 20% - 60%. This setting adjusts the shared_buffers configuration value.',
        ),
      'pg-settings?': JsonSchemaPgSchema,
      'admin-password?': type('string')
        .and(/^[a-zA-Z0-9-_]+$/)
        .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          'Custom password for admin user. Defaults to random string. This must be set only when a new service is being created.',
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
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDbaasPostgresName = os
  .route({
    method: 'PUT',
    path: '/dbaas-postgres/{name}',
    tags: ['dbaas'],
    summary: 'Update a DBaaS PostgreSQL service',
    description: 'Update a DBaaS PostgreSQL service',
    successDescription: '200',
  })
  .input(
    type({
      name: DbaasServiceNameSchema,
      'pgbouncer-settings?': JsonSchemaPgbouncerSchema,
      'backup-schedule?': type({
        'backup-hour?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
            .narrow((data, ctx) => data <= 23n || ctx.mustBe('at most 23')),
        )
          .or('null')
          .describe(
            'The hour of day (in UTC) when backup for the service is started. New backup is only started if previous backup has already completed.',
          ),
        'backup-minute?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
            .narrow((data, ctx) => data <= 59n || ctx.mustBe('at most 59')),
        )
          .or('null')
          .describe(
            'The minute of an hour when backup for the service is started. New backup is only started if previous backup has already completed.',
          ),
      }),
      'variant?': EnumPgVariantSchema,
      'timescaledb-settings?': JsonSchemaTimescaledbSchema,
      'ip-filter?': type('string[]').describe(
        "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
      ),
      'termination-protection?': type('boolean').describe(
        'Service is protected against termination and powering off',
      ),
      'pgaudit-settings?': JsonSchemaPgauditSchema,
      'synchronous-replication?': EnumPgSynchronousReplicationSchema,
      'pglookout-settings?': JsonSchemaPglookoutSchema,
      'maintenance?': type({
        dow: type(
          "'saturday' | 'tuesday' | 'never' | 'wednesday' | 'sunday' | 'friday' | 'monday' | 'thursday'",
        ).describe('Day of week for installing updates'),
        time: type('string')
          .narrow((data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'))
          .describe('Time for installing updates, UTC'),
      }).describe('Automatic maintenance settings'),
      'version?': type('string').describe('Version'),
      'plan?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Subscription plan'),
      'work-mem?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 1024n || ctx.mustBe('at most 1024'))
        .describe(
          'Sets the maximum amount of memory to be used by a query operation (such as a sort or hash table) before writing to temporary disk files, in MB. Default is 1MB + 0.075% of total RAM (up to 32MB).',
        ),
      'shared-buffers-percentage?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 20n || ctx.mustBe('at least 20'))
        .narrow((data, ctx) => data <= 60n || ctx.mustBe('at most 60'))
        .describe(
          'Percentage of total RAM that the database server uses for shared memory buffers. Valid range is 20-60 (float), which corresponds to 20% - 60%. This setting adjusts the shared_buffers configuration value.',
        ),
      'pg-settings?': JsonSchemaPgSchema,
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

export const deleteDbaasPostgresName = os
  .route({
    method: 'DELETE',
    path: '/dbaas-postgres/{name}',
    tags: ['dbaas'],
    summary: 'Delete a Postgres service',
    successDescription: '200',
  })
  .input(type({ name: type('string') }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDbaasPostgresServiceNameUserUsernamePasswordReset = os
  .route({
    method: 'PUT',
    path: '/dbaas-postgres/{service-name}/user/{username}/password/reset',
    tags: ['dbaas'],
    summary: 'Reset the credentials of a DBaaS Postgres user',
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
