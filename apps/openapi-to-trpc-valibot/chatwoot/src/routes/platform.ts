import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ account_id: v.pipe(v.number(), v.integer()) }))
    .output(PlatformAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlatformApiV1AccountsAccountId: t.procedure
    .input(v.object({ account_id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlatformApiV1AccountsAccountId: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Name of the account'),
            v.metadata({ examples: ['My Account'] }),
          ),
        ),
        locale: v.optional(
          v.pipe(
            v.string(),
            v.description('The locale of the account'),
            v.metadata({ examples: ['en'] }),
          ),
        ),
        domain: v.optional(
          v.pipe(
            v.string(),
            v.description('The domain of the account'),
            v.metadata({ examples: ['example.com'] }),
          ),
        ),
        support_email: v.optional(
          v.pipe(
            v.string(),
            v.description('The support email of the account'),
            v.metadata({ examples: ['support@example.com'] }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.picklist(['active', 'suspended']),
            v.description('The status of the account'),
            v.metadata({ examples: ['active'] }),
          ),
        ),
        limits: v.optional(
          v.pipe(
            v.object({}),
            v.description('The limits of the account'),
            v.metadata({ examples: [{}] }),
          ),
        ),
        custom_attributes: v.optional(
          v.pipe(
            v.object({}),
            v.description('The custom attributes of the account'),
            v.metadata({ examples: [{}] }),
          ),
        ),
      }),
    )
    .output(PlatformAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlatformApiV1AccountsAccountIdAccountUsers: t.procedure
    .input(v.object({ account_id: v.pipe(v.number(), v.integer()) }))
    .output(AccountUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlatformApiV1AccountsAccountIdAccountUsers: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        user_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The ID of the user'),
          v.metadata({ examples: [1] }),
        ),
        role: v.pipe(
          v.string(),
          v.description('whether user is an administrator or agent'),
          v.metadata({ examples: ['administrator'] }),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          account_id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The ID of the account'),
          ),
          user_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('The ID of the user')),
          role: v.pipe(v.string(), v.description('whether user is an administrator or agent')),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlatformApiV1AccountsAccountIdAccountUsers: t.procedure
    .input(v.object({ account_id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlatformApiV1AgentBots: t.procedure
    .output(v.pipe(v.array(AgentBotSchema), v.description('Array of agent bots')))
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
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(AgentBotSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlatformApiV1AgentBotsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlatformApiV1AgentBotsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The name of the agent bot'),
            v.metadata({ examples: ['My Agent Bot'] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('The description of the agent bot'),
            v.metadata({ examples: ['This is a sample agent bot'] }),
          ),
        ),
        outgoing_url: v.optional(
          v.pipe(
            v.string(),
            v.description('The webhook URL for the bot'),
            v.metadata({ examples: ['https://example.com/webhook'] }),
          ),
        ),
        account_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The account ID to associate the agent bot with'),
            v.metadata({ examples: [1] }),
          ),
        ),
        avatar: v.optional(
          v.pipe(
            v.file(),
            v.description('Send the form data with the avatar image binary or use the avatar_url'),
          ),
        ),
        avatar_url: v.optional(
          v.pipe(
            v.string(),
            v.description('The url to a jpeg, png file for the agent bot avatar'),
            v.metadata({ examples: ['https://example.com/avatar.png'] }),
          ),
        ),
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
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlatformApiV1UsersId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlatformApiV1UsersId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Name of the user'),
            v.metadata({ examples: ['Daniel'] }),
          ),
        ),
        display_name: v.optional(
          v.pipe(
            v.string(),
            v.description('Display name of the user'),
            v.metadata({ examples: ['Dan'] }),
          ),
        ),
        email: v.optional(
          v.pipe(
            v.string(),
            v.description('Email of the user'),
            v.metadata({ examples: ['daniel@acme.inc'] }),
          ),
        ),
        password: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Password must contain uppercase, lowercase letters, number and a special character',
            ),
            v.metadata({ examples: ['Password2!'] }),
          ),
        ),
        custom_attributes: v.optional(
          v.pipe(
            v.object({}),
            v.description('Custom attributes you want to associate with the user'),
            v.metadata({ examples: [{}] }),
          ),
        ),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlatformApiV1UsersIdLogin: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(
      v.partial(
        v.object({ url: v.pipe(v.string(), v.description('SSO url to autenticate the user')) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlatformApiV1UsersIdToken: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(
      v.partial(
        v.object({
          access_token: v.pipe(v.string(), v.description('Access token of the user')),
          expiry: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description('Expiry timestamp'),
          ),
          user: v.partial(
            v.object({
              id: v.pipe(v.pipe(v.number(), v.integer()), v.description('User ID')),
              name: v.pipe(v.string(), v.description("User's full name")),
              display_name: v.pipe(v.string(), v.description("User's display name")),
              email: v.pipe(v.string(), v.description("User's email address")),
              pubsub_token: v.pipe(v.string(), v.description("User's pubsub token")),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
