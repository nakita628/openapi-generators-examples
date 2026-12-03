import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { FiltersSchema } from '../components'

const t = initTRPC.create()

export const filtersRouter = t.router({
  getFilters: t.procedure.output(Schema.toStandardSchemaV1(FiltersSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getFiltersEndpoint: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ endpoint: Schema.Literals(['entries', 'inflections', 'translations']) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FiltersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
