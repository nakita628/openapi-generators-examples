import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const dbaasPostgresRouter = t.router({
  postDbaasPostgresServiceUpgradeCheck: t.procedure
    .input(
      v.object({
        service: DbaasServiceNameSchema,
        'target-version': v.pipe(
          DbaasPgTargetVersionsSchema,
          v.description('Target version for upgrade'),
        ),
      }),
    )
    .output(DbaasTaskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDbaasPostgresServiceNameConnectionPool: t.procedure
    .input(
      v.object({
        'service-name': DbaasServiceNameSchema,
        name: v.pipe(DbaasPgPoolNameSchema, v.description('Connection pool name')),
        'database-name': v.pipe(DbaasDatabaseNameSchema, v.description('Service database name')),
        mode: v.optional(v.pipe(EnumPgPoolModeSchema, v.description('PGBouncer pool mode'))),
        size: v.optional(
          v.pipe(
            DbaasPgPoolSizeSchema,
            v.description("Size of PGBouncer's PostgreSQL side connection pool"),
          ),
        ),
        username: v.optional(v.pipe(DbaasPgPoolUsernameSchema, v.description('Pool username'))),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDbaasPostgresServiceNameDatabaseDatabaseName: t.procedure
    .input(
      v.object({
        'service-name': DbaasServiceNameSchema,
        'database-name': DbaasPgDatabaseNameSchema,
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDbaasPostgresNameMigrationStop: t.procedure
    .input(v.object({ name: DbaasServiceNameSchema }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDbaasPostgresServiceNameUser: t.procedure
    .input(
      v.object({
        'service-name': DbaasServiceNameSchema,
        username: v.pipe(DbaasUserUsernameSchema, v.description('Username')),
        'allow-replication': v.optional(v.boolean()),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDbaasPostgresServiceNameDatabase: t.procedure
    .input(
      v.object({
        'service-name': DbaasServiceNameSchema,
        'database-name': v.pipe(DbaasDatabaseNameSchema, v.description('Service database name')),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDbaasPostgresServiceNameUserUsername: t.procedure
    .input(v.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDbaasPostgresServiceNameUserUsernameAllowReplication: t.procedure
    .input(
      v.object({
        'service-name': DbaasServiceNameSchema,
        username: DbaasUserUsernameSchema,
        'allow-replication': v.optional(v.boolean()),
      }),
    )
    .output(DbaasPostgresUsersSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDbaasPostgresNameMaintenanceStart: t.procedure
    .input(v.object({ name: DbaasServiceNameSchema }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDbaasPostgresServiceNameConnectionPoolConnectionPoolName: t.procedure
    .input(
      v.object({
        'service-name': DbaasServiceNameSchema,
        'connection-pool-name': DbaasPgPoolNameSchema,
        'database-name': v.optional(
          v.pipe(DbaasDatabaseNameSchema, v.description('Service database name')),
        ),
        mode: v.optional(v.pipe(EnumPgPoolModeSchema, v.description('PGBouncer pool mode'))),
        size: v.optional(
          v.pipe(
            DbaasPgPoolSizeSchema,
            v.description("Size of PGBouncer's PostgreSQL side connection pool"),
          ),
        ),
        username: v.optional(v.pipe(DbaasPgPoolUsernameSchema, v.description('Pool username'))),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDbaasPostgresServiceNameConnectionPoolConnectionPoolName: t.procedure
    .input(
      v.object({
        'service-name': DbaasServiceNameSchema,
        'connection-pool-name': DbaasPgPoolNameSchema,
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDbaasPostgresServiceNameUserUsernamePasswordReveal: t.procedure
    .input(v.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
    .output(DbaasUserPostgresSecretsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDbaasPostgresName: t.procedure
    .input(v.object({ name: DbaasServiceNameSchema }))
    .output(DbaasServicePgSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDbaasPostgresName: t.procedure
    .input(
      v.object({
        name: DbaasServiceNameSchema,
        'pgbouncer-settings': v.optional(
          v.pipe(JsonSchemaPgbouncerSchema, v.description('PGBouncer connection pooling settings')),
        ),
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
        variant: v.optional(
          v.pipe(
            EnumPgVariantSchema,
            v.description(
              'Variant of the PostgreSQL service, may affect the features that are exposed by default',
            ),
          ),
        ),
        'timescaledb-settings': v.optional(
          v.pipe(
            JsonSchemaTimescaledbSchema,
            v.description('TimescaleDB extension configuration values'),
          ),
        ),
        'ip-filter': v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
            ),
          ),
        ),
        'termination-protection': v.optional(
          v.pipe(
            v.boolean(),
            v.description('Service is protected against termination and powering off'),
          ),
        ),
        'pgaudit-settings': v.optional(
          v.pipe(JsonSchemaPgauditSchema, v.description('PGAudit settings')),
        ),
        'synchronous-replication': v.optional(
          v.pipe(
            EnumPgSynchronousReplicationSchema,
            v.description(
              'Synchronous replication type. Note that the service plan also needs to support synchronous replication.',
            ),
          ),
        ),
        'pglookout-settings': v.optional(
          v.pipe(JsonSchemaPglookoutSchema, v.description('PGLookout settings')),
        ),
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
        'pg-settings': v.optional(
          v.pipe(JsonSchemaPgSchema, v.description('PostgreSQL-specific settings')),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDbaasPostgresName: t.procedure
    .input(
      v.object({
        name: DbaasServiceNameSchema,
        'pgbouncer-settings': v.optional(
          v.pipe(JsonSchemaPgbouncerSchema, v.description('PGBouncer connection pooling settings')),
        ),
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
        variant: v.optional(
          v.pipe(
            EnumPgVariantSchema,
            v.description(
              'Variant of the PostgreSQL service, may affect the features that are exposed by default',
            ),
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
        'timescaledb-settings': v.optional(
          v.pipe(
            JsonSchemaTimescaledbSchema,
            v.description('TimescaleDB extension configuration values'),
          ),
        ),
        'ip-filter': v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
            ),
          ),
        ),
        'termination-protection': v.optional(
          v.pipe(
            v.boolean(),
            v.description('Service is protected against termination and powering off'),
          ),
        ),
        'pgaudit-settings': v.optional(
          v.pipe(JsonSchemaPgauditSchema, v.description('PGAudit settings')),
        ),
        'fork-from-service': v.optional(
          v.pipe(DbaasServiceNameSchema, v.description('Service to fork from')),
        ),
        'synchronous-replication': v.optional(
          v.pipe(
            EnumPgSynchronousReplicationSchema,
            v.description(
              'Synchronous replication type. Note that the service plan also needs to support synchronous replication.',
            ),
          ),
        ),
        'recovery-backup-time': v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description(
              'ISO time of a backup to recover from for services that support arbitrary times',
            ),
          ),
        ),
        'pglookout-settings': v.optional(
          v.pipe(JsonSchemaPglookoutSchema, v.description('PGLookout settings')),
        ),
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
          v.pipe(DbaasPgTargetVersionsSchema, v.description('PostgreSQL major version')),
        ),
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
        'pg-settings': v.optional(
          v.pipe(JsonSchemaPgSchema, v.description('PostgreSQL-specific settings')),
        ),
        'admin-password': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[a-zA-Z0-9-_]+$/),
              v.minCodePoints(8),
              v.maxCodePoints(256),
            ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDbaasPostgresName: t.procedure
    .input(v.object({ name: v.string() }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDbaasPostgresServiceNameUserUsernamePasswordReset: t.procedure
    .input(
      v.object({
        'service-name': DbaasServiceNameSchema,
        username: DbaasUserUsernameSchema,
        password: v.optional(v.pipe(DbaasUserPasswordSchema, v.description('New password'))),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
