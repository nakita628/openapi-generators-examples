import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListMemberAccountsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMacieServiceListMemberAccountsRouter = t.router({
  postXAmzTargetMacieServiceListMemberAccounts: t.procedure
    .input(v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })))
    .output(ListMemberAccountsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
