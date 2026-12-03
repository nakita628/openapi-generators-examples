import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ state: z.enum(['enabled', 'disabled', 'deleting']).exactOptional() }))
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
    .input(z.object({ accountname: z.string() }))
    .output(AccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsAccountname: t.procedure
    .input(z.object({ accountname: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsAccountnameState: t.procedure
    .input(
      z.object({
        accountname: z.string(),
        state: z
          .enum(['enabled', 'disabled'])
          .meta({ description: 'The status of the account' })
          .exactOptional(),
      }),
    )
    .output(AccountStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountnameUsers: t.procedure
    .input(z.object({ accountname: z.string() }))
    .output(z.array(UserSchema).meta({ description: 'List of user credential records' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountnameUsers: t.procedure
    .input(
      z.object({
        accountname: z.string(),
        password: z
          .string()
          .regex(/.{6,128}$/)
          .meta({
            description:
              'The initial password for the user, must be at least 6 characters, up to 128',
          }),
        username: z
          .string()
          .regex(/^[a-zA-Z0-9][a-zA-Z0-9@.!#$+-=^_`~;]{1,126}[a-zA-Z0-9]$/)
          .meta({ description: 'The username to create' }),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountnameUsersUsername: t.procedure
    .input(z.object({ accountname: z.string(), username: z.string() }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsAccountnameUsersUsername: t.procedure
    .input(z.object({ accountname: z.string(), username: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountnameUsersUsernameCredentials: t.procedure
    .input(z.object({ accountname: z.string(), username: z.string() }))
    .output(CredentialListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountnameUsersUsernameCredentials: t.procedure
    .input(
      z.object({
        accountname: z.string(),
        username: z.string(),
        created_at: z
          .string()
          .meta({ description: 'The timestamp of creation of the credential' })
          .exactOptional(),
        type: z.literal('password').meta({ description: 'The type of credential' }),
        value: z.string().meta({ description: 'The credential value (e.g. the password)' }),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsAccountnameUsersUsernameCredentials: t.procedure
    .input(
      z.object({
        accountname: z.string(),
        username: z.string(),
        credential_type: z.literal('password'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
