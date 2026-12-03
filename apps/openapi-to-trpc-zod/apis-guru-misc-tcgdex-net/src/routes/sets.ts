import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CardSchema, SetResumeSchema, SetSchema } from '../components'

const t = initTRPC.create()

export const setsRouter = t.router({
  getSets: t.procedure.output(z.array(SetResumeSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSetsSet: t.procedure
    .input(z.object({ set: z.string() }))
    .output(SetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetsSetCardLocalId: t.procedure
    .input(z.object({ set: z.string(), cardLocalId: z.string() }))
    .output(CardSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
