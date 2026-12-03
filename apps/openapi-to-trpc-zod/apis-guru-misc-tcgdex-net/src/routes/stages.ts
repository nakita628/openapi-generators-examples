import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CardResumeSchema } from '../components'

const t = initTRPC.create()

export const stagesRouter = t.router({
  getStages: t.procedure.output(z.array(z.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getStagesStage: t.procedure
    .input(z.object({ stage: z.string() }))
    .output(z.array(CardResumeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
