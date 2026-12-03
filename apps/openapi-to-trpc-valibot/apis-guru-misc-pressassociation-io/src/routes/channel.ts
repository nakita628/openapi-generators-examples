import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const channelRouter = t.router({
  getChannel: t.procedure
    .input(
      v.object({
        platformId: v.optional(v.string(), 'd3b26caa-8c7d-5f97-9eff-40fcf1a6f8d3'),
        regionId: v.optional(v.string(), 'afa4f624-da9b-54ce-b514-570345dbbdce'),
        aliases: v.optional(v.boolean(), true),
        date: v.optional(v.pipe(v.string(), v.regex(/date/)), '2018-09-15'),
        scheduleStart: v.optional(v.pipe(v.string(), v.regex(/date-time/)), '2015-05-05T00:00:00'),
        scheduleEnd: v.optional(v.pipe(v.string(), v.regex(/date-time/)), '2015-05-06T00:00:00'),
        scheduleUpdatedSince: v.optional(
          v.pipe(v.string(), v.regex(/date-time/)),
          '2015-05-05T00:00:00',
        ),
      }),
    )
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelChannelId: t.procedure
    .input(v.object({ channelId: v.string(), aliases: v.optional(v.boolean(), true) }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
