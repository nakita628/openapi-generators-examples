import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { JobSearchHitSchema, LogSearchHitSchema } from '../components'

const t = initTRPC.create()

export const srchRouter = t.router({
  getSrchWWorkspaceIndexSearchJob: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        search_query: z.string(),
        pagination_offset: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        query_parse_errors: z
          .array(z.string())
          .meta({ description: "a list of the terms that couldn't be parsed (and thus ignored)" })
          .exactOptional(),
        hits: z
          .array(JobSearchHitSchema)
          .meta({ description: 'the jobs that matched the query' })
          .exactOptional(),
        hit_count: z
          .number()
          .meta({ description: 'how many jobs matched in total' })
          .exactOptional(),
        index_metadata: z
          .object({
            indexed_until: z.iso
              .datetime({ offset: true })
              .meta({ description: 'Datetime of the most recently indexed job' })
              .exactOptional(),
            lost_lock_ownership: z
              .boolean()
              .meta({ description: 'Is the current indexer service being replaced' })
              .exactOptional(),
            max_index_time_window_secs: z
              .number()
              .meta({ description: 'Maximum time window in seconds for indexing' })
              .exactOptional(),
          })
          .meta({ description: 'Metadata about the index current state' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSrchIndexSearchServiceLogs: t.procedure
    .input(
      z.object({
        search_query: z.string(),
        mode: z.string(),
        worker_group: z.string().exactOptional(),
        hostname: z.string(),
        min_ts: z.iso.datetime({ offset: true }).exactOptional(),
        max_ts: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(
      z.object({
        query_parse_errors: z
          .array(z.string())
          .meta({ description: "a list of the terms that couldn't be parsed (and thus ignored)" })
          .exactOptional(),
        hits: z
          .array(LogSearchHitSchema)
          .meta({ description: 'the log lines that matched the query, newest first' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSrchIndexSearchCountServiceLogs: t.procedure
    .input(
      z.object({
        search_query: z.string(),
        min_ts: z.iso.datetime({ offset: true }).exactOptional(),
        max_ts: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(
      z.object({
        query_parse_errors: z
          .array(z.string())
          .meta({ description: "a list of the terms that couldn't be parsed (and thus ignored)" })
          .exactOptional(),
        count_per_host: z
          .object({})
          .meta({ description: 'count of log lines that matched the query per hostname' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSrchIndexStorageDisk: t.procedure
    .output(
      z.object({
        job_index_disk_size_bytes: z.int().nullable().exactOptional(),
        log_index_disk_size_bytes: z.int().nullable().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
