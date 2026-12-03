import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const filtersRouter = t.router({
  getFiltersCreate: t.procedure
    .input(
      z.object({
        base: z.string().exactOptional(),
        exclude: z.string().exactOptional(),
        include: z.string().exactOptional(),
        unsafe: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFiltersFilters: t.procedure.input(z.object({ filters: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
