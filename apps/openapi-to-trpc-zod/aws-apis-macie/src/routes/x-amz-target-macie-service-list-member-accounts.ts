import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListMemberAccountsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMacieServiceListMemberAccountsRouter = t.router({
  postXAmzTargetMacieServiceListMemberAccounts: t.procedure
    .input(
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    )
    .output(ListMemberAccountsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
