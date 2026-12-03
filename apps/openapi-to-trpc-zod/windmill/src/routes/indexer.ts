import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const indexerRouter = t.router({
  deleteIndexerDeleteIdxName: t.procedure
    .input(z.object({ idx_name: z.enum(['JobIndex', 'ServiceLogIndex']) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexerStorage: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexerStatus: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
