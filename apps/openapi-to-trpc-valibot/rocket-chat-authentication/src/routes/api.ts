import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const apiRouter = t.router({
  postApiV1Login: t.procedure
    .input(
      v.partial(
        v.object({
          user: v.pipe(
            v.string(),
            v.description('Your user name or email.'),
            v.metadata({ examples: ['myusername'] }),
          ),
          password: v.pipe(
            v.string(),
            v.description('Your pasword.'),
            v.metadata({ examples: ['my$up3erP@ssw0rd'] }),
          ),
          resume: v.pipe(
            v.string(),
            v.description('Your previously issued `authToken`.'),
            v.metadata({ examples: ['9HqLlyZOugoStsXCUfD_0YdwnNnunAJF8V47U3QHXSq'] }),
          ),
          code: v.pipe(
            v.string(),
            v.description(
              'The 2FA code. It is required if your account has two-factor authentication enabled .',
            ),
            v.metadata({ examples: ['2246d10'] }),
          ),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          status: v.string(),
          data: v.partial(
            v.object({
              authToken: v.string(),
              userId: v.string(),
              me: v.partial(
                v.object({
                  _id: v.string(),
                  name: v.string(),
                  emails: v.array(
                    v.partial(v.object({ address: v.string(), verified: v.boolean() })),
                  ),
                  status: v.string(),
                  statusConnection: v.string(),
                  username: v.string(),
                  utcOffset: v.pipe(v.number(), v.integer()),
                  active: v.boolean(),
                  roles: v.array(v.string()),
                  settings: v.partial(v.object({ preferences: v.object({}) })),
                  avatarUrl: v.string(),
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
      v.partial(
        v.object({ status: v.string(), data: v.partial(v.object({ message: v.string() })) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LoginCodeRedeem: t.procedure
    .input(
      v.strictObject({
        code: v.pipe(
          v.pipe(v.string(), v.codePoints(64)),
          v.description('The one-time login code issued by the server-side OAuth flow.'),
          v.metadata({
            examples: ['4f1d2c3b4a5968778695a4b3c2d1e0f1123456789abcdef00fedcba987654321'],
          }),
        ),
      }),
    )
    .output(v.object({ loginToken: v.string(), userId: v.string(), success: v.boolean() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Me: t.procedure
    .output(
      v.partial(
        v.object({
          _id: v.string(),
          name: v.string(),
          emails: v.array(v.partial(v.object({ address: v.string(), verified: v.boolean() }))),
          status: v.string(),
          statusConnection: v.string(),
          username: v.string(),
          utcOffset: v.pipe(v.number(), v.integer()),
          active: v.boolean(),
          roles: v.array(v.string()),
          settings: v.partial(
            v.object({
              preferences: v.partial(
                v.object({
                  enableAutoAway: v.boolean(),
                  idleTimeoutLimit: v.pipe(v.number(), v.integer()),
                  desktopNotificationDuration: v.pipe(v.number(), v.integer()),
                  audioNotifications: v.string(),
                  desktopNotifications: v.string(),
                  mobileNotifications: v.string(),
                  unreadAlert: v.boolean(),
                  useEmojis: v.boolean(),
                  convertAsciiEmoji: v.boolean(),
                  autoImageLoad: v.boolean(),
                  saveMobileBandwidth: v.boolean(),
                  collapseMediaByDefault: v.boolean(),
                  hideUsernames: v.boolean(),
                  hideRoles: v.boolean(),
                  hideFlexTab: v.boolean(),
                  hideAvatars: v.boolean(),
                  roomsListExhibitionMode: v.string(),
                  sidebarViewMode: v.string(),
                  sidebarHideAvatar: v.boolean(),
                  sidebarShowUnread: v.boolean(),
                  sidebarShowFavorites: v.boolean(),
                  sendOnEnter: v.string(),
                  messageViewMode: v.pipe(v.number(), v.integer()),
                  emailNotificationMode: v.string(),
                  roomCounterSidebar: v.boolean(),
                  newRoomNotification: v.string(),
                  newMessageNotification: v.string(),
                  muteFocusedConversations: v.boolean(),
                  notificationsSoundVolume: v.pipe(v.number(), v.integer()),
                }),
              ),
            }),
          ),
          customFields: v.partial(v.object({ twitter: v.string() })),
          avatarUrl: v.string(),
          success: v.boolean(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Users2faEnableEmail: t.procedure
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Users2faSendEmailCode: t.procedure
    .input(
      v.object({
        emailOrUsername: v.pipe(
          v.string(),
          v.description('Enter the email or username.'),
          v.metadata({ examples: ['test@email.com'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Users2faDisableEmail: t.procedure
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersEnableTotp: t.procedure
    .output(v.strictObject({ secret: v.string(), url: v.string(), success: v.boolean() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersValidateTotp: t.procedure
    .input(
      v.strictObject({
        code: v.pipe(
          v.string(),
          v.description('The code shown by the authenticator app for the account.'),
          v.metadata({ examples: ['482913'] }),
        ),
      }),
    )
    .output(
      v.strictObject({
        codes: v.pipe(v.array(v.string()), v.description('The backup codes of the account.')),
        success: v.boolean(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersDisableTotp: t.procedure
    .input(
      v.strictObject({
        code: v.pipe(
          v.string(),
          v.description('The code shown by the authenticator app for the account.'),
          v.metadata({ examples: ['482913'] }),
        ),
      }),
    )
    .output(v.strictObject({ disabled: v.boolean(), success: v.boolean() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersRegenerateTotpCodes: t.procedure
    .input(
      v.strictObject({
        code: v.pipe(
          v.string(),
          v.description('The code shown by the authenticator app for the account.'),
          v.metadata({ examples: ['482913'] }),
        ),
      }),
    )
    .output(
      v.strictObject({
        codes: v.pipe(v.array(v.string()), v.description('The new backup codes of the account.')),
        success: v.boolean(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersTotpCodesRemaining: t.procedure
    .output(v.strictObject({ remaining: v.number(), success: v.boolean() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TwoFactorChallengesSendEmailCode: t.procedure
    .input(
      v.strictObject({
        challengeId: v.pipe(
          v.string(),
          v.description('The ID of the pending two-factor challenge returned by the login flow.'),
          v.metadata({ examples: ['8f4c2d1e9a7b6c5d3e2f1a0b'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TwoFactorChallengesVerifyChallenge: t.procedure
    .input(
      v.strictObject({
        challengeId: v.pipe(
          v.string(),
          v.description('The ID of the pending two-factor challenge returned by the login flow.'),
          v.metadata({ examples: ['8f4c2d1e9a7b6c5d3e2f1a0b'] }),
        ),
        code: v.pipe(
          v.string(),
          v.description('The two-factor code provided by the user for the challenge.'),
          v.metadata({ examples: ['482913'] }),
        ),
      }),
    )
    .output(v.object({ loginToken: v.string(), userId: v.string(), success: v.boolean() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
