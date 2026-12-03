import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FiltersSchema } from '../components'

const t = initTRPC.create()

export const filtersRouter = t.router({
  getFilters: t.procedure.output(FiltersSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getFiltersEndpoint: t.procedure
    .input(z.object({ endpoint: z.enum(['entries', 'inflections', 'translations']) }))
    .output(FiltersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
