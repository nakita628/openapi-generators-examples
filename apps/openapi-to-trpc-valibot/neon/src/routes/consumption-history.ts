import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ConsumptionHistoryGranularitySchema,
  ConsumptionHistoryPerAccountResponseSchema,
  ConsumptionHistoryPerProjectResponseSchema,
  PaginationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const consumptionHistoryRouter = t.router({
  getConsumptionHistoryAccount: t.procedure
    .input(
      v.object({
        from: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        to: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        granularity: ConsumptionHistoryGranularitySchema,
        org_id: v.optional(v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/))),
        include_v1_metrics: v.optional(v.boolean()),
      }),
    )
    .output(ConsumptionHistoryPerAccountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumptionHistoryProjects: t.procedure
    .input(
      v.object({
        cursor: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 10),
        project_ids: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.regex(/^([a-z0-9-]{1,60}(,[a-z0-9-]{1,60}){0,99})?$/))),
            v.minLength(0),
            v.maxLength(100),
          ),
        ),
        from: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        to: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        granularity: ConsumptionHistoryGranularitySchema,
        org_id: v.optional(v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/))),
        include_v1_metrics: v.optional(v.boolean()),
      }),
    )
    .output(v.intersect([ConsumptionHistoryPerProjectResponseSchema, PaginationResponseSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
