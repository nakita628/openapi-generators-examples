import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { UserBalanceSchema } from '../components'

const t = initTRPC.create()

export const balanceRouter = t.router({
  getBalance: t.procedure.output(v.partial(v.object({ data: UserBalanceSchema }))).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
