import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ListPartnerEventSourceAccountsRequestSchema,
  ListPartnerEventSourceAccountsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsListPartnerEventSourceAccountsRouter = t.router({
  postXAmzTargetAWSEventsListPartnerEventSourceAccounts: t.procedure
    .input(Schema.toStandardSchemaV1(ListPartnerEventSourceAccountsRequestSchema))
    .output(Schema.toStandardSchemaV1(ListPartnerEventSourceAccountsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
