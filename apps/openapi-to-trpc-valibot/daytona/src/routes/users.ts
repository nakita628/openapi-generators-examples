import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AccountProviderSchema, CreateLinkedAccountSchema, UserSchema } from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsersMe: t.procedure.output(UserSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersAccountProviders: t.procedure.output(v.array(AccountProviderSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUsersLinkedAccounts: t.procedure.input(CreateLinkedAccountSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteUsersLinkedAccountsProviderProviderUserId: t.procedure
    .input(v.object({ provider: v.string(), providerUserId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersMfaSmsEnroll: t.procedure.output(v.string()).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
