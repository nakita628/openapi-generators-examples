import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AccountCreateUpdatePayloadSchema,
  AccountUserSchema,
  AgentBotSchema,
  PlatformAccountSchema,
  PlatformAgentBotCreateUpdatePayloadSchema,
  UserCreateUpdatePayloadSchema,
  UserSchema,
} from '../components'

const t = initTRPC.create()

export const platformRouter = t.router({
  postPlatformApiV1Accounts: t.procedure
    .input(AccountCreateUpdatePayloadSchema)
    .output(PlatformAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlatformApiV1AccountsAccountId: t.procedure
    .input(z.object({ account_id: z.int() }))
    .output(PlatformAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlatformApiV1AccountsAccountId: t.procedure
    .input(z.object({ account_id: z.int() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlatformApiV1AccountsAccountId: t.procedure
    .input(
      z.object({
        account_id: z.int(),
        name: z
          .string()
          .meta({ description: 'Name of the account', examples: ['My Account'] })
          .exactOptional(),
        locale: z
          .string()
          .meta({ description: 'The locale of the account', examples: ['en'] })
          .exactOptional(),
        domain: z
          .string()
          .meta({ description: 'The domain of the account', examples: ['example.com'] })
          .exactOptional(),
        support_email: z
          .string()
          .meta({
            description: 'The support email of the account',
            examples: ['support@example.com'],
          })
          .exactOptional(),
        status: z
          .enum(['active', 'suspended'])
          .meta({ description: 'The status of the account', examples: ['active'] })
          .exactOptional(),
        limits: z
          .object({})
          .meta({ description: 'The limits of the account', examples: [{}] })
          .exactOptional(),
        custom_attributes: z
          .object({})
          .meta({ description: 'The custom attributes of the account', examples: [{}] })
          .exactOptional(),
      }),
    )
    .output(PlatformAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlatformApiV1AccountsAccountIdAccountUsers: t.procedure
    .input(z.object({ account_id: z.int() }))
    .output(AccountUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlatformApiV1AccountsAccountIdAccountUsers: t.procedure
    .input(
      z.object({
        account_id: z.int(),
        user_id: z.int().meta({ description: 'The ID of the user', examples: [1] }),
        role: z
          .string()
          .meta({
            description: 'whether user is an administrator or agent',
            examples: ['administrator'],
          }),
      }),
    )
    .output(
      z.object({
        account_id: z.int().meta({ description: 'The ID of the account' }).exactOptional(),
        user_id: z.int().meta({ description: 'The ID of the user' }).exactOptional(),
        role: z
          .string()
          .meta({ description: 'whether user is an administrator or agent' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlatformApiV1AccountsAccountIdAccountUsers: t.procedure
    .input(z.object({ account_id: z.int() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlatformApiV1AgentBots: t.procedure
    .output(z.array(AgentBotSchema).meta({ description: 'Array of agent bots' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlatformApiV1AgentBots: t.procedure
    .input(PlatformAgentBotCreateUpdatePayloadSchema)
    .output(AgentBotSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlatformApiV1AgentBotsId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(AgentBotSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlatformApiV1AgentBotsId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchPlatformApiV1AgentBotsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        name: z
          .string()
          .meta({ description: 'The name of the agent bot', examples: ['My Agent Bot'] })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description: 'The description of the agent bot',
            examples: ['This is a sample agent bot'],
          })
          .exactOptional(),
        outgoing_url: z
          .string()
          .meta({
            description: 'The webhook URL for the bot',
            examples: ['https://example.com/webhook'],
          })
          .exactOptional(),
        account_id: z
          .int()
          .meta({ description: 'The account ID to associate the agent bot with', examples: [1] })
          .exactOptional(),
        avatar: z
          .file()
          .meta({
            description: 'Send the form data with the avatar image binary or use the avatar_url',
          })
          .exactOptional(),
        avatar_url: z
          .string()
          .meta({
            description: 'The url to a jpeg, png file for the agent bot avatar',
            examples: ['https://example.com/avatar.png'],
          })
          .exactOptional(),
      }),
    )
    .output(AgentBotSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlatformApiV1Users: t.procedure
    .input(UserCreateUpdatePayloadSchema)
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlatformApiV1UsersId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlatformApiV1UsersId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchPlatformApiV1UsersId: t.procedure
    .input(
      z.object({
        id: z.int(),
        name: z
          .string()
          .meta({ description: 'Name of the user', examples: ['Daniel'] })
          .exactOptional(),
        display_name: z
          .string()
          .meta({ description: 'Display name of the user', examples: ['Dan'] })
          .exactOptional(),
        email: z
          .string()
          .meta({ description: 'Email of the user', examples: ['daniel@acme.inc'] })
          .exactOptional(),
        password: z
          .string()
          .meta({
            description:
              'Password must contain uppercase, lowercase letters, number and a special character',
            examples: ['Password2!'],
          })
          .exactOptional(),
        custom_attributes: z
          .object({})
          .meta({
            description: 'Custom attributes you want to associate with the user',
            examples: [{}],
          })
          .exactOptional(),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlatformApiV1UsersIdLogin: t.procedure
    .input(z.object({ id: z.int() }))
    .output(
      z.object({
        url: z.string().meta({ description: 'SSO url to autenticate the user' }).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlatformApiV1UsersIdToken: t.procedure
    .input(z.object({ id: z.int() }))
    .output(
      z.object({
        access_token: z.string().meta({ description: 'Access token of the user' }).exactOptional(),
        expiry: z.int().nullable().meta({ description: 'Expiry timestamp' }).exactOptional(),
        user: z
          .object({
            id: z.int().meta({ description: 'User ID' }).exactOptional(),
            name: z.string().meta({ description: "User's full name" }).exactOptional(),
            display_name: z.string().meta({ description: "User's display name" }).exactOptional(),
            email: z.string().meta({ description: "User's email address" }).exactOptional(),
            pubsub_token: z.string().meta({ description: "User's pubsub token" }).exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
