import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const nameAuthoritiesRouter = t.router({
  getNameAuthorities: t.procedure
    .input(z.object({ outputFormat: z.enum(['json', 'xml']).default('json') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
