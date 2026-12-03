import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListAdminsManagingAccountResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSFMS20180101ListAdminsManagingAccountRouter = t.router({
  postXAmzTargetAWSFMS20180101ListAdminsManagingAccount: t.procedure
    .input(v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })))
    .output(ListAdminsManagingAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
