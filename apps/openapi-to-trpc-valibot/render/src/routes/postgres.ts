import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        name: v.optional(v.array(v.string())),
        region: v.optional(v.array(RegionSchema)),
        suspended: v.optional(v.array(v.picklist(['suspended', 'not_suspended']))),
        createdBefore: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdAfter: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedBefore: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAfter: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        ownerId: v.optional(v.array(v.string())),
        environmentId: v.optional(v.array(v.string())),
        includeReplicas: v.optional(v.boolean(), true),
        cursor: v.optional(v.string()),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 20),
          v.description('Defaults to 20'),
        ),
      }),
    )
    .output(v.array(PostgresWithCursorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPostgres: t.procedure
    .input(PostgresPOSTInputSchema)
    .output(PostgresDetailSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPostgresPostgresId: t.procedure
    .input(v.object({ postgresId: v.string() }))
    .output(PostgresDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePostgresPostgresId: t.procedure.input(v.object({ postgresId: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchPostgresPostgresId: t.procedure
    .input(
      v.object({
        postgresId: v.string(),
        name: v.optional(v.string()),
        plan: v.optional(v.unknown()),
        diskSizeGB: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The number of gigabytes of disk space to allocate for the database'),
          ),
        ),
        enableDiskAutoscaling: v.optional(v.boolean()),
        connectionPool: v.pipe(
          v.optional(v.string(), 'none'),
          v.description("What connection pool to use (if any) out of 'pgbouncer' and 'none'"),
        ),
        enableHighAvailability: v.optional(v.boolean()),
        datadogAPIKey: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The Datadog API key for the Datadog agent to monitor the database. Pass empty string to remove. Restarts Postgres on change.',
            ),
          ),
        ),
        datadogSite: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Datadog region to use for monitoring the new database. Defaults to 'US1'.",
            ),
            v.metadata({ examples: ['US1'] }),
          ),
        ),
        ipAllowList: v.optional(v.array(CidrBlockAndDescriptionSchema)),
        readReplicas: v.optional(ReadReplicasInputSchema),
      }),
    )
    .output(PostgresDetailSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPostgresPostgresIdConnectionInfo: t.procedure
    .input(v.object({ postgresId: v.string() }))
    .output(PostgresConnectionInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPostgresPostgresIdRecovery: t.procedure
    .input(v.object({ postgresId: v.string() }))
    .output(
      v.object({
        recoveryStatus: v.pipe(
          v.picklist(['AVAILABLE', 'BACKUP_NOT_READY', 'NOT_AVAILABLE']),
          v.description('Availability of point-in-time recovery.'),
        ),
        startsAt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPostgresPostgresIdRecovery: t.procedure
    .input(
      v.object({
        postgresId: v.string(),
        restoreName: v.optional(v.pipe(v.string(), v.description('Name of the new database.'))),
        restoreTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The point in time to restore the database to. See `/recovery-info` for restore availability',
            ),
          ),
        ),
        datadogApiKey: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Datadog API key to use for monitoring the new database. Defaults to the API key of the original database. Use an empty string to prevent copying of the API key to the new database.',
            ),
          ),
        ),
        datadogSite: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Datadog region code to use for monitoring the new database. Defaults to the region code of the original database. Use an empty string to prevent copying of the region code to the new database.',
            ),
          ),
        ),
        plan: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The plan to use for the new database. Defaults to the same plan as the original database. Cannot be a lower tier plan than the original database.',
            ),
          ),
        ),
        environmentId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The environment to create the new database in. Defaults to the environment of the original database.',
            ),
          ),
        ),
      }),
    )
    .output(PostgresDetailSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPostgresPostgresIdSuspend: t.procedure
    .input(v.object({ postgresId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPostgresPostgresIdResume: t.procedure
    .input(v.object({ postgresId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPostgresPostgresIdRestart: t.procedure
    .input(v.object({ postgresId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPostgresPostgresIdFailover: t.procedure
    .input(v.object({ postgresId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPostgresPostgresIdExport: t.procedure
    .input(v.object({ postgresId: v.string() }))
    .output(
      v.array(
        v.object({
          id: v.string(),
          createdAt: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          url: v.optional(v.pipe(v.string(), v.description('URL to download the Postgres export'))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPostgresPostgresIdExport: t.procedure
    .input(v.object({ postgresId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPostgresPostgresIdCredentials: t.procedure
    .input(v.object({ postgresId: v.string() }))
    .output(
      v.array(
        v.partial(
          v.object({
            username: v.string(),
            default: v.boolean(),
            createdAt: v.string(),
            openConnections: v.pipe(v.number(), v.integer()),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPostgresPostgresIdCredentials: t.procedure
    .input(
      v.object({
        postgresId: v.string(),
        username: v.pipe(v.string(), v.description('Name of the new user.')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePostgresPostgresIdCredentialsUsername: t.procedure
    .input(v.object({ postgresId: v.string(), username: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPostgresPostgresIdQueryProcesses: t.procedure
    .input(v.object({ postgresId: v.string() }))
    .output(
      v.object({
        processes: v.array(
          v.pipe(
            v.partial(
              v.object({
                pid: v.pipe(v.number(), v.integer()),
                databaseName: v.string(),
                username: v.string(),
                applicationName: v.string(),
                clientAddr: v.string(),
                backendStart: v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                queryStart: v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                state: v.string(),
                waitEvent: v.string(),
                waitEventType: v.string(),
                query: v.string(),
                duration: v.pipe(v.number(), v.description('Duration of the query, in seconds.')),
                isLeader: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether this process is running against the primary instance of a highly available database.',
                  ),
                ),
              }),
            ),
            v.description('A single live process from pg_stat_activity.'),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPostgresPostgresIdQueryTopQueries: t.procedure
    .input(v.object({ postgresId: v.string() }))
    .output(
      v.object({
        topQueries: v.array(
          v.pipe(
            v.partial(
              v.object({
                queryId: v.string(),
                query: v.string(),
                calls: v.pipe(v.number(), v.integer()),
                totalTimeMs: v.number(),
                minTimeMs: v.number(),
                maxTimeMs: v.number(),
                meanTimeMs: v.number(),
                stddevTimeMs: v.number(),
                rows: v.pipe(v.number(), v.integer()),
                sharedBlocksHit: v.pipe(v.number(), v.integer()),
                sharedBlocksRead: v.pipe(v.number(), v.integer()),
                sharedBlocksDirtied: v.pipe(v.number(), v.integer()),
                sharedBlocksWritten: v.pipe(v.number(), v.integer()),
                localBlocksHit: v.pipe(v.number(), v.integer()),
                localBlocksRead: v.pipe(v.number(), v.integer()),
                localBlocksDirtied: v.pipe(v.number(), v.integer()),
                localBlocksWritten: v.pipe(v.number(), v.integer()),
                tempBlocksRead: v.pipe(v.number(), v.integer()),
                tempBlocksWritten: v.pipe(v.number(), v.integer()),
              }),
            ),
            v.description('A single query from pg_stat_statements.'),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPostgresPostgresIdQuerySizes: t.procedure
    .input(v.object({ postgresId: v.string() }))
    .output(
      v.object({
        sizes: v.array(
          v.pipe(
            v.partial(
              v.object({
                Database: v.string(),
                Schema: v.string(),
                Table: v.string(),
                Index: v.string(),
                Bytes: v.pipe(v.number(), v.integer()),
              }),
            ),
            v.description('The size of an index, table, or database.'),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPostgresPostgresIdQueryTableScans: t.procedure
    .input(v.object({ postgresId: v.string() }))
    .output(
      v.object({
        tableScans: v.array(
          v.pipe(
            v.partial(
              v.object({
                Database: v.string(),
                Schema: v.string(),
                Table: v.string(),
                Scans: v.pipe(v.number(), v.integer()),
              }),
            ),
            v.description('The number of sequential scans performed against a table.'),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
