import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { MetaSchema, SimulationTypeSchema } from '../components'

const t = initTRPC.create()

export const simulationTypesRouter = t.router({
  getSimulationTypes: t.procedure
    .output(v.object({ data: v.array(SimulationTypeSchema), meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
