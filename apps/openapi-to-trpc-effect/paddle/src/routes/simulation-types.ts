import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { MetaSchema, SimulationTypeSchema } from '../components'

const t = initTRPC.create()

export const simulationTypesRouter = t.router({
  getSimulationTypes: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.Array(SimulationTypeSchema), meta: MetaSchema }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
