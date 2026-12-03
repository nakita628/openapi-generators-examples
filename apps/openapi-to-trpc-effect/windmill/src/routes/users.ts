import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  ExportedUserSchema,
  ExternalJwtTokenSchema,
  GlobalOffboardPreviewSchema,
  GlobalUserInfoSchema,
  GuestListSchema,
  NewTokenImpersonateSchema,
  NewTokenSchema,
  OffboardResponseSchema,
  TokenForReviewSchema,
  TokenRiskCountsSchema,
  TruncatedTokenSchema,
  WorkspaceInviteSchema,
  WorkspaceReassignmentSchema,
} from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  postUsersSetpassword: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ password: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersTotp: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enabled: Schema.Boolean,
          required: Schema.Boolean.annotate({
            description:
              'whether the instance requires two-factor authentication for password logins',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersTotpSetup: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ password: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ secret: Schema.String, otpauth_url: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersTotpEnable: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ code: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          recovery_codes: Schema.Array(Schema.String).annotate({
            description:
              'single-use codes accepted in place of an authenticator code, shown only once',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersTotpRecoveryCodes: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ code: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          recovery_codes: Schema.Array(Schema.String).annotate({
            description:
              'single-use codes accepted in place of an authenticator code, shown only once',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersTotpDisable: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ code: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersTotpResetUser: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ user: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersTotpEnabled: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          required: Schema.Boolean.annotate({
            description:
              'whether the instance requires two-factor authentication for password logins',
          }),
          users: Schema.Array(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersSetPasswordOfUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ user: Schema.String, password: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersSetLoginTypeUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ user: Schema.String, login_type: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.String,
          password: Schema.optionalKey(Schema.String),
          super_admin: Schema.Boolean,
          name: Schema.optionalKey(Schema.String),
          company: Schema.optionalKey(Schema.String),
          skip_email: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Skip sending email notifications to the user',
            }),
          ),
          login_type: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'password (default, requires `password`), pending_oauth (no credential until the first OAuth login proving the address adopts the account), or a configured OAuth login client key',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUpdateEmail: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.String,
          is_super_admin: Schema.optionalKey(Schema.Boolean),
          is_devops: Schema.optionalKey(Schema.Boolean),
          name: Schema.optionalKey(Schema.String),
          disabled: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUsernameInfoEmail: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          workspace_usernames: Schema.Array(
            Schema.Struct({ workspace_id: Schema.String, username: Schema.String }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersRenameEmail: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ email: Schema.String, new_username: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersChangeEmailEmail: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.String, new_email: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersDeleteEmail: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersOverwrite: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Array(ExportedUserSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersExport: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ExportedUserSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersExtJwtTokens: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          active_only: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ExternalJwtTokenSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersGuests: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GuestListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersOnboarding: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          touch_point: Schema.optionalKey(Schema.String),
          use_case: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersOffboardPreviewEmail: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.String })))
    .output(Schema.toStandardSchemaV1(GlobalOffboardPreviewSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersOffboardEmail: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.String,
          reassignments: Schema.optionalKey(
            Schema.Record(Schema.String, WorkspaceReassignmentSchema).annotate({
              description: 'Map of workspace_id to reassignment config',
            }),
          ),
          delete_user: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({ description: 'Whether to also remove the user from the instance' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OffboardResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersEmail: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersRefreshToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          if_expiring_in_less_than_s: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersTutorialProgress: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          progress: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          skipped_all: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersTutorialProgress: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          progress: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          skipped_all: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersLeaveInstance: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersUsage: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersAllRunnables: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          endpoint_async: Schema.String,
          endpoint_sync: Schema.String,
          summary: Schema.String,
          description: Schema.optionalKey(Schema.String),
          kind: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersWhoami: t.procedure.output(Schema.toStandardSchemaV1(GlobalUserInfoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersListInvites: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(WorkspaceInviteSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersAcceptInvite: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace_id: Schema.String, username: Schema.optionalKey(Schema.String) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersDeclineInvite: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersExistsEmail: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersListAsSuperAdmin: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          active_only: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(GlobalUserInfoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersTokensCreate: t.procedure
    .input(Schema.toStandardSchemaV1(NewTokenSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersTokensImpersonate: t.procedure
    .input(Schema.toStandardSchemaV1(NewTokenImpersonateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersLoginLinks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.String,
          expires_in_s: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'link lifetime in seconds, at most 900 (default 600)',
            }),
          ),
          rd: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'same-origin path the browser lands on after login (default /user/workspaces)',
            }),
          ),
          require_login_type: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'mint only while the account still has this login type (for example pending_oauth), so a link stops working once the owner has set a password or signed in with a provider',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          url: Schema.String,
          expires_at: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersCloudTrialOffer: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Struct({ offered: Schema.Boolean })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersCloudTrialOffer: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.String,
          consumed: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'mark the offer used (a trial or subscription now exists) instead of recording it',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersCloudTrialOfferGo: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          location: Schema.String,
          reason: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'present when the portal refused (e.g. the account already has a subscription); the offer is then spent',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersOnboardingProfile: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ profile: Schema.optionalKey(Schema.NullOr(Schema.Unknown)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersOnboardingProfile: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.String,
          profile: Schema.Struct({}).annotate({
            description:
              "free-form context from the invite, every key optional. The frontend reads `touch_point` (answers onboarding's source question), `company` and `workspace_name` (prefill the first workspace's name), `hub_projects` (slugs surfaced first on an empty workspace), `tools` (integrations, used to pick hub projects when none are named) and `starter_prompts` (`[{label, prompt}]`, replacing the home page's example prompts); unknown keys are kept and ignored",
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersTokensDeleteTokenPrefix: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ token_prefix: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersTokensUpdateScopesTokenPrefix: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token_prefix: Schema.String,
          scopes: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersTokensUpdateLimitsTokenPrefix: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token_prefix: Schema.String,
          expiration: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ description: 'new expiration (null = never expires)' }),
          ),
          allowed_ips: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description: 'IPs or CIDRs the token may be used from (null = anywhere)',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersTokensUpdateLabelTokenPrefix: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token_prefix: Schema.String,
          label: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersTokensList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          exclude_ephemeral: Schema.optionalKey(Schema.Boolean),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TruncatedTokenSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersTokensRiskCounts: t.procedure
    .output(Schema.toStandardSchemaV1(TokenRiskCountsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersTokensRiskCountsAsSuperAdmin: t.procedure
    .output(Schema.toStandardSchemaV1(TokenRiskCountsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersTokensListAsSuperAdmin: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          flag: Schema.optionalKey(
            Schema.Literals([
              'all',
              'superadmin',
              'admin',
              'all_workspaces',
              'never_expires',
              'unused',
            ]),
          ),
          search: Schema.optionalKey(Schema.String),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          after_last_used_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          after_token_prefix: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TokenForReviewSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersTokensDeleteAsSuperAdminEmailTokenPrefix: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ email: Schema.String, token_prefix: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
