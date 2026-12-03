import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { LanguageSchema } from '../components'

const t = initTRPC.create()

export const languagesRouter = t.router({
  getLanguages: t.procedure.output(z.array(LanguageSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
