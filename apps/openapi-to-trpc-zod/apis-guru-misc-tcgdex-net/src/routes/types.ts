import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CardResumeSchema } from '../components'

const t = initTRPC.create()

export const typesRouter = t.router({
  getTypes: t.procedure.output(z.array(z.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTypesType: t.procedure
    .input(z.object({ type: z.string() }))
    .output(z.array(CardResumeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
