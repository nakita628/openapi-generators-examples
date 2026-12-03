import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BINLookupResponseSchema } from '../components'

const t = initTRPC.create()

export const binLookupRouter = t.router({
  getBinLookup: t.procedure
    .input(z.object({ 'bin-number': z.string(), 'customer-ip': z.string().exactOptional() }))
    .output(BINLookupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
