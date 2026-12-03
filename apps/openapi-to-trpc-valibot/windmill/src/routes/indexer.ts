import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const indexerRouter = t.router({
  deleteIndexerDeleteIdxName: t.procedure
    .input(v.object({ idx_name: v.picklist(['JobIndex', 'ServiceLogIndex']) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexerStorage: t.procedure
    .output(
      v.partial(
        v.object({
          job_index: v.partial(
            v.object({
              disk_size_bytes: v.nullable(v.pipe(v.number(), v.integer())),
              s3_size_bytes: v.nullable(v.pipe(v.number(), v.integer())),
            }),
          ),
          service_log_index: v.partial(
            v.object({
              disk_size_bytes: v.nullable(v.pipe(v.number(), v.integer())),
              s3_size_bytes: v.nullable(v.pipe(v.number(), v.integer())),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexerStatus: t.procedure
    .output(
      v.partial(
        v.object({
          job_indexer: v.partial(
            v.object({
              is_alive: v.boolean(),
              state: v.picklist(['running', 'stale', 'never_started']),
              last_locked_at: v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              owner: v.nullable(v.string()),
              storage: v.partial(
                v.object({
                  disk_size_bytes: v.nullable(v.pipe(v.number(), v.integer())),
                  s3_size_bytes: v.nullable(v.pipe(v.number(), v.integer())),
                }),
              ),
            }),
          ),
          log_indexer: v.partial(
            v.object({
              is_alive: v.boolean(),
              state: v.picklist(['running', 'stale', 'never_started']),
              last_locked_at: v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              owner: v.nullable(v.string()),
              storage: v.partial(
                v.object({
                  disk_size_bytes: v.nullable(v.pipe(v.number(), v.integer())),
                  s3_size_bytes: v.nullable(v.pipe(v.number(), v.integer())),
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
