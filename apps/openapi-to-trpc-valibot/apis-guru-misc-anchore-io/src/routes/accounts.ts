import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AccountCreationRequestSchema,
  AccountListSchema,
  AccountSchema,
  AccountStatusSchema,
  CredentialListSchema,
  UserSchema,
} from '../components'

const t = initTRPC.create()

export const accountsRouter = t.router({
  getAccounts: t.procedure
    .input(v.partial(v.object({ state: v.picklist(['enabled', 'disabled', 'deleting']) })))
    .output(AccountListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccounts: t.procedure
    .input(AccountCreationRequestSchema)
    .output(AccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountname: t.procedure
    .input(v.object({ accountname: v.string() }))
    .output(AccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsAccountname: t.procedure
    .input(v.object({ accountname: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsAccountnameState: t.procedure
    .input(
      v.object({
        accountname: v.string(),
        state: v.optional(
          v.pipe(v.picklist(['enabled', 'disabled']), v.description('The status of the account')),
        ),
      }),
    )
    .output(AccountStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountnameUsers: t.procedure
    .input(v.object({ accountname: v.string() }))
    .output(v.pipe(v.array(UserSchema), v.description('List of user credential records')))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountnameUsers: t.procedure
    .input(
      v.object({
        accountname: v.string(),
        password: v.pipe(
          v.pipe(v.string(), v.regex(/.{6,128}$/)),
          v.description(
            'The initial password for the user, must be at least 6 characters, up to 128',
          ),
        ),
        username: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9@.!#$+-=^_`~;]{1,126}[a-zA-Z0-9]$/)),
          v.description('The username to create'),
        ),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountnameUsersUsername: t.procedure
    .input(v.object({ accountname: v.string(), username: v.string() }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsAccountnameUsersUsername: t.procedure
    .input(v.object({ accountname: v.string(), username: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountnameUsersUsernameCredentials: t.procedure
    .input(v.object({ accountname: v.string(), username: v.string() }))
    .output(CredentialListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountnameUsersUsernameCredentials: t.procedure
    .input(
      v.object({
        accountname: v.string(),
        username: v.string(),
        created_at: v.optional(
          v.pipe(v.string(), v.description('The timestamp of creation of the credential')),
        ),
        type: v.pipe(v.literal('password'), v.description('The type of credential')),
        value: v.pipe(v.string(), v.description('The credential value (e.g. the password)')),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsAccountnameUsersUsernameCredentials: t.procedure
    .input(
      v.object({
        accountname: v.string(),
        username: v.string(),
        credential_type: v.literal('password'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
