import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const apiRouter = t.router({
  postApiV1Login: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Your user name or email.',
              jsonSchemaExamples: ['myusername'],
            }),
          ),
          password: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Your pasword.',
              jsonSchemaExamples: ['my$up3erP@ssw0rd'],
            }),
          ),
          resume: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Your previously issued `authToken`.',
              jsonSchemaExamples: ['9HqLlyZOugoStsXCUfD_0YdwnNnunAJF8V47U3QHXSq'],
            }),
          ),
          code: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The 2FA code. It is required if your account has two-factor authentication enabled .',
              jsonSchemaExamples: ['2246d10'],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(Schema.String),
          data: Schema.optionalKey(
            Schema.Struct({
              authToken: Schema.optionalKey(Schema.String),
              userId: Schema.optionalKey(Schema.String),
              me: Schema.optionalKey(
                Schema.Struct({
                  _id: Schema.optionalKey(Schema.String),
                  name: Schema.optionalKey(Schema.String),
                  emails: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        address: Schema.optionalKey(Schema.String),
                        verified: Schema.optionalKey(Schema.Boolean),
                      }),
                    ),
                  ),
                  status: Schema.optionalKey(Schema.String),
                  statusConnection: Schema.optionalKey(Schema.String),
                  username: Schema.optionalKey(Schema.String),
                  utcOffset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  active: Schema.optionalKey(Schema.Boolean),
                  roles: Schema.optionalKey(Schema.Array(Schema.String)),
                  settings: Schema.optionalKey(
                    Schema.Struct({ preferences: Schema.optionalKey(Schema.Struct({})) }),
                  ),
                  avatarUrl: Schema.optionalKey(Schema.String),
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Logout: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(Schema.String),
          data: Schema.optionalKey(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LoginCodeRedeem: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            code: Schema.String.check(
              Schema.makeFilter((input) => [...input].length === 64, {
                expected: 'a string of 64 characters',
              }),
            ).annotate({
              description: 'The one-time login code issued by the server-side OAuth flow.',
              jsonSchemaExamples: [
                '4f1d2c3b4a5968778695a4b3c2d1e0f1123456789abcdef00fedcba987654321',
              ],
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['code'].includes(key))),
        ),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          loginToken: Schema.String,
          userId: Schema.String,
          success: Schema.Boolean,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Me: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          emails: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                address: Schema.optionalKey(Schema.String),
                verified: Schema.optionalKey(Schema.Boolean),
              }),
            ),
          ),
          status: Schema.optionalKey(Schema.String),
          statusConnection: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
          utcOffset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          active: Schema.optionalKey(Schema.Boolean),
          roles: Schema.optionalKey(Schema.Array(Schema.String)),
          settings: Schema.optionalKey(
            Schema.Struct({
              preferences: Schema.optionalKey(
                Schema.Struct({
                  enableAutoAway: Schema.optionalKey(Schema.Boolean),
                  idleTimeoutLimit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  desktopNotificationDuration: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()),
                  ),
                  audioNotifications: Schema.optionalKey(Schema.String),
                  desktopNotifications: Schema.optionalKey(Schema.String),
                  mobileNotifications: Schema.optionalKey(Schema.String),
                  unreadAlert: Schema.optionalKey(Schema.Boolean),
                  useEmojis: Schema.optionalKey(Schema.Boolean),
                  convertAsciiEmoji: Schema.optionalKey(Schema.Boolean),
                  autoImageLoad: Schema.optionalKey(Schema.Boolean),
                  saveMobileBandwidth: Schema.optionalKey(Schema.Boolean),
                  collapseMediaByDefault: Schema.optionalKey(Schema.Boolean),
                  hideUsernames: Schema.optionalKey(Schema.Boolean),
                  hideRoles: Schema.optionalKey(Schema.Boolean),
                  hideFlexTab: Schema.optionalKey(Schema.Boolean),
                  hideAvatars: Schema.optionalKey(Schema.Boolean),
                  roomsListExhibitionMode: Schema.optionalKey(Schema.String),
                  sidebarViewMode: Schema.optionalKey(Schema.String),
                  sidebarHideAvatar: Schema.optionalKey(Schema.Boolean),
                  sidebarShowUnread: Schema.optionalKey(Schema.Boolean),
                  sidebarShowFavorites: Schema.optionalKey(Schema.Boolean),
                  sendOnEnter: Schema.optionalKey(Schema.String),
                  messageViewMode: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  emailNotificationMode: Schema.optionalKey(Schema.String),
                  roomCounterSidebar: Schema.optionalKey(Schema.Boolean),
                  newRoomNotification: Schema.optionalKey(Schema.String),
                  newMessageNotification: Schema.optionalKey(Schema.String),
                  muteFocusedConversations: Schema.optionalKey(Schema.Boolean),
                  notificationsSoundVolume: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                }),
              ),
            }),
          ),
          customFields: Schema.optionalKey(
            Schema.Struct({ twitter: Schema.optionalKey(Schema.String) }),
          ),
          avatarUrl: Schema.optionalKey(Schema.String),
          success: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Users2faEnableEmail: t.procedure
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Users2faSendEmailCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          emailOrUsername: Schema.String.annotate({
            description: 'Enter the email or username.',
            jsonSchemaExamples: ['test@email.com'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Users2faDisableEmail: t.procedure
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersEnableTotp: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({ secret: Schema.String, url: Schema.String, success: Schema.Boolean }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['secret', 'url', 'success'].includes(key)),
          ),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersValidateTotp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            code: Schema.String.annotate({
              description: 'The code shown by the authenticator app for the account.',
              jsonSchemaExamples: ['482913'],
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['code'].includes(key))),
        ),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            codes: Schema.Array(Schema.String).annotate({
              description: 'The backup codes of the account.',
            }),
            success: Schema.Boolean,
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['codes', 'success'].includes(key)),
          ),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersDisableTotp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            code: Schema.String.annotate({
              description: 'The code shown by the authenticator app for the account.',
              jsonSchemaExamples: ['482913'],
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['code'].includes(key))),
        ),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({ disabled: Schema.Boolean, success: Schema.Boolean }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['disabled', 'success'].includes(key)),
          ),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersRegenerateTotpCodes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            code: Schema.String.annotate({
              description: 'The code shown by the authenticator app for the account.',
              jsonSchemaExamples: ['482913'],
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['code'].includes(key))),
        ),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            codes: Schema.Array(Schema.String).annotate({
              description: 'The new backup codes of the account.',
            }),
            success: Schema.Boolean,
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['codes', 'success'].includes(key)),
          ),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersTotpCodesRemaining: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({ remaining: Schema.Number, success: Schema.Boolean }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['remaining', 'success'].includes(key)),
          ),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TwoFactorChallengesSendEmailCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            challengeId: Schema.String.annotate({
              description: 'The ID of the pending two-factor challenge returned by the login flow.',
              jsonSchemaExamples: ['8f4c2d1e9a7b6c5d3e2f1a0b'],
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['challengeId'].includes(key)),
          ),
        ),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TwoFactorChallengesVerifyChallenge: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            challengeId: Schema.String.annotate({
              description: 'The ID of the pending two-factor challenge returned by the login flow.',
              jsonSchemaExamples: ['8f4c2d1e9a7b6c5d3e2f1a0b'],
            }),
            code: Schema.String.annotate({
              description: 'The two-factor code provided by the user for the challenge.',
              jsonSchemaExamples: ['482913'],
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['challengeId', 'code'].includes(key)),
          ),
        ),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          loginToken: Schema.String,
          userId: Schema.String,
          success: Schema.Boolean,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
