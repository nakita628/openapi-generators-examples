import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DbaasDatabaseNameSchema,
  DbaasMysqlDatabaseNameSchema,
  DbaasMysqlUserPasswordSchema,
  DbaasServiceMysqlSchema,
  DbaasServiceNameSchema,
  DbaasUserMysqlSecretsSchema,
  DbaasUserUsernameSchema,
  EnumMigrationMethodSchema,
  EnumMysqlAuthenticationPluginSchema,
  JsonSchemaMysqlSchema,
  OperationSchema,
} from '../components'

export const putDbaasMysqlServiceNameUserUsernamePasswordReset = os
  .route({
    method: 'PUT',
    path: '/dbaas-mysql/{service-name}/user/{username}/password/reset',
    tags: ['dbaas'],
    summary: 'Reset the credentials of a DBaaS mysql user',
    description: 'If no password is provided one will be generated automatically.',
    successDescription: '200',
  })
  .input(
    z.object({
      'service-name': DbaasServiceNameSchema,
      username: DbaasUserUsernameSchema,
      password: DbaasMysqlUserPasswordSchema.exactOptional(),
      authentication: EnumMysqlAuthenticationPluginSchema.exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDbaasMysqlName = os
  .route({
    method: 'GET',
    path: '/dbaas-mysql/{name}',
    tags: ['dbaas'],
    summary: 'Get a DBaaS MySQL service',
    description: 'Get a DBaaS MySQL service',
    successDescription: '200',
  })
  .input(z.object({ name: DbaasServiceNameSchema }))
  .output(DbaasServiceMysqlSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDbaasMysqlName = os
  .route({
    method: 'POST',
    path: '/dbaas-mysql/{name}',
    tags: ['dbaas'],
    summary: 'Create a DBaaS MySQL service',
    description: 'Create a DBaaS MySQL service',
    successDescription: '200',
  })
  .input(
    z.object({
      name: DbaasServiceNameSchema,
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
      'fork-from-service': DbaasServiceNameSchema.exactOptional(),
      'recovery-backup-time': z
        .string()
        .min(1)
        .meta({
          description:
            'ISO time of a backup to recover from for services that support arbitrary times',
        })
        .exactOptional(),
      'mysql-settings': JsonSchemaMysqlSchema.exactOptional(),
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
      version: z.string().min(1).meta({ description: 'MySQL major version' }).exactOptional(),
      plan: z.string().min(1).max(128).meta({ description: 'Subscription plan' }),
      'admin-password': DbaasMysqlUserPasswordSchema.exactOptional(),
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
      'binlog-retention-period': z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(600n).max(86400n))
        .meta({
          description:
            'The minimum amount of time in seconds to keep binlog entries before deletion. This may be extended for services that require binlog entries for longer than the default for example if using the MySQL Debezium Kafka connector.',
        })
        .exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDbaasMysqlName = os
  .route({
    method: 'PUT',
    path: '/dbaas-mysql/{name}',
    tags: ['dbaas'],
    summary: 'Update a DBaaS MySQL service',
    description: 'Update a DBaaS MySQL service',
    successDescription: '200',
  })
  .input(
    z.object({
      name: DbaasServiceNameSchema,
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
      'mysql-settings': JsonSchemaMysqlSchema.exactOptional(),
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
      version: z.string().meta({ description: 'MySQL version' }).exactOptional(),
      plan: z.string().min(1).max(128).meta({ description: 'Subscription plan' }).exactOptional(),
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
      'binlog-retention-period': z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(600n).max(86400n))
        .meta({
          description:
            'The minimum amount of time in seconds to keep binlog entries before deletion. This may be extended for services that require binlog entries for longer than the default for example if using the MySQL Debezium Kafka connector.',
        })
        .exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDbaasMysqlName = os
  .route({
    method: 'DELETE',
    path: '/dbaas-mysql/{name}',
    tags: ['dbaas'],
    summary: 'Delete a MySQL service',
    successDescription: '200',
  })
  .input(z.object({ name: z.string() }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDbaasMysqlServiceNameUser = os
  .route({
    method: 'POST',
    path: '/dbaas-mysql/{service-name}/user',
    tags: ['dbaas'],
    summary: 'Create a DBaaS MySQL user',
    successDescription: '200',
  })
  .input(
    z.object({
      'service-name': DbaasServiceNameSchema,
      username: DbaasUserUsernameSchema,
      authentication: EnumMysqlAuthenticationPluginSchema.exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDbaasMysqlServiceNameDatabaseDatabaseName = os
  .route({
    method: 'DELETE',
    path: '/dbaas-mysql/{service-name}/database/{database-name}',
    tags: ['dbaas'],
    summary: 'Delete a DBaaS MySQL database',
    successDescription: '200',
  })
  .input(
    z.object({
      'service-name': DbaasServiceNameSchema,
      'database-name': DbaasMysqlDatabaseNameSchema,
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDbaasMysqlNameMaintenanceStart = os
  .route({
    method: 'PUT',
    path: '/dbaas-mysql/{name}/maintenance/start',
    tags: ['dbaas'],
    summary: 'Initiate MySQL maintenance update',
    successDescription: '200',
  })
  .input(z.object({ name: DbaasServiceNameSchema }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDbaasMysqlServiceNameUserUsernamePasswordReveal = os
  .route({
    method: 'GET',
    path: '/dbaas-mysql/{service-name}/user/{username}/password/reveal',
    tags: ['dbaas'],
    summary: 'Reveal the secrets of a DBaaS MySQL user',
    successDescription: '200',
  })
  .input(z.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
  .output(DbaasUserMysqlSecretsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDbaasMysqlNameEnableWrites = os
  .route({
    method: 'PUT',
    path: '/dbaas-mysql/{name}/enable/writes',
    tags: ['dbaas'],
    summary:
      'Temporarily enable writes for MySQL services in read-only mode due to filled up storage',
    successDescription: '200',
  })
  .input(z.object({ name: DbaasServiceNameSchema }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDbaasMysqlNameMigrationStop = os
  .route({
    method: 'POST',
    path: '/dbaas-mysql/{name}/migration/stop',
    tags: ['dbaas'],
    summary: 'Stop a DBaaS MySQL migration',
    successDescription: '200',
  })
  .input(z.object({ name: DbaasServiceNameSchema }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDbaasMysqlServiceNameUserUsername = os
  .route({
    method: 'DELETE',
    path: '/dbaas-mysql/{service-name}/user/{username}',
    tags: ['dbaas'],
    summary: 'Delete a DBaaS MySQL user',
    successDescription: '200',
  })
  .input(z.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDbaasMysqlServiceNameDatabase = os
  .route({
    method: 'POST',
    path: '/dbaas-mysql/{service-name}/database',
    tags: ['dbaas'],
    summary: 'Create a DBaaS MySQL database',
    successDescription: '200',
  })
  .input(
    z.object({ 'service-name': DbaasServiceNameSchema, 'database-name': DbaasDatabaseNameSchema }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
