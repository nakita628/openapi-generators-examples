import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AccountProviderSchema, CreateLinkedAccountSchema, UserSchema } from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsersMe: t.procedure.output(Schema.toStandardSchemaV1(UserSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersAccountProviders: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(AccountProviderSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersLinkedAccounts: t.procedure
    .input(Schema.toStandardSchemaV1(CreateLinkedAccountSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersLinkedAccountsProviderProviderUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ provider: Schema.String, providerUserId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersMfaSmsEnroll: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
