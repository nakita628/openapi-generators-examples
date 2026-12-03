import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FluxSchema } from '../components'

const t = initTRPC.create()

export const trappedRouter = t.router({
  getTrappedFluxMean: t.procedure
    .input(
      v.object({
        model: v.pipe(
          v.picklist(['AE9', 'AP9', 'SPME', 'SPMH', 'SPMHE', 'SPMO']),
          v.metadata({ examples: ['AE9'] }),
        ),
        coord_sys: v.pipe(v.picklist(['GDZ', 'GEO', 'GEI']), v.metadata({ examples: ['GEI'] })),
        coord_units: v.pipe(v.picklist(['KM', 'RE']), v.metadata({ examples: ['KM'] })),
        coord1: v.pipe(v.number(), v.metadata({ examples: [3216.6] })),
        coord2: v.pipe(v.number(), v.metadata({ examples: [35426] })),
        coord3: v.pipe(v.number(), v.metadata({ examples: [603.4] })),
        year: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [2017] })),
        month: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
        day: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
        hour: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: ['0'] })),
        minute: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: ['0'] })),
        second: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: ['0'] })),
      }),
    )
    .output(FluxSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTrappedFluxPercentile: t.procedure
    .input(
      v.object({
        model: v.pipe(
          v.picklist(['AE9', 'AP9', 'SPME', 'SPMH', 'SPMHE', 'SPMO']),
          v.metadata({ examples: ['AE9'] }),
        ),
        coord_sys: v.pipe(v.picklist(['GDZ', 'GEO', 'GEI']), v.metadata({ examples: ['GEI'] })),
        coord_units: v.pipe(v.picklist(['KM', 'RE']), v.metadata({ examples: ['KM'] })),
        coord1: v.pipe(v.number(), v.metadata({ examples: [3216.6] })),
        coord2: v.pipe(v.number(), v.metadata({ examples: [35426] })),
        coord3: v.pipe(v.number(), v.metadata({ examples: [603.4] })),
        year: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [2017] })),
        month: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
        day: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
        hour: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: ['0'] })),
        minute: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: ['0'] })),
        second: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: ['0'] })),
        percentile: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [50] })),
      }),
    )
    .output(FluxSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
