import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const statsRouter = t.router({
  getStats: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'jsonp', 'msgpack', 'html'])),
        start: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer()), 100),
        end: v.optional(v.string(), 'now'),
        direction: v.optional(v.picklist(['forwards', 'backwards']), 'backwards'),
        unit: v.optional(v.picklist(['minute', 'hour', 'day', 'month']), 'minute'),
      }),
    )
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
