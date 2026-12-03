import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { HLRLookupResponseSchema } from '../components'

const t = initTRPC.create()

export const hlrLookupRouter = t.router({
  getHlrLookup: t.procedure
    .input(z.object({ number: z.string(), 'country-code': z.string().exactOptional() }))
    .output(HLRLookupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
