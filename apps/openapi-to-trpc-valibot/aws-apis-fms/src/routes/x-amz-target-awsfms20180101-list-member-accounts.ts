import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListMemberAccountsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSFMS20180101ListMemberAccountsRouter = t.router({
  postXAmzTargetAWSFMS20180101ListMemberAccounts: t.procedure
    .input(v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })))
    .output(ListMemberAccountsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
