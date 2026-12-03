import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const jurisdictiongeographyRouter = t.router({
  getJurisdictiongeography: t.procedure
    .input(z.object({ format: z.enum(['json', 'xml']).default('json').exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
