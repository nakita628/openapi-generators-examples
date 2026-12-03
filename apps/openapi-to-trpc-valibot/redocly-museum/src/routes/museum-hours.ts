import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { MuseumHoursSchema } from '../components'

const t = initTRPC.create()

export const museumHoursRouter = t.router({
  getMuseumHours: t.procedure
    .input(
      v.object({
        startDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2023-02-23'] }),
          ),
        ),
        page: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 1), v.metadata({ examples: [2] })),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.maxValue(30)), 10),
          v.metadata({ examples: [15] }),
        ),
      }),
    )
    .output(MuseumHoursSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
