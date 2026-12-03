import { os } from '@orpc/server'
import * as z from 'zod'
import { JobSearchHitSchema, LogSearchHitSchema } from '../components'

export const getSrchWWorkspaceIndexSearchJob = os
  .route({
    method: 'GET',
    path: '/srch/w/{workspace}/index/search/job',
    tags: ['indexSearch'],
    summary: 'Search through jobs with a string query',
    successDescription: 'search results',
  })
  .input(
    z.object({
      workspace: z.string(),
      search_query: z.string(),
      pagination_offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
      hit_count: z.number().meta({ description: 'how many jobs matched in total' }).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSrchIndexSearchServiceLogs = os
  .route({
    method: 'GET',
    path: '/srch/index/search/service_logs',
    tags: ['indexSearch'],
    summary: 'Search through service logs with a string query',
    successDescription: 'search results',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSrchIndexSearchCountServiceLogs = os
  .route({
    method: 'GET',
    path: '/srch/index/search/count_service_logs',
    tags: ['indexSearch'],
    summary: 'Search and count the log line hits on every provided host',
    successDescription: 'search results',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSrchIndexStorageDisk = os
  .route({
    method: 'GET',
    path: '/srch/index/storage/disk',
    tags: ['indexSearch'],
    summary: 'Get index disk storage sizes from the indexer.',
    successDescription: 'disk storage sizes for each index',
  })
  .output(
    z.object({
      job_index_disk_size_bytes: z.int().nullable().exactOptional(),
      log_index_disk_size_bytes: z.int().nullable().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
