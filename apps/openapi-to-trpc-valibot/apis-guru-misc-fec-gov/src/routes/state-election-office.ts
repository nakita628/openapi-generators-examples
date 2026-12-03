import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const stateElectionOfficeRouter = t.router({
  getStateElectionOffice: t.procedure
    .input(
      v.object({
        sort_null_only: v.optional(v.boolean(), false),
        sort_nulls_last: v.optional(v.boolean(), false),
        per_page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          20,
        ),
        state: v.string(),
        sort_hide_null: v.optional(v.boolean(), false),
        sort: v.optional(v.string()),
        api_key: v.optional(v.string(), 'DEMO_KEY'),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
