import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const suggestRouter = t.router({
  getSuggest: t.procedure
    .input(z.object({ q: z.string(), source: z.enum(['NSIDC', 'ADE']).default('NSIDC') }))
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
