import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListAdminsManagingAccountResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSFMS20180101ListAdminsManagingAccountRouter = t.router({
  postXAmzTargetAWSFMS20180101ListAdminsManagingAccount: t.procedure
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListAdminsManagingAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
