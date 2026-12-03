import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const phenotypeRouter = t.router({
  getPhenotypePhenominerChartSpeciesTypeKeyRefRgdIdTermString: t.procedure
    .input(
      v.object({
        speciesTypeKey: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        refRgdId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        termString: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhenotypePhenominerChartSpeciesTypeKeyTermString: t.procedure
    .input(
      v.object({
        speciesTypeKey: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        termString: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
