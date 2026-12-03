import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BetHistoryResponseSchema } from '../components'

const t = initTRPC.create()

export const historyRouter = t.router({
  getHistory: t.procedure
    .input(
      v.object({
        dateFrom: v.pipe(
          v.string(),
          v.regex(/^(\\d{4})-(\\d{2})-(\\d{2})T(\\d{2}):(\\d{2}):(\\d{2})$/),
        ),
        dateTo: v.pipe(
          v.string(),
          v.regex(/^(\\d{4})-(\\d{2})-(\\d{2})T(\\d{2}):(\\d{2}):(\\d{2})$/),
        ),
        fields: v.optional(v.array(v.string())),
        include: v.optional(v.array(v.string())),
        exclude: v.optional(v.array(v.string())),
        page: v.optional(v.number(), 1),
        pageSize: v.optional(v.number(), 100),
        sort: v.optional(v.string(), 'transDateTime,asc'),
        settled: v.optional(v.boolean()),
      }),
    )
    .output(BetHistoryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
