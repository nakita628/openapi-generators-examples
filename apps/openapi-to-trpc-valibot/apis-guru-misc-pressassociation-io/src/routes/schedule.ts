import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const scheduleRouter = t.router({
  getSchedule: t.procedure
    .input(
      v.object({
        channelId: v.string(),
        start: v.optional(v.pipe(v.string(), v.regex(/date-time/)), '2015-05-05T00:00:00'),
        end: v.optional(v.pipe(v.string(), v.regex(/date-time/)), '2015-05-06T00:00:00'),
        aliases: v.optional(v.boolean(), true),
      }),
    )
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
