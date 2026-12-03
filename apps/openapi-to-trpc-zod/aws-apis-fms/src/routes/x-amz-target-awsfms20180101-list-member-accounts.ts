import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListMemberAccountsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSFMS20180101ListMemberAccountsRouter = t.router({
  postXAmzTargetAWSFMS20180101ListMemberAccounts: t.procedure
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListMemberAccountsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
