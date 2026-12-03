import { initTRPC, TRPCError } from '@trpc/server'
import {
  ListPartnerEventSourceAccountsRequestSchema,
  ListPartnerEventSourceAccountsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsListPartnerEventSourceAccountsRouter = t.router({
  postXAmzTargetAWSEventsListPartnerEventSourceAccounts: t.procedure
    .input(ListPartnerEventSourceAccountsRequestSchema)
    .output(ListPartnerEventSourceAccountsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
