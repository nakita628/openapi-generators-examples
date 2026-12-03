import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const filtersRouter = t.router({
  getFiltersCreate: t.procedure
    .input(
      v.partial(
        v.object({
          base: v.string(),
          exclude: v.string(),
          include: v.string(),
          unsafe: v.boolean(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFiltersFilters: t.procedure.input(v.object({ filters: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
