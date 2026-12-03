import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const timestagsRouter = t.router({
  getTimestags: t.procedure
    .input(
      v.object({
        query: v.string(),
        filter: v.optional(v.picklist(['Des', 'Geo', 'Org', 'Per'])),
        max: v.optional(v.pipe(v.number(), v.integer()), 10),
      }),
    )
    .output(v.array(v.array(v.string())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
