import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AccountsBalanceGetRequestSchema,
  AccountsGetRequestSchema,
  AccountsGetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const accountsRouter = t.router({
  postAccountsGet: t.procedure
    .input(Schema.toStandardSchemaV1(AccountsGetRequestSchema))
    .output(Schema.toStandardSchemaV1(AccountsGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsBalanceGet: t.procedure
    .input(Schema.toStandardSchemaV1(AccountsBalanceGetRequestSchema))
    .output(Schema.toStandardSchemaV1(AccountsGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
