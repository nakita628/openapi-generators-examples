import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CapitalGrantAccountSchema } from '../components'

const t = initTRPC.create()

export const grantAccountsRouter = t.router({
  getGrantAccountsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(CapitalGrantAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
