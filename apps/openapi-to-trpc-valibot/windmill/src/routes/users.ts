import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
  postUsersSetpassword: t.procedure.input(v.object({ password: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersTotp: t.procedure
    .output(
      v.object({
        enabled: v.boolean(),
        required: v.pipe(
          v.boolean(),
          v.description(
            'whether the instance requires two-factor authentication for password logins',
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersTotpSetup: t.procedure
    .input(v.object({ password: v.string() }))
    .output(v.object({ secret: v.string(), otpauth_url: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersTotpEnable: t.procedure
    .input(v.object({ code: v.string() }))
    .output(
      v.object({
        recovery_codes: v.pipe(
          v.array(v.string()),
          v.description(
            'single-use codes accepted in place of an authenticator code, shown only once',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersTotpRecoveryCodes: t.procedure
    .input(v.object({ code: v.string() }))
    .output(
      v.object({
        recovery_codes: v.pipe(
          v.array(v.string()),
          v.description(
            'single-use codes accepted in place of an authenticator code, shown only once',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersTotpDisable: t.procedure.input(v.object({ code: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUsersTotpResetUser: t.procedure.input(v.object({ user: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersTotpEnabled: t.procedure
    .output(
      v.object({
        required: v.pipe(
          v.boolean(),
          v.description(
            'whether the instance requires two-factor authentication for password logins',
          ),
        ),
        users: v.array(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersSetPasswordOfUser: t.procedure
    .input(v.object({ user: v.string(), password: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersSetLoginTypeUser: t.procedure
    .input(v.object({ user: v.string(), login_type: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersCreate: t.procedure
    .input(
      v.object({
        email: v.string(),
        password: v.optional(v.string()),
        super_admin: v.boolean(),
        name: v.optional(v.string()),
        company: v.optional(v.string()),
        skip_email: v.optional(
          v.pipe(v.boolean(), v.description('Skip sending email notifications to the user')),
        ),
        login_type: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'password (default, requires `password`), pending_oauth (no credential until the first OAuth login proving the address adopts the account), or a configured OAuth login client key',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUpdateEmail: t.procedure
    .input(
      v.object({
        email: v.string(),
        is_super_admin: v.optional(v.boolean()),
        is_devops: v.optional(v.boolean()),
        name: v.optional(v.string()),
        disabled: v.optional(v.boolean()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUsernameInfoEmail: t.procedure
    .input(v.object({ email: v.string() }))
    .output(
      v.object({
        username: v.string(),
        workspace_usernames: v.array(v.object({ workspace_id: v.string(), username: v.string() })),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersRenameEmail: t.procedure
    .input(v.object({ email: v.string(), new_username: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersChangeEmailEmail: t.procedure
    .input(v.object({ email: v.string(), new_email: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersDeleteEmail: t.procedure.input(v.object({ email: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUsersOverwrite: t.procedure.input(v.array(ExportedUserSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersExport: t.procedure.output(v.array(ExportedUserSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersExtJwtTokens: t.procedure
    .input(
      v.partial(
        v.object({
          page: v.pipe(v.number(), v.integer()),
          per_page: v.pipe(v.number(), v.integer()),
          active_only: v.boolean(),
        }),
      ),
    )
    .output(v.array(ExternalJwtTokenSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersGuests: t.procedure
    .input(
      v.partial(
        v.object({
          page: v.pipe(v.number(), v.integer()),
          per_page: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(GuestListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersOnboarding: t.procedure
    .input(v.partial(v.object({ touch_point: v.string(), use_case: v.string() })))
    .output(v.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersOffboardPreviewEmail: t.procedure
    .input(v.object({ email: v.string() }))
    .output(GlobalOffboardPreviewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersOffboardEmail: t.procedure
    .input(
      v.object({
        email: v.string(),
        reassignments: v.optional(
          v.pipe(
            v.record(v.string(), WorkspaceReassignmentSchema),
            v.description('Map of workspace_id to reassignment config'),
          ),
        ),
        delete_user: v.pipe(
          v.optional(v.boolean(), true),
          v.description('Whether to also remove the user from the instance'),
        ),
      }),
    )
    .output(OffboardResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersEmail: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersRefreshToken: t.procedure
    .input(v.partial(v.object({ if_expiring_in_less_than_s: v.pipe(v.number(), v.integer()) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersTutorialProgress: t.procedure
    .output(
      v.partial(v.object({ progress: v.pipe(v.number(), v.integer()), skipped_all: v.boolean() })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersTutorialProgress: t.procedure
    .input(
      v.partial(v.object({ progress: v.pipe(v.number(), v.integer()), skipped_all: v.boolean() })),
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
      v.object({
        workspace: v.string(),
        endpoint_async: v.string(),
        endpoint_sync: v.string(),
        summary: v.string(),
        description: v.optional(v.string()),
        kind: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersWhoami: t.procedure.output(GlobalUserInfoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersListInvites: t.procedure.output(v.array(WorkspaceInviteSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUsersAcceptInvite: t.procedure
    .input(v.object({ workspace_id: v.string(), username: v.optional(v.string()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersDeclineInvite: t.procedure.input(v.object({ workspace_id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersExistsEmail: t.procedure
    .input(v.object({ email: v.string() }))
    .output(v.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersListAsSuperAdmin: t.procedure
    .input(
      v.partial(
        v.object({
          page: v.pipe(v.number(), v.integer()),
          per_page: v.pipe(v.number(), v.integer()),
          active_only: v.boolean(),
        }),
      ),
    )
    .output(v.array(GlobalUserInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersTokensCreate: t.procedure.input(NewTokenSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUsersTokensImpersonate: t.procedure.input(NewTokenImpersonateSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUsersLoginLinks: t.procedure
    .input(
      v.object({
        email: v.string(),
        expires_in_s: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('link lifetime in seconds, at most 900 (default 600)'),
          ),
        ),
        rd: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'same-origin path the browser lands on after login (default /user/workspaces)',
            ),
          ),
        ),
        require_login_type: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'mint only while the account still has this login type (for example pending_oauth), so a link stops working once the owner has set a password or signed in with a provider',
            ),
          ),
        ),
      }),
    )
    .output(
      v.object({
        url: v.string(),
        expires_at: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersCloudTrialOffer: t.procedure.output(v.object({ offered: v.boolean() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUsersCloudTrialOffer: t.procedure
    .input(
      v.object({
        email: v.string(),
        consumed: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'mark the offer used (a trial or subscription now exists) instead of recording it',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersCloudTrialOfferGo: t.procedure
    .output(
      v.object({
        location: v.string(),
        reason: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'present when the portal refused (e.g. the account already has a subscription); the offer is then spent',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersOnboardingProfile: t.procedure
    .output(v.partial(v.object({ profile: v.nullable(v.any()) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersOnboardingProfile: t.procedure
    .input(
      v.object({
        email: v.string(),
        profile: v.pipe(
          v.object({}),
          v.description(
            "free-form context from the invite, every key optional. The frontend reads `touch_point` (answers onboarding's source question), `company` and `workspace_name` (prefill the first workspace's name), `hub_projects` (slugs surfaced first on an empty workspace), `tools` (integrations, used to pick hub projects when none are named) and `starter_prompts` (`[{label, prompt}]`, replacing the home page's example prompts); unknown keys are kept and ignored",
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersTokensDeleteTokenPrefix: t.procedure
    .input(v.object({ token_prefix: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersTokensUpdateScopesTokenPrefix: t.procedure
    .input(
      v.object({ token_prefix: v.string(), scopes: v.optional(v.nullable(v.array(v.string()))) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersTokensUpdateLimitsTokenPrefix: t.procedure
    .input(
      v.object({
        token_prefix: v.string(),
        expiration: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('new expiration (null = never expires)'),
          ),
        ),
        allowed_ips: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description('IPs or CIDRs the token may be used from (null = anywhere)'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersTokensUpdateLabelTokenPrefix: t.procedure
    .input(v.object({ token_prefix: v.string(), label: v.optional(v.nullable(v.string())) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersTokensList: t.procedure
    .input(
      v.partial(
        v.object({
          exclude_ephemeral: v.boolean(),
          page: v.pipe(v.number(), v.integer()),
          per_page: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(v.array(TruncatedTokenSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersTokensRiskCounts: t.procedure.output(TokenRiskCountsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersTokensRiskCountsAsSuperAdmin: t.procedure.output(TokenRiskCountsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersTokensListAsSuperAdmin: t.procedure
    .input(
      v.partial(
        v.object({
          flag: v.picklist([
            'all',
            'superadmin',
            'admin',
            'all_workspaces',
            'never_expires',
            'unused',
          ]),
          search: v.string(),
          per_page: v.pipe(v.number(), v.integer()),
          after_last_used_at: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          after_token_prefix: v.string(),
        }),
      ),
    )
    .output(v.array(TokenForReviewSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersTokensDeleteAsSuperAdminEmailTokenPrefix: t.procedure
    .input(v.object({ email: v.string(), token_prefix: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
