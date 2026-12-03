import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { LanguageSchema } from '../components'

const t = initTRPC.create()

export const languagesRouter = t.router({
  getLanguages: t.procedure.output(v.array(LanguageSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
