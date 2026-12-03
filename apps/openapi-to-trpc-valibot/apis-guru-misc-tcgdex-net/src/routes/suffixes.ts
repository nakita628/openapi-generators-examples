import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CardResumeSchema } from '../components'

const t = initTRPC.create()

export const suffixesRouter = t.router({
  getSuffixes: t.procedure.output(v.array(v.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSuffixesSuffix: t.procedure
    .input(v.object({ suffix: v.string() }))
    .output(v.array(CardResumeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
