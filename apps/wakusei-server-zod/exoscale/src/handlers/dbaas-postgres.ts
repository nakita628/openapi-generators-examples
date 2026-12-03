import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({ service: DbaasServiceNameSchema, 'target-version': DbaasPgTargetVersionsSchema }),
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
    z.object({
      'service-name': DbaasServiceNameSchema,
      name: DbaasPgPoolNameSchema,
      'database-name': DbaasDatabaseNameSchema,
      mode: EnumPgPoolModeSchema.exactOptional(),
      size: DbaasPgPoolSizeSchema.exactOptional(),
      username: DbaasPgPoolUsernameSchema.exactOptional(),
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
    z.object({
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
  .input(z.object({ name: DbaasServiceNameSchema }))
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
    z.object({
      'service-name': DbaasServiceNameSchema,
      username: DbaasUserUsernameSchema,
      'allow-replication': z.boolean().exactOptional(),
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
    z.object({
      'service-name': DbaasServiceNameSchema,
      'database-name': DbaasDatabaseNameSchema,
      'lc-collate': z
        .string()
        .max(128)
        .meta({ description: 'Default string sort order (LC_COLLATE) for PostgreSQL database' })
        .exactOptional(),
      'lc-ctype': z
        .string()
        .max(128)
        .meta({
          description: 'Default character classification (LC_CTYPE) for PostgreSQL database',
        })
        .exactOptional(),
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
  .input(z.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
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
    z.object({
      'service-name': DbaasServiceNameSchema,
      username: DbaasUserUsernameSchema,
      'allow-replication': z.boolean().exactOptional(),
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
  .input(z.object({ name: DbaasServiceNameSchema }))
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
    z.object({
      'service-name': DbaasServiceNameSchema,
      'connection-pool-name': DbaasPgPoolNameSchema,
      'database-name': DbaasDatabaseNameSchema.exactOptional(),
      mode: EnumPgPoolModeSchema.exactOptional(),
      size: DbaasPgPoolSizeSchema.exactOptional(),
      username: DbaasPgPoolUsernameSchema.exactOptional(),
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
    z.object({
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
  .input(z.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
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
  .input(z.object({ name: DbaasServiceNameSchema }))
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
    z.object({
      name: DbaasServiceNameSchema,
      'pgbouncer-settings': JsonSchemaPgbouncerSchema.exactOptional(),
      'backup-schedule': z
        .object({
          'backup-hour': z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64().nonnegative().max(23n))
            .nullable()
            .meta({
              description:
                'The hour of day (in UTC) when backup for the service is started. New backup is only started if previous backup has already completed.',
            })
            .exactOptional(),
          'backup-minute': z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64().nonnegative().max(59n))
            .nullable()
            .meta({
              description:
                'The minute of an hour when backup for the service is started. New backup is only started if previous backup has already completed.',
            })
            .exactOptional(),
        })
        .exactOptional(),
      variant: EnumPgVariantSchema.exactOptional(),
      integrations: z
        .array(
          z.object({
            type: z.literal('read_replica').meta({ description: 'Integration type' }),
            'source-service': DbaasServiceNameSchema.meta({
              description: 'A source service',
            }).exactOptional(),
            'dest-service': DbaasServiceNameSchema.meta({
              description: 'A destination service',
            }).exactOptional(),
            settings: z.object({}).meta({ description: 'Integration settings' }).exactOptional(),
          }),
        )
        .meta({ description: 'Service integrations to be enabled when creating the service.' })
        .exactOptional(),
      'timescaledb-settings': JsonSchemaTimescaledbSchema.exactOptional(),
      'ip-filter': z
        .array(z.string())
        .meta({
          description: "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
        })
        .exactOptional(),
      'termination-protection': z
        .boolean()
        .meta({ description: 'Service is protected against termination and powering off' })
        .exactOptional(),
      'pgaudit-settings': JsonSchemaPgauditSchema.exactOptional(),
      'fork-from-service': DbaasServiceNameSchema.exactOptional(),
      'synchronous-replication': EnumPgSynchronousReplicationSchema.exactOptional(),
      'recovery-backup-time': z
        .string()
        .min(1)
        .meta({
          description:
            'ISO time of a backup to recover from for services that support arbitrary times',
        })
        .exactOptional(),
      'pglookout-settings': JsonSchemaPglookoutSchema.exactOptional(),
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
      'admin-username': z
        .string()
        .regex(/^[_A-Za-z0-9][-._A-Za-z0-9]{0,63}$/)
        .min(1)
        .max(64)
        .meta({
          description:
            'Custom username for admin user. This must be set only when a new service is being created.',
        })
        .exactOptional(),
      version: DbaasPgTargetVersionsSchema.exactOptional(),
      plan: z.string().min(1).max(128).meta({ description: 'Subscription plan' }),
      'work-mem': z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(1n).max(1024n))
        .meta({
          description:
            'Sets the maximum amount of memory to be used by a query operation (such as a sort or hash table) before writing to temporary disk files, in MB. Default is 1MB + 0.075% of total RAM (up to 32MB).',
        })
        .exactOptional(),
      'shared-buffers-percentage': z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(20n).max(60n))
        .meta({
          description:
            'Percentage of total RAM that the database server uses for shared memory buffers. Valid range is 20-60 (float), which corresponds to 20% - 60%. This setting adjusts the shared_buffers configuration value.',
        })
        .exactOptional(),
      'pg-settings': JsonSchemaPgSchema.exactOptional(),
      'admin-password': z
        .string()
        .regex(/^[a-zA-Z0-9-_]+$/)
        .min(8)
        .max(256)
        .meta({
          description:
            'Custom password for admin user. Defaults to random string. This must be set only when a new service is being created.',
        })
        .exactOptional(),
      migration: z
        .object({
          host: z
            .string()
            .min(1)
            .max(255)
            .meta({
              description: 'Hostname or IP address of the server where to migrate data from',
            }),
          port: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64().min(1n).max(65535n))
            .meta({ description: 'Port number of the server where to migrate data from' }),
          password: z
            .string()
            .min(1)
            .max(255)
            .meta({
              description: 'Password for authentication with the server where to migrate data from',
            })
            .exactOptional(),
          ssl: z
            .boolean()
            .meta({ description: 'The server where to migrate data from is secured with SSL' })
            .exactOptional(),
          username: z
            .string()
            .min(1)
            .max(255)
            .meta({
              description:
                'User name for authentication with the server where to migrate data from',
            })
            .exactOptional(),
          dbname: z
            .string()
            .min(1)
            .max(63)
            .meta({ description: 'Database name for bootstrapping the initial connection' })
            .exactOptional(),
          'ignore-dbs': z
            .string()
            .min(1)
            .max(2048)
            .meta({
              description:
                'Comma-separated list of databases, which should be ignored during migration (supported by MySQL only at the moment)',
            })
            .exactOptional(),
          method: EnumMigrationMethodSchema.meta({
            description: 'The migration method to be used',
          }).exactOptional(),
        })
        .meta({ description: 'Migrate data from existing server' })
        .exactOptional(),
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
    z.object({
      name: DbaasServiceNameSchema,
      'pgbouncer-settings': JsonSchemaPgbouncerSchema.exactOptional(),
      'backup-schedule': z
        .object({
          'backup-hour': z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64().nonnegative().max(23n))
            .nullable()
            .meta({
              description:
                'The hour of day (in UTC) when backup for the service is started. New backup is only started if previous backup has already completed.',
            })
            .exactOptional(),
          'backup-minute': z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64().nonnegative().max(59n))
            .nullable()
            .meta({
              description:
                'The minute of an hour when backup for the service is started. New backup is only started if previous backup has already completed.',
            })
            .exactOptional(),
        })
        .exactOptional(),
      variant: EnumPgVariantSchema.exactOptional(),
      'timescaledb-settings': JsonSchemaTimescaledbSchema.exactOptional(),
      'ip-filter': z
        .array(z.string())
        .meta({
          description: "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
        })
        .exactOptional(),
      'termination-protection': z
        .boolean()
        .meta({ description: 'Service is protected against termination and powering off' })
        .exactOptional(),
      'pgaudit-settings': JsonSchemaPgauditSchema.exactOptional(),
      'synchronous-replication': EnumPgSynchronousReplicationSchema.exactOptional(),
      'pglookout-settings': JsonSchemaPglookoutSchema.exactOptional(),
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
      version: z.string().meta({ description: 'Version' }).exactOptional(),
      plan: z.string().min(1).max(128).meta({ description: 'Subscription plan' }).exactOptional(),
      'work-mem': z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(1n).max(1024n))
        .meta({
          description:
            'Sets the maximum amount of memory to be used by a query operation (such as a sort or hash table) before writing to temporary disk files, in MB. Default is 1MB + 0.075% of total RAM (up to 32MB).',
        })
        .exactOptional(),
      'shared-buffers-percentage': z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(20n).max(60n))
        .meta({
          description:
            'Percentage of total RAM that the database server uses for shared memory buffers. Valid range is 20-60 (float), which corresponds to 20% - 60%. This setting adjusts the shared_buffers configuration value.',
        })
        .exactOptional(),
      'pg-settings': JsonSchemaPgSchema.exactOptional(),
      migration: z
        .object({
          host: z
            .string()
            .min(1)
            .max(255)
            .meta({
              description: 'Hostname or IP address of the server where to migrate data from',
            }),
          port: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64().min(1n).max(65535n))
            .meta({ description: 'Port number of the server where to migrate data from' }),
          password: z
            .string()
            .min(1)
            .max(255)
            .meta({
              description: 'Password for authentication with the server where to migrate data from',
            })
            .exactOptional(),
          ssl: z
            .boolean()
            .meta({ description: 'The server where to migrate data from is secured with SSL' })
            .exactOptional(),
          username: z
            .string()
            .min(1)
            .max(255)
            .meta({
              description:
                'User name for authentication with the server where to migrate data from',
            })
            .exactOptional(),
          dbname: z
            .string()
            .min(1)
            .max(63)
            .meta({ description: 'Database name for bootstrapping the initial connection' })
            .exactOptional(),
          'ignore-dbs': z
            .string()
            .min(1)
            .max(2048)
            .meta({
              description:
                'Comma-separated list of databases, which should be ignored during migration (supported by MySQL only at the moment)',
            })
            .exactOptional(),
          method: EnumMigrationMethodSchema.meta({
            description: 'The migration method to be used',
          }).exactOptional(),
        })
        .meta({ description: 'Migrate data from existing server' })
        .exactOptional(),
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
  .input(z.object({ name: z.string() }))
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
    z.object({
      'service-name': DbaasServiceNameSchema,
      username: DbaasUserUsernameSchema,
      password: DbaasUserPasswordSchema.exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
