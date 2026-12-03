import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(
    v.object({ service: DbaasServiceNameSchema, 'target-version': DbaasPgTargetVersionsSchema }),
  )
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
    v.object({
      'service-name': DbaasServiceNameSchema,
      name: DbaasPgPoolNameSchema,
      'database-name': DbaasDatabaseNameSchema,
      mode: v.optional(EnumPgPoolModeSchema),
      size: v.optional(DbaasPgPoolSizeSchema),
      username: v.optional(DbaasPgPoolUsernameSchema),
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
    v.object({
      'service-name': DbaasServiceNameSchema,
      'database-name': DbaasPgDatabaseNameSchema,
    }),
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
  .input(v.object({ name: DbaasServiceNameSchema }))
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
    v.object({
      'service-name': DbaasServiceNameSchema,
      username: DbaasUserUsernameSchema,
      'allow-replication': v.optional(v.boolean()),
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
    v.object({
      'service-name': DbaasServiceNameSchema,
      'database-name': DbaasDatabaseNameSchema,
      'lc-collate': v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(128)),
          v.description('Default string sort order (LC_COLLATE) for PostgreSQL database'),
        ),
      ),
      'lc-ctype': v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(128)),
          v.description('Default character classification (LC_CTYPE) for PostgreSQL database'),
        ),
      ),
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
  .input(v.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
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
    v.object({
      'service-name': DbaasServiceNameSchema,
      username: DbaasUserUsernameSchema,
      'allow-replication': v.optional(v.boolean()),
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
  .input(v.object({ name: DbaasServiceNameSchema }))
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
    v.object({
      'service-name': DbaasServiceNameSchema,
      'connection-pool-name': DbaasPgPoolNameSchema,
      'database-name': v.optional(DbaasDatabaseNameSchema),
      mode: v.optional(EnumPgPoolModeSchema),
      size: v.optional(DbaasPgPoolSizeSchema),
      username: v.optional(DbaasPgPoolUsernameSchema),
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
    v.object({
      'service-name': DbaasServiceNameSchema,
      'connection-pool-name': DbaasPgPoolNameSchema,
    }),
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
  .input(v.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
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
  .input(v.object({ name: DbaasServiceNameSchema }))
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
    v.object({
      name: DbaasServiceNameSchema,
      'pgbouncer-settings': v.optional(JsonSchemaPgbouncerSchema),
      'backup-schedule': v.optional(
        v.partial(
          v.object({
            'backup-hour': v.pipe(
              v.nullable(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                  v.minValue(0n),
                  v.maxValue(23n),
                ),
              ),
              v.description(
                'The hour of day (in UTC) when backup for the service is started. New backup is only started if previous backup has already completed.',
              ),
            ),
            'backup-minute': v.pipe(
              v.nullable(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                  v.minValue(0n),
                  v.maxValue(59n),
                ),
              ),
              v.description(
                'The minute of an hour when backup for the service is started. New backup is only started if previous backup has already completed.',
              ),
            ),
          }),
        ),
      ),
      variant: v.optional(EnumPgVariantSchema),
      integrations: v.optional(
        v.pipe(
          v.array(
            v.object({
              type: v.pipe(v.literal('read_replica'), v.description('Integration type')),
              'source-service': v.optional(
                v.pipe(DbaasServiceNameSchema, v.description('A source service')),
              ),
              'dest-service': v.optional(
                v.pipe(DbaasServiceNameSchema, v.description('A destination service')),
              ),
              settings: v.optional(v.pipe(v.object({}), v.description('Integration settings'))),
            }),
          ),
          v.description('Service integrations to be enabled when creating the service.'),
        ),
      ),
      'timescaledb-settings': v.optional(JsonSchemaTimescaledbSchema),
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
      'pgaudit-settings': v.optional(JsonSchemaPgauditSchema),
      'fork-from-service': v.optional(DbaasServiceNameSchema),
      'synchronous-replication': v.optional(EnumPgSynchronousReplicationSchema),
      'recovery-backup-time': v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'ISO time of a backup to recover from for services that support arbitrary times',
          ),
        ),
      ),
      'pglookout-settings': v.optional(JsonSchemaPglookoutSchema),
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
      'admin-username': v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[_A-Za-z0-9][-._A-Za-z0-9]{0,63}$/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description(
            'Custom username for admin user. This must be set only when a new service is being created.',
          ),
        ),
      ),
      version: v.optional(DbaasPgTargetVersionsSchema),
      plan: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        v.description('Subscription plan'),
      ),
      'work-mem': v.optional(
        v.pipe(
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
            v.maxValue(1024n),
          ),
          v.description(
            'Sets the maximum amount of memory to be used by a query operation (such as a sort or hash table) before writing to temporary disk files, in MB. Default is 1MB + 0.075% of total RAM (up to 32MB).',
          ),
        ),
      ),
      'shared-buffers-percentage': v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(20n),
            v.maxValue(60n),
          ),
          v.description(
            'Percentage of total RAM that the database server uses for shared memory buffers. Valid range is 20-60 (float), which corresponds to 20% - 60%. This setting adjusts the shared_buffers configuration value.',
          ),
        ),
      ),
      'pg-settings': v.optional(JsonSchemaPgSchema),
      'admin-password': v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-_]+$/), v.minCodePoints(8), v.maxCodePoints(256)),
          v.description(
            'Custom password for admin user. Defaults to random string. This must be set only when a new service is being created.',
          ),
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
    v.object({
      name: DbaasServiceNameSchema,
      'pgbouncer-settings': v.optional(JsonSchemaPgbouncerSchema),
      'backup-schedule': v.optional(
        v.partial(
          v.object({
            'backup-hour': v.pipe(
              v.nullable(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                  v.minValue(0n),
                  v.maxValue(23n),
                ),
              ),
              v.description(
                'The hour of day (in UTC) when backup for the service is started. New backup is only started if previous backup has already completed.',
              ),
            ),
            'backup-minute': v.pipe(
              v.nullable(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                  v.minValue(0n),
                  v.maxValue(59n),
                ),
              ),
              v.description(
                'The minute of an hour when backup for the service is started. New backup is only started if previous backup has already completed.',
              ),
            ),
          }),
        ),
      ),
      variant: v.optional(EnumPgVariantSchema),
      'timescaledb-settings': v.optional(JsonSchemaTimescaledbSchema),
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
      'pgaudit-settings': v.optional(JsonSchemaPgauditSchema),
      'synchronous-replication': v.optional(EnumPgSynchronousReplicationSchema),
      'pglookout-settings': v.optional(JsonSchemaPglookoutSchema),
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
      version: v.optional(v.pipe(v.string(), v.description('Version'))),
      plan: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description('Subscription plan'),
        ),
      ),
      'work-mem': v.optional(
        v.pipe(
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
            v.maxValue(1024n),
          ),
          v.description(
            'Sets the maximum amount of memory to be used by a query operation (such as a sort or hash table) before writing to temporary disk files, in MB. Default is 1MB + 0.075% of total RAM (up to 32MB).',
          ),
        ),
      ),
      'shared-buffers-percentage': v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(20n),
            v.maxValue(60n),
          ),
          v.description(
            'Percentage of total RAM that the database server uses for shared memory buffers. Valid range is 20-60 (float), which corresponds to 20% - 60%. This setting adjusts the shared_buffers configuration value.',
          ),
        ),
      ),
      'pg-settings': v.optional(JsonSchemaPgSchema),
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

export const deleteDbaasPostgresName = os
  .route({
    method: 'DELETE',
    path: '/dbaas-postgres/{name}',
    tags: ['dbaas'],
    summary: 'Delete a Postgres service',
    successDescription: '200',
  })
  .input(v.object({ name: v.string() }))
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
    v.object({
      'service-name': DbaasServiceNameSchema,
      username: DbaasUserUsernameSchema,
      password: v.optional(DbaasUserPasswordSchema),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
