import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        name: z.array(z.string()).exactOptional(),
        region: z.array(RegionSchema).exactOptional(),
        suspended: z.array(z.enum(['suspended', 'not_suspended'])).exactOptional(),
        createdBefore: z.iso.datetime({ offset: true }).exactOptional(),
        createdAfter: z.iso.datetime({ offset: true }).exactOptional(),
        updatedBefore: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAfter: z.iso.datetime({ offset: true }).exactOptional(),
        ownerId: z.array(z.string()).exactOptional(),
        environmentId: z.array(z.string()).exactOptional(),
        includeReplicas: z.boolean().default(true).exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(100)
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
      }),
    )
    .output(z.array(PostgresWithCursorSchema))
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
    .input(z.object({ postgresId: z.string() }))
    .output(PostgresDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePostgresPostgresId: t.procedure.input(z.object({ postgresId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchPostgresPostgresId: t.procedure
    .input(
      z.object({
        postgresId: z.string(),
        name: z.string().exactOptional(),
        plan: z.unknown().exactOptional(),
        diskSizeGB: z
          .int()
          .meta({
            description: 'The number of gigabytes of disk space to allocate for the database',
          })
          .exactOptional(),
        enableDiskAutoscaling: z.boolean().exactOptional(),
        connectionPool: z
          .string()
          .default('none')
          .meta({
            description: "What connection pool to use (if any) out of 'pgbouncer' and 'none'",
          })
          .exactOptional(),
        enableHighAvailability: z.boolean().exactOptional(),
        datadogAPIKey: z
          .string()
          .meta({
            description:
              'The Datadog API key for the Datadog agent to monitor the database. Pass empty string to remove. Restarts Postgres on change.',
          })
          .exactOptional(),
        datadogSite: z
          .string()
          .meta({
            description:
              "Datadog region to use for monitoring the new database. Defaults to 'US1'.",
            examples: ['US1'],
          })
          .exactOptional(),
        ipAllowList: z.array(CidrBlockAndDescriptionSchema).exactOptional(),
        readReplicas: ReadReplicasInputSchema.exactOptional(),
      }),
    )
    .output(PostgresDetailSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPostgresPostgresIdConnectionInfo: t.procedure
    .input(z.object({ postgresId: z.string() }))
    .output(PostgresConnectionInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPostgresPostgresIdRecovery: t.procedure
    .input(z.object({ postgresId: z.string() }))
    .output(
      z.object({
        recoveryStatus: z
          .enum(['AVAILABLE', 'BACKUP_NOT_READY', 'NOT_AVAILABLE'])
          .meta({ description: 'Availability of point-in-time recovery.' }),
        startsAt: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPostgresPostgresIdRecovery: t.procedure
    .input(
      z.object({
        postgresId: z.string(),
        restoreName: z.string().meta({ description: 'Name of the new database.' }).exactOptional(),
        restoreTime: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The point in time to restore the database to. See `/recovery-info` for restore availability',
          })
          .exactOptional(),
        datadogApiKey: z
          .string()
          .meta({
            description:
              'Datadog API key to use for monitoring the new database. Defaults to the API key of the original database. Use an empty string to prevent copying of the API key to the new database.',
          })
          .exactOptional(),
        datadogSite: z
          .string()
          .meta({
            description:
              'Datadog region code to use for monitoring the new database. Defaults to the region code of the original database. Use an empty string to prevent copying of the region code to the new database.',
          })
          .exactOptional(),
        plan: z
          .string()
          .meta({
            description:
              'The plan to use for the new database. Defaults to the same plan as the original database. Cannot be a lower tier plan than the original database.',
          })
          .exactOptional(),
        environmentId: z
          .string()
          .meta({
            description:
              'The environment to create the new database in. Defaults to the environment of the original database.',
          })
          .exactOptional(),
      }),
    )
    .output(PostgresDetailSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPostgresPostgresIdSuspend: t.procedure
    .input(z.object({ postgresId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPostgresPostgresIdResume: t.procedure
    .input(z.object({ postgresId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPostgresPostgresIdRestart: t.procedure
    .input(z.object({ postgresId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPostgresPostgresIdFailover: t.procedure
    .input(z.object({ postgresId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPostgresPostgresIdExport: t.procedure
    .input(z.object({ postgresId: z.string() }))
    .output(
      z.array(
        z.object({
          id: z.string(),
          createdAt: z.iso.datetime({ offset: true }),
          url: z
            .string()
            .meta({ description: 'URL to download the Postgres export' })
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPostgresPostgresIdExport: t.procedure
    .input(z.object({ postgresId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPostgresPostgresIdCredentials: t.procedure
    .input(z.object({ postgresId: z.string() }))
    .output(
      z.array(
        z.object({
          username: z.string().exactOptional(),
          default: z.boolean().exactOptional(),
          createdAt: z.string().exactOptional(),
          openConnections: z.int().exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPostgresPostgresIdCredentials: t.procedure
    .input(
      z.object({
        postgresId: z.string(),
        username: z.string().meta({ description: 'Name of the new user.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePostgresPostgresIdCredentialsUsername: t.procedure
    .input(z.object({ postgresId: z.string(), username: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPostgresPostgresIdQueryProcesses: t.procedure
    .input(z.object({ postgresId: z.string() }))
    .output(
      z.object({
        processes: z.array(
          z
            .object({
              pid: z.int().exactOptional(),
              databaseName: z.string().exactOptional(),
              username: z.string().exactOptional(),
              applicationName: z.string().exactOptional(),
              clientAddr: z.string().exactOptional(),
              backendStart: z.iso.datetime({ offset: true }).exactOptional(),
              queryStart: z.iso.datetime({ offset: true }).exactOptional(),
              state: z.string().exactOptional(),
              waitEvent: z.string().exactOptional(),
              waitEventType: z.string().exactOptional(),
              query: z.string().exactOptional(),
              duration: z
                .number()
                .meta({ description: 'Duration of the query, in seconds.' })
                .exactOptional(),
              isLeader: z
                .boolean()
                .meta({
                  description:
                    'Whether this process is running against the primary instance of a highly available database.',
                })
                .exactOptional(),
            })
            .meta({ description: 'A single live process from pg_stat_activity.' }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPostgresPostgresIdQueryTopQueries: t.procedure
    .input(z.object({ postgresId: z.string() }))
    .output(
      z.object({
        topQueries: z.array(
          z
            .object({
              queryId: z.string().exactOptional(),
              query: z.string().exactOptional(),
              calls: z.int().exactOptional(),
              totalTimeMs: z.number().exactOptional(),
              minTimeMs: z.number().exactOptional(),
              maxTimeMs: z.number().exactOptional(),
              meanTimeMs: z.number().exactOptional(),
              stddevTimeMs: z.number().exactOptional(),
              rows: z.int().exactOptional(),
              sharedBlocksHit: z.int().exactOptional(),
              sharedBlocksRead: z.int().exactOptional(),
              sharedBlocksDirtied: z.int().exactOptional(),
              sharedBlocksWritten: z.int().exactOptional(),
              localBlocksHit: z.int().exactOptional(),
              localBlocksRead: z.int().exactOptional(),
              localBlocksDirtied: z.int().exactOptional(),
              localBlocksWritten: z.int().exactOptional(),
              tempBlocksRead: z.int().exactOptional(),
              tempBlocksWritten: z.int().exactOptional(),
            })
            .meta({ description: 'A single query from pg_stat_statements.' }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPostgresPostgresIdQuerySizes: t.procedure
    .input(z.object({ postgresId: z.string() }))
    .output(
      z.object({
        sizes: z.array(
          z
            .object({
              Database: z.string().exactOptional(),
              Schema: z.string().exactOptional(),
              Table: z.string().exactOptional(),
              Index: z.string().exactOptional(),
              Bytes: z.int().exactOptional(),
            })
            .meta({ description: 'The size of an index, table, or database.' }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPostgresPostgresIdQueryTableScans: t.procedure
    .input(z.object({ postgresId: z.string() }))
    .output(
      z.object({
        tableScans: z.array(
          z
            .object({
              Database: z.string().exactOptional(),
              Schema: z.string().exactOptional(),
              Table: z.string().exactOptional(),
              Scans: z.int().exactOptional(),
            })
            .meta({ description: 'The number of sequential scans performed against a table.' }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
