import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CleanTombstonesOutputBodySchema,
  DeleteSeriesOutputBodySchema,
  SnapshotOutputBodySchema,
} from '../components'

const t = initTRPC.create()

export const adminRouter = t.router({
  putAdminTsdbDeleteSeries: t.procedure
    .input(
      v.object({
        'match[]': v.array(v.string()),
        start: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('RFC3339 timestamp.'),
              ),
              v.pipe(v.number(), v.description('Unix timestamp in seconds.')),
            ]),
            v.description('Timestamp in RFC3339 format or Unix timestamp in seconds.'),
          ),
        ),
        end: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('RFC3339 timestamp.'),
              ),
              v.pipe(v.number(), v.description('Unix timestamp in seconds.')),
            ]),
            v.description('Timestamp in RFC3339 format or Unix timestamp in seconds.'),
          ),
        ),
      }),
    )
    .output(DeleteSeriesOutputBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminTsdbDeleteSeries: t.procedure
    .input(
      v.object({
        'match[]': v.array(v.string()),
        start: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('RFC3339 timestamp.'),
              ),
              v.pipe(v.number(), v.description('Unix timestamp in seconds.')),
            ]),
            v.description('Timestamp in RFC3339 format or Unix timestamp in seconds.'),
          ),
        ),
        end: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('RFC3339 timestamp.'),
              ),
              v.pipe(v.number(), v.description('Unix timestamp in seconds.')),
            ]),
            v.description('Timestamp in RFC3339 format or Unix timestamp in seconds.'),
          ),
        ),
      }),
    )
    .output(DeleteSeriesOutputBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminTsdbCleanTombstones: t.procedure.output(CleanTombstonesOutputBodySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAdminTsdbCleanTombstones: t.procedure.output(CleanTombstonesOutputBodySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putAdminTsdbSnapshot: t.procedure
    .input(v.partial(v.object({ skip_head: v.string() })))
    .output(SnapshotOutputBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminTsdbSnapshot: t.procedure
    .input(v.partial(v.object({ skip_head: v.string() })))
    .output(SnapshotOutputBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
