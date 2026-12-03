import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AutomationRunEntitySchema } from '../components'

const t = initTRPC.create()

export const automationRunsRouter = t.router({
  getAutomationRuns: t.procedure
    .input(
      v.object({
        user_id: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        cursor: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        sort_by: v.optional(v.object({})),
        filter: v.optional(v.object({})),
        filter_gt: v.optional(v.object({})),
        filter_gteq: v.optional(v.object({})),
        filter_like: v.optional(v.object({})),
        filter_lt: v.optional(v.object({})),
        filter_lteq: v.optional(v.object({})),
        automation_id: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(v.array(AutomationRunEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationRunsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(AutomationRunEntitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
