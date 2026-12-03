import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FluxAtEnergySchema } from '../components'

const t = initTRPC.create()

export const gcrRouter = t.router({
  getGcrFluxDlr: t.procedure
    .input(
      v.object({
        year: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [2017] })),
        month: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
        day: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
        z: v.pipe(v.number(), v.metadata({ examples: [6] })),
        energy: v.pipe(v.number(), v.metadata({ examples: [100] })),
      }),
    )
    .output(FluxAtEnergySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
