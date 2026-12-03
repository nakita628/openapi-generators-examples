import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { UserBalanceSchema } from '../components'

const t = initTRPC.create()

export const balanceRouter = t.router({
  getBalance: t.procedure
    .output(z.object({ data: UserBalanceSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
