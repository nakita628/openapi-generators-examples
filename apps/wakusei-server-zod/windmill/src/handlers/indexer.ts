import { os } from '@orpc/server'
import * as z from 'zod'

export const deleteIndexerDeleteIdxName = os
  .route({
    method: 'DELETE',
    path: '/indexer/delete/{idx_name}',
    tags: ['indexSearch'],
    summary: 'Clear an index and restart the indexer.',
    successDescription: 'idx to be deleted and indexer restarting',
  })
  .input(z.object({ idx_name: z.enum(['JobIndex', 'ServiceLogIndex']) }))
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
    z.object({
      job_index: z
        .object({
          disk_size_bytes: z.int().nullable().exactOptional(),
          s3_size_bytes: z.int().nullable().exactOptional(),
        })
        .exactOptional(),
      service_log_index: z
        .object({
          disk_size_bytes: z.int().nullable().exactOptional(),
          s3_size_bytes: z.int().nullable().exactOptional(),
        })
        .exactOptional(),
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
    z.object({
      job_indexer: z
        .object({
          is_alive: z.boolean().exactOptional(),
          state: z.enum(['running', 'stale', 'never_started']).exactOptional(),
          last_locked_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
          owner: z.string().nullable().exactOptional(),
          storage: z
            .object({
              disk_size_bytes: z.int().nullable().exactOptional(),
              s3_size_bytes: z.int().nullable().exactOptional(),
            })
            .exactOptional(),
        })
        .exactOptional(),
      log_indexer: z
        .object({
          is_alive: z.boolean().exactOptional(),
          state: z.enum(['running', 'stale', 'never_started']).exactOptional(),
          last_locked_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
          owner: z.string().nullable().exactOptional(),
          storage: z
            .object({
              disk_size_bytes: z.int().nullable().exactOptional(),
              s3_size_bytes: z.int().nullable().exactOptional(),
            })
            .exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
