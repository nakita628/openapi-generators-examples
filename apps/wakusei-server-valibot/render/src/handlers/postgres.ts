import { os } from '@orpc/server'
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
    v.object({
      name: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      region: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(RegionSchema),
        ),
      ),
      suspended: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['suspended', 'not_suspended'])),
        ),
      ),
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
      ownerId: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      environmentId: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      includeReplicas: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      cursor: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.description('Defaults to 20'),
          v.metadata({ default: 20 }),
        ),
      ),
    }),
  )
  .output(v.array(PostgresWithCursorSchema))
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
  .input(v.object({ postgresId: v.string() }))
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
  .input(v.object({ postgresId: v.string() }))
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
    v.object({
      postgresId: v.string(),
      name: v.optional(v.string()),
      plan: v.optional(PostgresPOSTInputPropertiesPlanSchema),
      diskSizeGB: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The number of gigabytes of disk space to allocate for the database'),
        ),
      ),
      enableDiskAutoscaling: v.optional(v.boolean()),
      connectionPool: v.optional(
        v.pipe(
          v.optional(v.string(), 'none'),
          v.description("What connection pool to use (if any) out of 'pgbouncer' and 'none'"),
        ),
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
  .input(v.object({ postgresId: v.string() }))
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
  .input(v.object({ postgresId: v.string() }))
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
  .input(v.object({ postgresId: v.string() }))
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
  .input(v.object({ postgresId: v.string() }))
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
  .input(v.object({ postgresId: v.string() }))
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
  .input(v.object({ postgresId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPostgresPostgresIdCredentials = os
  .route({
    method: 'GET',
    path: '/postgres/{postgresId}/credentials',
    tags: ['Postgres'],
    summary: 'List PostgreSQL Users',
    description: 'List PostgreSQL users for the Render Postgres instance with the provided ID.\n',
  })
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
    v.object({
      postgresId: v.string(),
      username: v.pipe(v.string(), v.description('Name of the new user.')),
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
  .input(v.object({ postgresId: v.string(), username: v.string() }))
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPostgresPostgresIdQuerySizes = os
  .route({
    method: 'GET',
    path: '/postgres/{postgresId}/query/sizes',
    tags: ['Postgres'],
    summary: 'List database, table, and index sizes',
    description: 'List the sizes of databases, tables, and indexes on a Postgres instance by ID.\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
