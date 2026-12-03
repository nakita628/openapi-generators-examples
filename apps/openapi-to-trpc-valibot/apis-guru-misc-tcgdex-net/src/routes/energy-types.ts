import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CardResumeSchema } from '../components'

const t = initTRPC.create()

export const energyTypesRouter = t.router({
  getEnergyTypes: t.procedure.output(v.array(v.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getEnergyTypesEnergyType: t.procedure
    .input(v.object({ 'energy-type': v.string() }))
    .output(v.array(CardResumeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
