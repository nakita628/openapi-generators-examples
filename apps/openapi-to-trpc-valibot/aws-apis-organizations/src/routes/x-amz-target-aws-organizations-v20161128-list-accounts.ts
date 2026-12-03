import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListAccountsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128ListAccountsRouter = t.router({
  postXAmzTargetAWSOrganizationsV20161128ListAccounts: t.procedure
    .input(v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })))
    .output(ListAccountsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
