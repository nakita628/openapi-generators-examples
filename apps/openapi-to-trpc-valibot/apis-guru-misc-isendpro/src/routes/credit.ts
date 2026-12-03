import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CreditResponseSchema } from '../components'

const t = initTRPC.create()

export const creditRouter = t.router({
  getCredit: t.procedure
    .input(v.object({ keyid: v.string(), credit: v.picklist(['1', '2']) }))
    .output(CreditResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
