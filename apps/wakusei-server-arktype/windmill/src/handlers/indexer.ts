import { os } from '@orpc/server'
import { type } from 'arktype'

export const deleteIndexerDeleteIdxName = os
  .route({
    method: 'DELETE',
    path: '/indexer/delete/{idx_name}',
    tags: ['indexSearch'],
    summary: 'Clear an index and restart the indexer.',
    successDescription: 'idx to be deleted and indexer restarting',
  })
  .input(type({ idx_name: type("'JobIndex' | 'ServiceLogIndex'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexerStorage = os
  .route({
    method: 'GET',
    path: '/indexer/storage',
    tags: ['indexSearch'],
    summary: 'Get index storage sizes (disk and S3).',
    successDescription: 'storage sizes for each index',
  })
  .output(
    type({
      'job_index?': type({
        'disk_size_bytes?': 'number.integer | null',
        's3_size_bytes?': 'number.integer | null',
      }),
      'service_log_index?': type({
        'disk_size_bytes?': 'number.integer | null',
        's3_size_bytes?': 'number.integer | null',
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexerStatus = os
  .route({
    method: 'GET',
    path: '/indexer/status',
    tags: ['indexSearch'],
    summary: 'Get indexer status including liveness and storage sizes.',
    successDescription: 'indexer status for each index',
  })
  .output(
    type({
      'job_indexer?': type({
        'is_alive?': 'boolean',
        'state?': "'running' | 'stale' | 'never_started'",
        'last_locked_at?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'owner?': 'string | null',
        'storage?': type({
          'disk_size_bytes?': 'number.integer | null',
          's3_size_bytes?': 'number.integer | null',
        }),
      }),
      'log_indexer?': type({
        'is_alive?': 'boolean',
        'state?': "'running' | 'stale' | 'never_started'",
        'last_locked_at?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'owner?': 'string | null',
        'storage?': type({
          'disk_size_bytes?': 'number.integer | null',
          's3_size_bytes?': 'number.integer | null',
        }),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
