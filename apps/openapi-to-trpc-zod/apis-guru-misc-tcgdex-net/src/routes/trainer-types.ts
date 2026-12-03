import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CardResumeSchema } from '../components'

const t = initTRPC.create()

export const trainerTypesRouter = t.router({
  getTrainerTypes: t.procedure.output(z.array(z.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTrainerTypesTrainerType: t.procedure
    .input(z.object({ 'trainer-type': z.string() }))
    .output(z.array(CardResumeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
