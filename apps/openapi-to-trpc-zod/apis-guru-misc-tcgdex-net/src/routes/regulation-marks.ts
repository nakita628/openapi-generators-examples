import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CardResumeSchema } from '../components'

const t = initTRPC.create()

export const regulationMarksRouter = t.router({
  getRegulationMarks: t.procedure.output(z.array(z.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRegulationMarksRegulationMark: t.procedure
    .input(z.object({ 'regulation-mark': z.string() }))
    .output(z.array(CardResumeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
