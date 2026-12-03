import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CardSchema, SetResumeSchema, SetSchema } from '../components'

const t = initTRPC.create()

export const setsRouter = t.router({
  getSets: t.procedure.output(v.array(SetResumeSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSetsSet: t.procedure
    .input(v.object({ set: v.string() }))
    .output(SetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetsSetCardLocalId: t.procedure
    .input(v.object({ set: v.string(), cardLocalId: v.string() }))
    .output(CardSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
