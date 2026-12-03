import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const logsRouter = t.router({
  getLogsService: t.procedure
    .input(
      v.object({
        service: v.picklist(['frigate', 'nginx', 'go2rtc']),
        download: v.optional(v.union([v.string(), v.null()])),
        stream: v.optional(v.union([v.boolean(), v.null()]), false),
        start: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()]), 0),
        end: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
      }),
    )
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
