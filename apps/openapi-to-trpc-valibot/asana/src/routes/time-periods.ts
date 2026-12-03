import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { NextPageSchema, TimePeriodBaseSchema, TimePeriodCompactSchema } from '../components'

const t = initTRPC.create()

export const timePeriodsRouter = t.router({
  getTimePeriodsTimePeriodGid: t.procedure
    .input(
      v.object({
        time_period_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(
          v.array(
            v.picklist([
              'display_name',
              'end_on',
              'parent',
              'parent.display_name',
              'parent.end_on',
              'parent.period',
              'parent.start_on',
              'period',
              'start_on',
            ]),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: TimePeriodBaseSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTimePeriods: t.procedure
    .input(
      v.object({
        opt_pretty: v.optional(v.boolean()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        offset: v.optional(v.string()),
        start_on: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        end_on: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        workspace: v.string(),
        opt_fields: v.optional(
          v.array(
            v.picklist([
              'display_name',
              'end_on',
              'offset',
              'parent',
              'parent.display_name',
              'parent.end_on',
              'parent.period',
              'parent.start_on',
              'path',
              'period',
              'start_on',
              'uri',
            ]),
          ),
        ),
      }),
    )
    .output(
      v.partial(v.object({ data: v.array(TimePeriodCompactSchema), next_page: NextPageSchema })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
