import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FluxSchema } from '../components'

const t = initTRPC.create()

export const trappedRouter = t.router({
  getTrappedFluxMean: t.procedure
    .input(
      z.object({
        model: z.enum(['AE9', 'AP9', 'SPME', 'SPMH', 'SPMHE', 'SPMO']).meta({ examples: ['AE9'] }),
        coord_sys: z.enum(['GDZ', 'GEO', 'GEI']).meta({ examples: ['GEI'] }),
        coord_units: z.enum(['KM', 'RE']).meta({ examples: ['KM'] }),
        coord1: z.number().meta({ examples: [3216.6] }),
        coord2: z.number().meta({ examples: [35426] }),
        coord3: z.number().meta({ examples: [603.4] }),
        year: z.int().meta({ examples: [2017] }),
        month: z.int().meta({ examples: [1] }),
        day: z.int().meta({ examples: [1] }),
        hour: z.int().meta({ examples: ['0'] }),
        minute: z.int().meta({ examples: ['0'] }),
        second: z.int().meta({ examples: ['0'] }),
      }),
    )
    .output(FluxSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTrappedFluxPercentile: t.procedure
    .input(
      z.object({
        model: z.enum(['AE9', 'AP9', 'SPME', 'SPMH', 'SPMHE', 'SPMO']).meta({ examples: ['AE9'] }),
        coord_sys: z.enum(['GDZ', 'GEO', 'GEI']).meta({ examples: ['GEI'] }),
        coord_units: z.enum(['KM', 'RE']).meta({ examples: ['KM'] }),
        coord1: z.number().meta({ examples: [3216.6] }),
        coord2: z.number().meta({ examples: [35426] }),
        coord3: z.number().meta({ examples: [603.4] }),
        year: z.int().meta({ examples: [2017] }),
        month: z.int().meta({ examples: [1] }),
        day: z.int().meta({ examples: [1] }),
        hour: z.int().meta({ examples: ['0'] }),
        minute: z.int().meta({ examples: ['0'] }),
        second: z.int().meta({ examples: ['0'] }),
        percentile: z.int().meta({ examples: [50] }),
      }),
    )
    .output(FluxSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
