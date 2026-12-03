import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CardResumeSchema } from '../components'

const t = initTRPC.create()

export const typesRouter = t.router({
  getTypes: t.procedure.output(v.array(v.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTypesType: t.procedure
    .input(v.object({ type: v.string() }))
    .output(v.array(CardResumeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
