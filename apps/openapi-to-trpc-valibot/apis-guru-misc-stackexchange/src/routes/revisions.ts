import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const revisionsRouter = t.router({
  getRevisionsIds: t.procedure
    .input(
      v.object({
        ids: v.string(),
        fromdate: v.optional(v.pipe(v.number(), v.integer())),
        todate: v.optional(v.pipe(v.number(), v.integer())),
        pagesize: v.optional(v.pipe(v.number(), v.integer())),
        page: v.optional(v.pipe(v.number(), v.integer())),
        filter: v.optional(v.string()),
        callback: v.optional(v.string()),
        site: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
