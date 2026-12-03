import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FluxAtEnergySchema } from '../components'

const t = initTRPC.create()

export const gcrRouter = t.router({
  getGcrFluxDlr: t.procedure
    .input(
      z.object({
        year: z.int().meta({ examples: [2017] }),
        month: z.int().meta({ examples: [1] }),
        day: z.int().meta({ examples: [1] }),
        z: z.number().meta({ examples: [6] }),
        energy: z.number().meta({ examples: [100] }),
      }),
    )
    .output(FluxAtEnergySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
