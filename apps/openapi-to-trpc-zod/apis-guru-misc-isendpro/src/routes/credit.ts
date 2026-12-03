import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CreditResponseSchema } from '../components'

const t = initTRPC.create()

export const creditRouter = t.router({
  getCredit: t.procedure
    .input(z.object({ keyid: z.string(), credit: z.enum(['1', '2']) }))
    .output(CreditResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
