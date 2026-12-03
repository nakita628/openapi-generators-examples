import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const dbaasValkeyRouter = t.router({
  postDbaasValkeyNameMigrationStop: t.procedure
    .input(v.object({ name: DbaasServiceNameSchema }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDbaasValkeyServiceNameUserUsernamePasswordReset: t.procedure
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
  putDbaasValkeyServiceNameUserUsername: t.procedure
    .input(
      v.object({
        'service-name': DbaasServiceNameSchema,
        username: DbaasUserUsernameSchema,
        'access-control': v.optional(DbaasValkeyUserAccessControlSchema),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDbaasValkeyServiceNameUserUsername: t.procedure
    .input(v.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDbaasValkeyName: t.procedure
    .input(v.object({ name: DbaasServiceNameSchema }))
    .output(DbaasServiceValkeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDbaasValkeyName: t.procedure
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
            v.description(
              "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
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
        version: v.optional(
          v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Valkey major version')),
        ),
        'valkey-settings': v.optional(
          v.pipe(JsonSchemaValkeySchema, v.description('Valkey.conf settings')),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDbaasValkeyName: t.procedure
    .input(
      v.object({
        name: DbaasServiceNameSchema,
        'valkey-settings': v.optional(
          v.pipe(JsonSchemaValkeySchema, v.description('Valkey.conf settings')),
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
        'fork-from-service': v.optional(
          v.pipe(DbaasServiceNameSchema, v.description('Service to fork from')),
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
        version: v.optional(
          v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Valkey major version')),
        ),
        'recovery-backup-name': v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description(
              'Name of a backup to recover from for services that support backup names',
            ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDbaasValkeyName: t.procedure
    .input(v.object({ name: v.string() }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDbaasValkeyNameMaintenanceStart: t.procedure
    .input(v.object({ name: DbaasServiceNameSchema }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDbaasValkeyServiceNameUserUsernamePasswordReveal: t.procedure
    .input(v.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
    .output(DbaasUserValkeySecretsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDbaasValkeyServiceNameUser: t.procedure
    .input(v.object({ 'service-name': DbaasServiceNameSchema }))
    .output(DbaasValkeyUsersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDbaasValkeyServiceNameUser: t.procedure
    .input(
      v.object({
        'service-name': DbaasServiceNameSchema,
        username: v.pipe(DbaasUserUsernameSchema, v.description('Username')),
        'access-control': v.optional(DbaasValkeyUserAccessControlSchema),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
