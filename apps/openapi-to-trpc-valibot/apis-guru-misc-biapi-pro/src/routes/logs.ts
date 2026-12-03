import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ConnectionLogSchema } from '../components'

const t = initTRPC.create()

export const logsRouter = t.router({
  getLogs: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          min_date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          max_date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          period: v.string(),
          id_user: v.pipe(v.number(), v.integer()),
          id_connection: v.pipe(v.number(), v.integer()),
          id_connector: v.pipe(v.number(), v.integer()),
          connector_uuid: v.string(),
          error: v.string(),
          id_source: v.pipe(v.number(), v.integer()),
          id_max: v.pipe(v.number(), v.integer()),
          expand: v.string(),
        }),
      ),
    )
    .output(
      v.object({
        connectionlogs: v.array(ConnectionLogSchema),
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
