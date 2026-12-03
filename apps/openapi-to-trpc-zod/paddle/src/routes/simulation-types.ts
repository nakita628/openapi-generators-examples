import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { MetaSchema, SimulationTypeSchema } from '../components'

const t = initTRPC.create()

export const simulationTypesRouter = t.router({
  getSimulationTypes: t.procedure
    .output(z.object({ data: z.array(SimulationTypeSchema), meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
