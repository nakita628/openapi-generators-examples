import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CapitalGrantAccountSchema } from '../components'

const t = initTRPC.create()

export const grantAccountsRouter = t.router({
  getGrantAccountsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(CapitalGrantAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
