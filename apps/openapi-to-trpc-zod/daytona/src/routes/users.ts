import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AccountProviderSchema, CreateLinkedAccountSchema, UserSchema } from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsersMe: t.procedure.output(UserSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersAccountProviders: t.procedure.output(z.array(AccountProviderSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUsersLinkedAccounts: t.procedure.input(CreateLinkedAccountSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteUsersLinkedAccountsProviderProviderUserId: t.procedure
    .input(z.object({ provider: z.string(), providerUserId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersMfaSmsEnroll: t.procedure.output(z.string()).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
