import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'name?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'region?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(RegionSchema).array(),
        ),
      ),
      'suspended?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'suspended' | 'not_suspended'").array(),
        ),
      ),
      'createdBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'createdAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'ownerId?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'environmentId?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'includeReplicas?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'cursor?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe('Defaults to 20'),
    }),
  )
  .output(type(PostgresWithCursorSchema).array())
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
  .input(type({ postgresId: type('string') }))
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
  .input(type({ postgresId: type('string') }))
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
    type({
      postgresId: type('string'),
      'name?': type('string'),
      'plan?': PostgresPOSTInputPropertiesPlanSchema,
      'diskSizeGB?': type('number.integer').describe(
        'The number of gigabytes of disk space to allocate for the database',
      ),
      'enableDiskAutoscaling?': type('boolean'),
      'connectionPool?': type('string').describe(
        "What connection pool to use (if any) out of 'pgbouncer' and 'none'",
      ),
      'enableHighAvailability?': type('boolean'),
      'datadogAPIKey?': type('string').describe(
        'The Datadog API key for the Datadog agent to monitor the database. Pass empty string to remove. Restarts Postgres on change.',
      ),
      'datadogSite?': type('string').describe(
        "Datadog region to use for monitoring the new database. Defaults to 'US1'.",
      ),
      'ipAllowList?': type(CidrBlockAndDescriptionSchema).array(),
      'readReplicas?': ReadReplicasInputSchema,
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
  .input(type({ postgresId: type('string') }))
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
  .input(type({ postgresId: type('string') }))
  .output(
    type({
      recoveryStatus: type("'AVAILABLE' | 'BACKUP_NOT_READY' | 'NOT_AVAILABLE'").describe(
        'Availability of point-in-time recovery.',
      ),
      'startsAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
    type({
      postgresId: type('string'),
      'restoreName?': type('string').describe('Name of the new database.'),
      'restoreTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The point in time to restore the database to. See `/recovery-info` for restore availability',
      ),
      'datadogApiKey?': type('string').describe(
        'Datadog API key to use for monitoring the new database. Defaults to the API key of the original database. Use an empty string to prevent copying of the API key to the new database.',
      ),
      'datadogSite?': type('string').describe(
        'Datadog region code to use for monitoring the new database. Defaults to the region code of the original database. Use an empty string to prevent copying of the region code to the new database.',
      ),
      'plan?': type('string').describe(
        'The plan to use for the new database. Defaults to the same plan as the original database. Cannot be a lower tier plan than the original database.',
      ),
      'environmentId?': type('string').describe(
        'The environment to create the new database in. Defaults to the environment of the original database.',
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
  .input(type({ postgresId: type('string') }))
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
  .input(type({ postgresId: type('string') }))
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
  .input(type({ postgresId: type('string') }))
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
  .input(type({ postgresId: type('string') }))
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
  .input(type({ postgresId: type('string') }))
  .output(
    type(
      type({
        id: 'string',
        createdAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'url?': type('string').describe('URL to download the Postgres export'),
      }),
    ).array(),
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
  .input(type({ postgresId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPostgresPostgresIdCredentials = os
  .route({
    method: 'GET',
    path: '/postgres/{postgresId}/credentials',
    tags: ['Postgres'],
    summary: 'List PostgreSQL Users',
    description: 'List PostgreSQL users for the Render Postgres instance with the provided ID.\n',
  })
  .input(type({ postgresId: type('string') }))
  .output(
    type(
      type({
        'username?': 'string',
        'default?': 'boolean',
        'createdAt?': 'string',
        'openConnections?': 'number.integer',
      }),
    ).array(),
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
    type({
      postgresId: type('string'),
      username: type('string').describe('Name of the new user.'),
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
  .input(type({ postgresId: type('string'), username: type('string') }))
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
  .input(type({ postgresId: type('string') }))
  .output(
    type({
      processes: type(
        type({
          'pid?': 'number.integer',
          'databaseName?': 'string',
          'username?': 'string',
          'applicationName?': 'string',
          'clientAddr?': 'string',
          'backendStart?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'queryStart?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'state?': 'string',
          'waitEvent?': 'string',
          'waitEventType?': 'string',
          'query?': 'string',
          'duration?': type('number').describe('Duration of the query, in seconds.'),
          'isLeader?': type('boolean').describe(
            'Whether this process is running against the primary instance of a highly available database.',
          ),
        }).describe('A single live process from pg_stat_activity.'),
      ).array(),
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
  .input(type({ postgresId: type('string') }))
  .output(
    type({
      topQueries: type(
        type({
          'queryId?': 'string',
          'query?': 'string',
          'calls?': 'number.integer',
          'totalTimeMs?': 'number',
          'minTimeMs?': 'number',
          'maxTimeMs?': 'number',
          'meanTimeMs?': 'number',
          'stddevTimeMs?': 'number',
          'rows?': 'number.integer',
          'sharedBlocksHit?': 'number.integer',
          'sharedBlocksRead?': 'number.integer',
          'sharedBlocksDirtied?': 'number.integer',
          'sharedBlocksWritten?': 'number.integer',
          'localBlocksHit?': 'number.integer',
          'localBlocksRead?': 'number.integer',
          'localBlocksDirtied?': 'number.integer',
          'localBlocksWritten?': 'number.integer',
          'tempBlocksRead?': 'number.integer',
          'tempBlocksWritten?': 'number.integer',
        }).describe('A single query from pg_stat_statements.'),
      ).array(),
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
  .input(type({ postgresId: type('string') }))
  .output(
    type({
      sizes: type(
        type({
          'Database?': 'string',
          'Schema?': 'string',
          'Table?': 'string',
          'Index?': 'string',
          'Bytes?': 'number.integer',
        }).describe('The size of an index, table, or database.'),
      ).array(),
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
  .input(type({ postgresId: type('string') }))
  .output(
    type({
      tableScans: type(
        type({
          'Database?': 'string',
          'Schema?': 'string',
          'Table?': 'string',
          'Scans?': 'number.integer',
        }).describe('The number of sequential scans performed against a table.'),
      ).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
