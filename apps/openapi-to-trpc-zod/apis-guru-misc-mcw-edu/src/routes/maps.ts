import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const mapsRouter = t.router({
  getMapsChrChromosomeMapKey: t.procedure
    .input(z.object({ chromosome: z.string(), mapKey: z.int32() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMapsChrMapKey: t.procedure.input(z.object({ mapKey: z.int32() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMapsSpeciesTypeKey: t.procedure.input(z.object({ speciesTypeKey: z.int32() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
