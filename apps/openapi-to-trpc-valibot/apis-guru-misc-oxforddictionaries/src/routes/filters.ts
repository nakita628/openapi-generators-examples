import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FiltersSchema } from '../components'

const t = initTRPC.create()

export const filtersRouter = t.router({
  getFilters: t.procedure.output(FiltersSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getFiltersEndpoint: t.procedure
    .input(v.object({ endpoint: v.picklist(['entries', 'inflections', 'translations']) }))
    .output(FiltersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
