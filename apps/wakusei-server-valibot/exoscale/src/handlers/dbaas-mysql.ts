import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      'service-name': DbaasServiceNameSchema,
      username: DbaasUserUsernameSchema,
      password: v.optional(DbaasMysqlUserPasswordSchema),
      authentication: v.optional(EnumMysqlAuthenticationPluginSchema),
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
  .input(v.object({ name: DbaasServiceNameSchema }))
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
    v.object({
      name: DbaasServiceNameSchema,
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
      'recovery-backup-time': v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'ISO time of a backup to recover from for services that support arbitrary times',
          ),
        ),
      ),
      'mysql-settings': v.optional(JsonSchemaMysqlSchema),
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
      version: v.optional(
        v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('MySQL major version')),
      ),
      plan: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        v.description('Subscription plan'),
      ),
      'admin-password': v.optional(DbaasMysqlUserPasswordSchema),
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
      'binlog-retention-period': v.optional(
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
            v.minValue(600n),
            v.maxValue(86400n),
          ),
          v.description(
            'The minimum amount of time in seconds to keep binlog entries before deletion. This may be extended for services that require binlog entries for longer than the default for example if using the MySQL Debezium Kafka connector.',
          ),
        ),
      ),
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
    v.object({
      name: DbaasServiceNameSchema,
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
      'mysql-settings': v.optional(JsonSchemaMysqlSchema),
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
      version: v.optional(v.pipe(v.string(), v.description('MySQL version'))),
      plan: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description('Subscription plan'),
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
      'binlog-retention-period': v.optional(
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
            v.minValue(600n),
            v.maxValue(86400n),
          ),
          v.description(
            'The minimum amount of time in seconds to keep binlog entries before deletion. This may be extended for services that require binlog entries for longer than the default for example if using the MySQL Debezium Kafka connector.',
          ),
        ),
      ),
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
  .input(v.object({ name: v.string() }))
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
    v.object({
      'service-name': DbaasServiceNameSchema,
      username: DbaasUserUsernameSchema,
      authentication: v.optional(EnumMysqlAuthenticationPluginSchema),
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
    v.object({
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
  .input(v.object({ name: DbaasServiceNameSchema }))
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
  .input(v.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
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
  .input(v.object({ name: DbaasServiceNameSchema }))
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
  .input(v.object({ name: DbaasServiceNameSchema }))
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
  .input(v.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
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
    v.object({ 'service-name': DbaasServiceNameSchema, 'database-name': DbaasDatabaseNameSchema }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
