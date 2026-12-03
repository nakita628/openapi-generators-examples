import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
    .input(Schema.toStandardSchemaV1(AccountCreateUpdatePayloadSchema))
    .output(Schema.toStandardSchemaV1(PlatformAccountSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlatformApiV1AccountsAccountId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(PlatformAccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlatformApiV1AccountsAccountId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.Number.check(Schema.isInt()) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlatformApiV1AccountsAccountId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Name of the account',
              jsonSchemaExamples: ['My Account'],
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The locale of the account',
              jsonSchemaExamples: ['en'],
            }),
          ),
          domain: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The domain of the account',
              jsonSchemaExamples: ['example.com'],
            }),
          ),
          support_email: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The support email of the account',
              jsonSchemaExamples: ['support@example.com'],
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['active', 'suspended']).annotate({
              description: 'The status of the account',
              jsonSchemaExamples: ['active'],
            }),
          ),
          limits: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description: 'The limits of the account',
              jsonSchemaExamples: [{}],
            }),
          ),
          custom_attributes: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description: 'The custom attributes of the account',
              jsonSchemaExamples: [{}],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlatformAccountSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlatformApiV1AccountsAccountIdAccountUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(AccountUserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlatformApiV1AccountsAccountIdAccountUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          user_id: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The ID of the user',
            jsonSchemaExamples: [1],
          }),
          role: Schema.String.annotate({
            description: 'whether user is an administrator or agent',
            jsonSchemaExamples: ['administrator'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'The ID of the account' }),
          ),
          user_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'The ID of the user' }),
          ),
          role: Schema.optionalKey(
            Schema.String.annotate({ description: 'whether user is an administrator or agent' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlatformApiV1AccountsAccountIdAccountUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.Number.check(Schema.isInt()) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlatformApiV1AgentBots: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(AgentBotSchema).annotate({ description: 'Array of agent bots' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlatformApiV1AgentBots: t.procedure
    .input(Schema.toStandardSchemaV1(PlatformAgentBotCreateUpdatePayloadSchema))
    .output(Schema.toStandardSchemaV1(AgentBotSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlatformApiV1AgentBotsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(AgentBotSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlatformApiV1AgentBotsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlatformApiV1AgentBotsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the agent bot',
              jsonSchemaExamples: ['My Agent Bot'],
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The description of the agent bot',
              jsonSchemaExamples: ['This is a sample agent bot'],
            }),
          ),
          outgoing_url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The webhook URL for the bot',
              jsonSchemaExamples: ['https://example.com/webhook'],
            }),
          ),
          account_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The account ID to associate the agent bot with',
              jsonSchemaExamples: [1],
            }),
          ),
          avatar: Schema.optionalKey(
            Schema.instanceOf(File).annotate({
              description: 'Send the form data with the avatar image binary or use the avatar_url',
            }),
          ),
          avatar_url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The url to a jpeg, png file for the agent bot avatar',
              jsonSchemaExamples: ['https://example.com/avatar.png'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AgentBotSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlatformApiV1Users: t.procedure
    .input(Schema.toStandardSchemaV1(UserCreateUpdatePayloadSchema))
    .output(Schema.toStandardSchemaV1(UserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlatformApiV1UsersId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlatformApiV1UsersId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlatformApiV1UsersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Name of the user',
              jsonSchemaExamples: ['Daniel'],
            }),
          ),
          display_name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Display name of the user',
              jsonSchemaExamples: ['Dan'],
            }),
          ),
          email: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Email of the user',
              jsonSchemaExamples: ['daniel@acme.inc'],
            }),
          ),
          password: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Password must contain uppercase, lowercase letters, number and a special character',
              jsonSchemaExamples: ['Password2!'],
            }),
          ),
          custom_attributes: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description: 'Custom attributes you want to associate with the user',
              jsonSchemaExamples: [{}],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlatformApiV1UsersIdLogin: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          url: Schema.optionalKey(
            Schema.String.annotate({ description: 'SSO url to autenticate the user' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlatformApiV1UsersIdToken: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          access_token: Schema.optionalKey(
            Schema.String.annotate({ description: 'Access token of the user' }),
          ),
          expiry: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description: 'Expiry timestamp',
            }),
          ),
          user: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({ description: 'User ID' }),
              ),
              name: Schema.optionalKey(Schema.String.annotate({ description: "User's full name" })),
              display_name: Schema.optionalKey(
                Schema.String.annotate({ description: "User's display name" }),
              ),
              email: Schema.optionalKey(
                Schema.String.annotate({ description: "User's email address" }),
              ),
              pubsub_token: Schema.optionalKey(
                Schema.String.annotate({ description: "User's pubsub token" }),
              ),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
