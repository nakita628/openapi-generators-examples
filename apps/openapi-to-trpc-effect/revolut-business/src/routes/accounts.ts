import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AccountBankDetailsItemsSchema, AccountSchema, AccountsSchema } from '../components'

const t = initTRPC.create()

export const accountsRouter = t.router({
  getAccounts: t.procedure.output(Schema.toStandardSchemaV1(AccountsSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAccountsAccountId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdBankDetails: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountBankDetailsItemsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
