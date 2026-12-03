import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { JobSearchHitSchema, LogSearchHitSchema } from '../components'

const t = initTRPC.create()

export const srchRouter = t.router({
  getSrchWWorkspaceIndexSearchJob: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          search_query: Schema.String,
          pagination_offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query_parse_errors: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: "a list of the terms that couldn't be parsed (and thus ignored)",
            }),
          ),
          hits: Schema.optionalKey(
            Schema.Array(JobSearchHitSchema).annotate({
              description: 'the jobs that matched the query',
            }),
          ),
          hit_count: Schema.optionalKey(
            Schema.Number.annotate({ description: 'how many jobs matched in total' }),
          ),
          index_metadata: Schema.optionalKey(
            Schema.Struct({
              indexed_until: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({ description: 'Datetime of the most recently indexed job' }),
              ),
              lost_lock_ownership: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Is the current indexer service being replaced',
                }),
              ),
              max_index_time_window_secs: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'Maximum time window in seconds for indexing',
                }),
              ),
            }).annotate({ description: 'Metadata about the index current state' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSrchIndexSearchServiceLogs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search_query: Schema.String,
          mode: Schema.String,
          worker_group: Schema.optionalKey(Schema.String),
          hostname: Schema.String,
          min_ts: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          max_ts: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query_parse_errors: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: "a list of the terms that couldn't be parsed (and thus ignored)",
            }),
          ),
          hits: Schema.optionalKey(
            Schema.Array(LogSearchHitSchema).annotate({
              description: 'the log lines that matched the query, newest first',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSrchIndexSearchCountServiceLogs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search_query: Schema.String,
          min_ts: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          max_ts: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query_parse_errors: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: "a list of the terms that couldn't be parsed (and thus ignored)",
            }),
          ),
          count_per_host: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description: 'count of log lines that matched the query per hostname',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSrchIndexStorageDisk: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          job_index_disk_size_bytes: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())),
          ),
          log_index_disk_size_bytes: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
