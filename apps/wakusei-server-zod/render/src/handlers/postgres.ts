import { os } from '@orpc/server'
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

export const getPostgres = os
  .route({
    method: 'GET',
    path: '/postgres',
    tags: ['Postgres'],
    summary: 'List Postgres instances',
    description:
      'List Postgres instances matching the provided filters. If no filters are provided, all Postgres instances are returned.\n',
  })
  .input(
    z.object({
      name: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      region: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(RegionSchema),
          ),
        )
        .exactOptional(),
      suspended: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['suspended', 'not_suspended'])),
          ),
        )
        .exactOptional(),
      createdBefore: z.iso.datetime({ offset: true }).exactOptional(),
      createdAfter: z.iso.datetime({ offset: true }).exactOptional(),
      updatedBefore: z.iso.datetime({ offset: true }).exactOptional(),
      updatedAfter: z.iso.datetime({ offset: true }).exactOptional(),
      ownerId: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      environmentId: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      includeReplicas: z.stringbool().default(true).exactOptional(),
      cursor: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(20)
        .meta({ description: 'Defaults to 20' })
        .exactOptional(),
    }),
  )
  .output(z.array(PostgresWithCursorSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPostgres = os
  .route({
    method: 'POST',
    path: '/postgres',
    tags: ['Postgres'],
    summary: 'Create Postgres instance',
    description: 'Create a new Postgres instance.\n',
    successStatus: 201,
  })
  .input(PostgresPOSTInputSchema)
  .output(PostgresDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPostgresPostgresId = os
  .route({
    method: 'GET',
    path: '/postgres/{postgresId}',
    tags: ['Postgres'],
    summary: 'Retrieve Postgres instance',
    description: 'Retrieve a Postgres instance by ID.\n',
    successDescription: 'Successful response',
  })
  .input(z.object({ postgresId: z.string() }))
  .output(PostgresDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePostgresPostgresId = os
  .route({
    method: 'DELETE',
    path: '/postgres/{postgresId}',
    tags: ['Postgres'],
    summary: 'Delete Postgres instance',
    description:
      'Delete a Postgres instance by ID. This operation is irreversible, and\nall data will be lost.\n',
    successStatus: 204,
    successDescription: 'Postgres instance deleted',
  })
  .input(z.object({ postgresId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPostgresPostgresId = os
  .route({
    method: 'PATCH',
    path: '/postgres/{postgresId}',
    tags: ['Postgres'],
    summary: 'Update Postgres instance',
    description: 'Update a Postgres instance by ID.\n',
    successDescription: 'Updated',
  })
  .input(
    z.object({
      postgresId: z.string(),
      name: z.string().exactOptional(),
      plan: PostgresPOSTInputPropertiesPlanSchema.exactOptional(),
      diskSizeGB: z
        .int()
        .meta({ description: 'The number of gigabytes of disk space to allocate for the database' })
        .exactOptional(),
      enableDiskAutoscaling: z.boolean().exactOptional(),
      connectionPool: z
        .string()
        .default('none')
        .meta({ description: "What connection pool to use (if any) out of 'pgbouncer' and 'none'" })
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
          description: "Datadog region to use for monitoring the new database. Defaults to 'US1'.",
          examples: ['US1'],
        })
        .exactOptional(),
      ipAllowList: z.array(CidrBlockAndDescriptionSchema).exactOptional(),
      readReplicas: ReadReplicasInputSchema.exactOptional(),
    }),
  )
  .output(PostgresDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPostgresPostgresIdConnectionInfo = os
  .route({
    method: 'GET',
    path: '/postgres/{postgresId}/connection-info',
    tags: ['Postgres'],
    summary: 'Retrieve Postgres connection info',
    description:
      'Retrieve connection info for a Postgres instance by ID. Connection info includes sensitive information.\n',
    successDescription: 'Successful response',
  })
  .input(z.object({ postgresId: z.string() }))
  .output(PostgresConnectionInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPostgresPostgresIdRecovery = os
  .route({
    method: 'GET',
    path: '/postgres/{postgresId}/recovery',
    tags: ['Postgres'],
    summary: 'Retrieve point-in-time recovery status',
    description:
      'Retrieve information on the availability of Postgres point-in-time recovery for a Postgres instance by ID.\n',
    successDescription: 'Successful response',
  })
  .input(z.object({ postgresId: z.string() }))
  .output(
    z.object({
      recoveryStatus: z
        .enum(['AVAILABLE', 'BACKUP_NOT_READY', 'NOT_AVAILABLE'])
        .meta({ description: 'Availability of point-in-time recovery.' }),
      startsAt: z.iso.datetime({ offset: true }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPostgresPostgresIdRecovery = os
  .route({
    method: 'POST',
    path: '/postgres/{postgresId}/recovery',
    tags: ['Postgres'],
    summary: 'Trigger point-in-time recovery',
    description:
      'Trigger [point-in-time recovery](https://render.com/docs/postgresql-backups) on the Postgres instance with the provided ID.\n',
    successDescription: 'Recovery initiated',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPostgresPostgresIdSuspend = os
  .route({
    method: 'POST',
    path: '/postgres/{postgresId}/suspend',
    tags: ['Postgres'],
    summary: 'Suspend Postgres instance',
    description: 'Suspend a Postgres instance by ID.\n',
    successStatus: 202,
    successDescription: 'Service suspended successfully',
  })
  .input(z.object({ postgresId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPostgresPostgresIdResume = os
  .route({
    method: 'POST',
    path: '/postgres/{postgresId}/resume',
    tags: ['Postgres'],
    summary: 'Resume Postgres instance',
    description: 'Resume a Postgres instance by ID.\n',
    successStatus: 202,
    successDescription: 'Service resumed successfully',
  })
  .input(z.object({ postgresId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPostgresPostgresIdRestart = os
  .route({
    method: 'POST',
    path: '/postgres/{postgresId}/restart',
    tags: ['Postgres'],
    summary: 'Restart Postgres instance',
    description: 'Restart a Postgres instance by ID.\n',
    successStatus: 202,
    successDescription: 'Service restarted successfully',
  })
  .input(z.object({ postgresId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPostgresPostgresIdFailover = os
  .route({
    method: 'POST',
    path: '/postgres/{postgresId}/failover',
    tags: ['Postgres'],
    summary: 'Failover Postgres instance',
    description:
      'Failover a [highly available Postgres](https://render.com/docs/postgresql-high-availability) instance.\n',
    successStatus: 202,
    successDescription: 'Service failed over successfully',
  })
  .input(z.object({ postgresId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPostgresPostgresIdExport = os
  .route({
    method: 'GET',
    path: '/postgres/{postgresId}/export',
    tags: ['Postgres'],
    summary: 'List Postgres exports',
    description:
      'List [exports](https://render.com/docs/postgresql-backups#logical-backups) for a Postgres instance by ID. Returns a URL to download the export.\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPostgresPostgresIdExport = os
  .route({
    method: 'POST',
    path: '/postgres/{postgresId}/export',
    tags: ['Postgres'],
    summary: 'Create Postgres export',
    description:
      'Create an [export](https://render.com/docs/postgresql-backups#logical-backups) of a Postgres instance by ID.\n',
    successStatus: 202,
    successDescription: 'Export started successfully',
  })
  .input(z.object({ postgresId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPostgresPostgresIdCredentials = os
  .route({
    method: 'GET',
    path: '/postgres/{postgresId}/credentials',
    tags: ['Postgres'],
    summary: 'List PostgreSQL Users',
    description: 'List PostgreSQL users for the Render Postgres instance with the provided ID.\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPostgresPostgresIdCredentials = os
  .route({
    method: 'POST',
    path: '/postgres/{postgresId}/credentials',
    tags: ['Postgres'],
    summary: 'Create PostgreSQL User',
    description:
      'Create a new PostgreSQL user for the Render Postgres instance with the provided ID. This becomes the database\'s new "default" user.\n',
    successStatus: 202,
    successDescription: 'PostgreSQL user created successfully',
  })
  .input(
    z.object({
      postgresId: z.string(),
      username: z.string().meta({ description: 'Name of the new user.' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePostgresPostgresIdCredentialsUsername = os
  .route({
    method: 'DELETE',
    path: '/postgres/{postgresId}/credentials/{username}',
    tags: ['Postgres'],
    summary: 'Delete PostgreSQL User',
    description:
      'Delete a PostgreSQL user from the Render Postgres instance with the provided ID.\n',
    successDescription: 'PostgreSQL user deleted',
  })
  .input(z.object({ postgresId: z.string(), username: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPostgresPostgresIdQueryProcesses = os
  .route({
    method: 'GET',
    path: '/postgres/{postgresId}/query/processes',
    tags: ['Postgres'],
    summary: 'List live queries',
    description:
      'List currently running queries (from `pg_stat_activity`) on a Postgres instance by ID.\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPostgresPostgresIdQueryTopQueries = os
  .route({
    method: 'GET',
    path: '/postgres/{postgresId}/query/top-queries',
    tags: ['Postgres'],
    summary: 'List top queries',
    description:
      'List the top 50 queries by total execution time (from `pg_stat_statements`) on a Postgres instance by ID.\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPostgresPostgresIdQuerySizes = os
  .route({
    method: 'GET',
    path: '/postgres/{postgresId}/query/sizes',
    tags: ['Postgres'],
    summary: 'List database, table, and index sizes',
    description: 'List the sizes of databases, tables, and indexes on a Postgres instance by ID.\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPostgresPostgresIdQueryTableScans = os
  .route({
    method: 'GET',
    path: '/postgres/{postgresId}/query/table-scans',
    tags: ['Postgres'],
    summary: 'List table scans',
    description:
      'List the number of sequential scans performed against each table on a Postgres instance by ID.\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
