import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const dbaasPostgresRouter = t.router({
  postDbaasPostgresServiceUpgradeCheck: t.procedure
    .input(
      z.object({
        service: DbaasServiceNameSchema,
        'target-version': DbaasPgTargetVersionsSchema.meta({
          description: 'Target version for upgrade',
        }),
      }),
    )
    .output(DbaasTaskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDbaasPostgresServiceNameConnectionPool: t.procedure
    .input(
      z.object({
        'service-name': DbaasServiceNameSchema,
        name: DbaasPgPoolNameSchema.meta({ description: 'Connection pool name' }),
        'database-name': DbaasDatabaseNameSchema.meta({ description: 'Service database name' }),
        mode: EnumPgPoolModeSchema.meta({ description: 'PGBouncer pool mode' }).exactOptional(),
        size: DbaasPgPoolSizeSchema.meta({
          description: "Size of PGBouncer's PostgreSQL side connection pool",
        }).exactOptional(),
        username: DbaasPgPoolUsernameSchema.meta({ description: 'Pool username' }).exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDbaasPostgresServiceNameDatabaseDatabaseName: t.procedure
    .input(
      z.object({
        'service-name': DbaasServiceNameSchema,
        'database-name': DbaasPgDatabaseNameSchema,
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDbaasPostgresNameMigrationStop: t.procedure
    .input(z.object({ name: DbaasServiceNameSchema }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDbaasPostgresServiceNameUser: t.procedure
    .input(
      z.object({
        'service-name': DbaasServiceNameSchema,
        username: DbaasUserUsernameSchema.meta({ description: 'Username' }),
        'allow-replication': z.boolean().exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDbaasPostgresServiceNameDatabase: t.procedure
    .input(
      z.object({
        'service-name': DbaasServiceNameSchema,
        'database-name': DbaasDatabaseNameSchema.meta({ description: 'Service database name' }),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDbaasPostgresServiceNameUserUsername: t.procedure
    .input(z.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDbaasPostgresServiceNameUserUsernameAllowReplication: t.procedure
    .input(
      z.object({
        'service-name': DbaasServiceNameSchema,
        username: DbaasUserUsernameSchema,
        'allow-replication': z.boolean().exactOptional(),
      }),
    )
    .output(DbaasPostgresUsersSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDbaasPostgresNameMaintenanceStart: t.procedure
    .input(z.object({ name: DbaasServiceNameSchema }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDbaasPostgresServiceNameConnectionPoolConnectionPoolName: t.procedure
    .input(
      z.object({
        'service-name': DbaasServiceNameSchema,
        'connection-pool-name': DbaasPgPoolNameSchema,
        'database-name': DbaasDatabaseNameSchema.meta({
          description: 'Service database name',
        }).exactOptional(),
        mode: EnumPgPoolModeSchema.meta({ description: 'PGBouncer pool mode' }).exactOptional(),
        size: DbaasPgPoolSizeSchema.meta({
          description: "Size of PGBouncer's PostgreSQL side connection pool",
        }).exactOptional(),
        username: DbaasPgPoolUsernameSchema.meta({ description: 'Pool username' }).exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDbaasPostgresServiceNameConnectionPoolConnectionPoolName: t.procedure
    .input(
      z.object({
        'service-name': DbaasServiceNameSchema,
        'connection-pool-name': DbaasPgPoolNameSchema,
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDbaasPostgresServiceNameUserUsernamePasswordReveal: t.procedure
    .input(z.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
    .output(DbaasUserPostgresSecretsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDbaasPostgresName: t.procedure
    .input(z.object({ name: DbaasServiceNameSchema }))
    .output(DbaasServicePgSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDbaasPostgresName: t.procedure
    .input(
      z.object({
        name: DbaasServiceNameSchema,
        'pgbouncer-settings': JsonSchemaPgbouncerSchema.meta({
          description: 'PGBouncer connection pooling settings',
        }).exactOptional(),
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
        variant: EnumPgVariantSchema.meta({
          description:
            'Variant of the PostgreSQL service, may affect the features that are exposed by default',
        }).exactOptional(),
        'timescaledb-settings': JsonSchemaTimescaledbSchema.meta({
          description: 'TimescaleDB extension configuration values',
        }).exactOptional(),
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
        'pgaudit-settings': JsonSchemaPgauditSchema.meta({
          description: 'PGAudit settings',
        }).exactOptional(),
        'synchronous-replication': EnumPgSynchronousReplicationSchema.meta({
          description:
            'Synchronous replication type. Note that the service plan also needs to support synchronous replication.',
        }).exactOptional(),
        'pglookout-settings': JsonSchemaPglookoutSchema.meta({
          description: 'PGLookout settings',
        }).exactOptional(),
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
        'pg-settings': JsonSchemaPgSchema.meta({
          description: 'PostgreSQL-specific settings',
        }).exactOptional(),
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
                description:
                  'Password for authentication with the server where to migrate data from',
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDbaasPostgresName: t.procedure
    .input(
      z.object({
        name: DbaasServiceNameSchema,
        'pgbouncer-settings': JsonSchemaPgbouncerSchema.meta({
          description: 'PGBouncer connection pooling settings',
        }).exactOptional(),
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
        variant: EnumPgVariantSchema.meta({
          description:
            'Variant of the PostgreSQL service, may affect the features that are exposed by default',
        }).exactOptional(),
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
        'timescaledb-settings': JsonSchemaTimescaledbSchema.meta({
          description: 'TimescaleDB extension configuration values',
        }).exactOptional(),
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
        'pgaudit-settings': JsonSchemaPgauditSchema.meta({
          description: 'PGAudit settings',
        }).exactOptional(),
        'fork-from-service': DbaasServiceNameSchema.meta({
          description: 'Service to fork from',
        }).exactOptional(),
        'synchronous-replication': EnumPgSynchronousReplicationSchema.meta({
          description:
            'Synchronous replication type. Note that the service plan also needs to support synchronous replication.',
        }).exactOptional(),
        'recovery-backup-time': z
          .string()
          .min(1)
          .meta({
            description:
              'ISO time of a backup to recover from for services that support arbitrary times',
          })
          .exactOptional(),
        'pglookout-settings': JsonSchemaPglookoutSchema.meta({
          description: 'PGLookout settings',
        }).exactOptional(),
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
        version: DbaasPgTargetVersionsSchema.meta({
          description: 'PostgreSQL major version',
        }).exactOptional(),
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
        'pg-settings': JsonSchemaPgSchema.meta({
          description: 'PostgreSQL-specific settings',
        }).exactOptional(),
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
                description:
                  'Password for authentication with the server where to migrate data from',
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDbaasPostgresName: t.procedure
    .input(z.object({ name: z.string() }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDbaasPostgresServiceNameUserUsernamePasswordReset: t.procedure
    .input(
      z.object({
        'service-name': DbaasServiceNameSchema,
        username: DbaasUserUsernameSchema,
        password: DbaasUserPasswordSchema.meta({ description: 'New password' }).exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
