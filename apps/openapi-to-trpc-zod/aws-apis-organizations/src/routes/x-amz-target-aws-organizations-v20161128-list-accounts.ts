import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListAccountsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128ListAccountsRouter = t.router({
  postXAmzTargetAWSOrganizationsV20161128ListAccounts: t.procedure
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListAccountsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
