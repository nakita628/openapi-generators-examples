import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  CidrBlockAndDescriptionSchema,
  PostgresConnectionInfoSchema,
  PostgresDetailSchema,
  PostgresPOSTInputSchema,
  PostgresWithCursorSchema,
  ReadReplicasInputSchema,
  RegionSchema,
} from '../components'

const t = initTRPC.create()

export const postgresRouter = t.router({
  getPostgres: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.Array(Schema.String)),
          region: Schema.optionalKey(Schema.Array(RegionSchema)),
          suspended: Schema.optionalKey(
            Schema.Array(Schema.Literals(['suspended', 'not_suspended'])),
          ),
          createdBefore: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          createdAfter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          updatedBefore: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          updatedAfter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          ownerId: Schema.optionalKey(Schema.Array(Schema.String)),
          environmentId: Schema.optionalKey(Schema.Array(Schema.String)),
          includeReplicas: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(20)))
            .annotate({ description: 'Defaults to 20' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PostgresWithCursorSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPostgres: t.procedure
    .input(Schema.toStandardSchemaV1(PostgresPOSTInputSchema))
    .output(Schema.toStandardSchemaV1(PostgresDetailSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPostgresPostgresId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ postgresId: Schema.String })))
    .output(Schema.toStandardSchemaV1(PostgresDetailSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePostgresPostgresId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ postgresId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPostgresPostgresId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          postgresId: Schema.String,
          name: Schema.optionalKey(Schema.String),
          plan: Schema.optionalKey(Schema.Unknown),
          diskSizeGB: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of gigabytes of disk space to allocate for the database',
            }),
          ),
          enableDiskAutoscaling: Schema.optionalKey(Schema.Boolean),
          connectionPool: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('none')),
          ).annotate({
            description: "What connection pool to use (if any) out of 'pgbouncer' and 'none'",
          }),
          enableHighAvailability: Schema.optionalKey(Schema.Boolean),
          datadogAPIKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The Datadog API key for the Datadog agent to monitor the database. Pass empty string to remove. Restarts Postgres on change.',
            }),
          ),
          datadogSite: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Datadog region to use for monitoring the new database. Defaults to 'US1'.",
              jsonSchemaExamples: ['US1'],
            }),
          ),
          ipAllowList: Schema.optionalKey(Schema.Array(CidrBlockAndDescriptionSchema)),
          readReplicas: Schema.optionalKey(ReadReplicasInputSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PostgresDetailSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPostgresPostgresIdConnectionInfo: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ postgresId: Schema.String })))
    .output(Schema.toStandardSchemaV1(PostgresConnectionInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPostgresPostgresIdRecovery: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ postgresId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          recoveryStatus: Schema.Literals([
            'AVAILABLE',
            'BACKUP_NOT_READY',
            'NOT_AVAILABLE',
          ]).annotate({ description: 'Availability of point-in-time recovery.' }),
          startsAt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPostgresPostgresIdRecovery: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          postgresId: Schema.String,
          restoreName: Schema.optionalKey(
            Schema.String.annotate({ description: 'Name of the new database.' }),
          ),
          restoreTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The point in time to restore the database to. See `/recovery-info` for restore availability',
            }),
          ),
          datadogApiKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Datadog API key to use for monitoring the new database. Defaults to the API key of the original database. Use an empty string to prevent copying of the API key to the new database.',
            }),
          ),
          datadogSite: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Datadog region code to use for monitoring the new database. Defaults to the region code of the original database. Use an empty string to prevent copying of the region code to the new database.',
            }),
          ),
          plan: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The plan to use for the new database. Defaults to the same plan as the original database. Cannot be a lower tier plan than the original database.',
            }),
          ),
          environmentId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The environment to create the new database in. Defaults to the environment of the original database.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PostgresDetailSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPostgresPostgresIdSuspend: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ postgresId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPostgresPostgresIdResume: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ postgresId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPostgresPostgresIdRestart: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ postgresId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPostgresPostgresIdFailover: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ postgresId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPostgresPostgresIdExport: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ postgresId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            id: Schema.String,
            createdAt: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            url: Schema.optionalKey(
              Schema.String.annotate({ description: 'URL to download the Postgres export' }),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPostgresPostgresIdExport: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ postgresId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPostgresPostgresIdCredentials: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ postgresId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            username: Schema.optionalKey(Schema.String),
            default: Schema.optionalKey(Schema.Boolean),
            createdAt: Schema.optionalKey(Schema.String),
            openConnections: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPostgresPostgresIdCredentials: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          postgresId: Schema.String,
          username: Schema.String.annotate({ description: 'Name of the new user.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePostgresPostgresIdCredentialsUsername: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ postgresId: Schema.String, username: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPostgresPostgresIdQueryProcesses: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ postgresId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          processes: Schema.Array(
            Schema.Struct({
              pid: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              databaseName: Schema.optionalKey(Schema.String),
              username: Schema.optionalKey(Schema.String),
              applicationName: Schema.optionalKey(Schema.String),
              clientAddr: Schema.optionalKey(Schema.String),
              backendStart: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              queryStart: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              state: Schema.optionalKey(Schema.String),
              waitEvent: Schema.optionalKey(Schema.String),
              waitEventType: Schema.optionalKey(Schema.String),
              query: Schema.optionalKey(Schema.String),
              duration: Schema.optionalKey(
                Schema.Number.annotate({ description: 'Duration of the query, in seconds.' }),
              ),
              isLeader: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether this process is running against the primary instance of a highly available database.',
                }),
              ),
            }).annotate({ description: 'A single live process from pg_stat_activity.' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPostgresPostgresIdQueryTopQueries: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ postgresId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          topQueries: Schema.Array(
            Schema.Struct({
              queryId: Schema.optionalKey(Schema.String),
              query: Schema.optionalKey(Schema.String),
              calls: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              totalTimeMs: Schema.optionalKey(Schema.Number),
              minTimeMs: Schema.optionalKey(Schema.Number),
              maxTimeMs: Schema.optionalKey(Schema.Number),
              meanTimeMs: Schema.optionalKey(Schema.Number),
              stddevTimeMs: Schema.optionalKey(Schema.Number),
              rows: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              sharedBlocksHit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              sharedBlocksRead: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              sharedBlocksDirtied: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              sharedBlocksWritten: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              localBlocksHit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              localBlocksRead: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              localBlocksDirtied: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              localBlocksWritten: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              tempBlocksRead: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              tempBlocksWritten: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            }).annotate({ description: 'A single query from pg_stat_statements.' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPostgresPostgresIdQuerySizes: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ postgresId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sizes: Schema.Array(
            Schema.Struct({
              Database: Schema.optionalKey(Schema.String),
              Schema: Schema.optionalKey(Schema.String),
              Table: Schema.optionalKey(Schema.String),
              Index: Schema.optionalKey(Schema.String),
              Bytes: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            }).annotate({ description: 'The size of an index, table, or database.' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPostgresPostgresIdQueryTableScans: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ postgresId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tableScans: Schema.Array(
            Schema.Struct({
              Database: Schema.optionalKey(Schema.String),
              Schema: Schema.optionalKey(Schema.String),
              Table: Schema.optionalKey(Schema.String),
              Scans: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            }).annotate({
              description: 'The number of sequential scans performed against a table.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
