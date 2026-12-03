import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
  postUsersSetpassword: t.procedure.input(z.object({ password: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersTotp: t.procedure
    .output(
      z.object({
        enabled: z.boolean(),
        required: z
          .boolean()
          .meta({
            description:
              'whether the instance requires two-factor authentication for password logins',
          }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersTotpSetup: t.procedure
    .input(z.object({ password: z.string() }))
    .output(z.object({ secret: z.string(), otpauth_url: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersTotpEnable: t.procedure
    .input(z.object({ code: z.string() }))
    .output(
      z.object({
        recovery_codes: z
          .array(z.string())
          .meta({
            description:
              'single-use codes accepted in place of an authenticator code, shown only once',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersTotpRecoveryCodes: t.procedure
    .input(z.object({ code: z.string() }))
    .output(
      z.object({
        recovery_codes: z
          .array(z.string())
          .meta({
            description:
              'single-use codes accepted in place of an authenticator code, shown only once',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersTotpDisable: t.procedure.input(z.object({ code: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUsersTotpResetUser: t.procedure.input(z.object({ user: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersTotpEnabled: t.procedure
    .output(
      z.object({
        required: z
          .boolean()
          .meta({
            description:
              'whether the instance requires two-factor authentication for password logins',
          }),
        users: z.array(z.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersSetPasswordOfUser: t.procedure
    .input(z.object({ user: z.string(), password: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersSetLoginTypeUser: t.procedure
    .input(z.object({ user: z.string(), login_type: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersCreate: t.procedure
    .input(
      z.object({
        email: z.string(),
        password: z.string().exactOptional(),
        super_admin: z.boolean(),
        name: z.string().exactOptional(),
        company: z.string().exactOptional(),
        skip_email: z
          .boolean()
          .meta({ description: 'Skip sending email notifications to the user' })
          .exactOptional(),
        login_type: z
          .string()
          .meta({
            description:
              'password (default, requires `password`), pending_oauth (no credential until the first OAuth login proving the address adopts the account), or a configured OAuth login client key',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUpdateEmail: t.procedure
    .input(
      z.object({
        email: z.string(),
        is_super_admin: z.boolean().exactOptional(),
        is_devops: z.boolean().exactOptional(),
        name: z.string().exactOptional(),
        disabled: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUsernameInfoEmail: t.procedure
    .input(z.object({ email: z.string() }))
    .output(
      z.object({
        username: z.string(),
        workspace_usernames: z.array(z.object({ workspace_id: z.string(), username: z.string() })),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersRenameEmail: t.procedure
    .input(z.object({ email: z.string(), new_username: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersChangeEmailEmail: t.procedure
    .input(z.object({ email: z.string(), new_email: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersDeleteEmail: t.procedure.input(z.object({ email: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUsersOverwrite: t.procedure.input(z.array(ExportedUserSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersExport: t.procedure.output(z.array(ExportedUserSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersExtJwtTokens: t.procedure
    .input(
      z.object({
        page: z.int().exactOptional(),
        per_page: z.int().exactOptional(),
        active_only: z.boolean().exactOptional(),
      }),
    )
    .output(z.array(ExternalJwtTokenSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersGuests: t.procedure
    .input(z.object({ page: z.int().exactOptional(), per_page: z.int().exactOptional() }))
    .output(GuestListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersOnboarding: t.procedure
    .input(
      z.object({ touch_point: z.string().exactOptional(), use_case: z.string().exactOptional() }),
    )
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersOffboardPreviewEmail: t.procedure
    .input(z.object({ email: z.string() }))
    .output(GlobalOffboardPreviewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersOffboardEmail: t.procedure
    .input(
      z.object({
        email: z.string(),
        reassignments: z
          .record(z.string(), WorkspaceReassignmentSchema)
          .meta({ description: 'Map of workspace_id to reassignment config' })
          .exactOptional(),
        delete_user: z
          .boolean()
          .default(true)
          .meta({ description: 'Whether to also remove the user from the instance' })
          .exactOptional(),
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
    .input(z.object({ if_expiring_in_less_than_s: z.int().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersTutorialProgress: t.procedure
    .output(
      z.object({ progress: z.int().exactOptional(), skipped_all: z.boolean().exactOptional() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersTutorialProgress: t.procedure
    .input(
      z.object({ progress: z.int().exactOptional(), skipped_all: z.boolean().exactOptional() }),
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
      z.object({
        workspace: z.string(),
        endpoint_async: z.string(),
        endpoint_sync: z.string(),
        summary: z.string(),
        description: z.string().exactOptional(),
        kind: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersWhoami: t.procedure.output(GlobalUserInfoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersListInvites: t.procedure.output(z.array(WorkspaceInviteSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUsersAcceptInvite: t.procedure
    .input(z.object({ workspace_id: z.string(), username: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersDeclineInvite: t.procedure.input(z.object({ workspace_id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersExistsEmail: t.procedure
    .input(z.object({ email: z.string() }))
    .output(z.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersListAsSuperAdmin: t.procedure
    .input(
      z.object({
        page: z.int().exactOptional(),
        per_page: z.int().exactOptional(),
        active_only: z.boolean().exactOptional(),
      }),
    )
    .output(z.array(GlobalUserInfoSchema))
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
      z.object({
        email: z.string(),
        expires_in_s: z
          .int()
          .meta({ description: 'link lifetime in seconds, at most 900 (default 600)' })
          .exactOptional(),
        rd: z
          .string()
          .meta({
            description:
              'same-origin path the browser lands on after login (default /user/workspaces)',
          })
          .exactOptional(),
        require_login_type: z
          .string()
          .meta({
            description:
              'mint only while the account still has this login type (for example pending_oauth), so a link stops working once the owner has set a password or signed in with a provider',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ url: z.string(), expires_at: z.iso.datetime({ offset: true }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersCloudTrialOffer: t.procedure.output(z.object({ offered: z.boolean() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUsersCloudTrialOffer: t.procedure
    .input(
      z.object({
        email: z.string(),
        consumed: z
          .boolean()
          .meta({
            description:
              'mark the offer used (a trial or subscription now exists) instead of recording it',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersCloudTrialOfferGo: t.procedure
    .output(
      z.object({
        location: z.string(),
        reason: z
          .string()
          .meta({
            description:
              'present when the portal refused (e.g. the account already has a subscription); the offer is then spent',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersOnboardingProfile: t.procedure
    .output(z.object({ profile: z.any().nullable().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersOnboardingProfile: t.procedure
    .input(
      z.object({
        email: z.string(),
        profile: z
          .object({})
          .meta({
            description:
              "free-form context from the invite, every key optional. The frontend reads `touch_point` (answers onboarding's source question), `company` and `workspace_name` (prefill the first workspace's name), `hub_projects` (slugs surfaced first on an empty workspace), `tools` (integrations, used to pick hub projects when none are named) and `starter_prompts` (`[{label, prompt}]`, replacing the home page's example prompts); unknown keys are kept and ignored",
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersTokensDeleteTokenPrefix: t.procedure
    .input(z.object({ token_prefix: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersTokensUpdateScopesTokenPrefix: t.procedure
    .input(
      z.object({
        token_prefix: z.string(),
        scopes: z.array(z.string()).nullable().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersTokensUpdateLimitsTokenPrefix: t.procedure
    .input(
      z.object({
        token_prefix: z.string(),
        expiration: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'new expiration (null = never expires)' })
          .exactOptional(),
        allowed_ips: z
          .array(z.string())
          .nullable()
          .meta({ description: 'IPs or CIDRs the token may be used from (null = anywhere)' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersTokensUpdateLabelTokenPrefix: t.procedure
    .input(z.object({ token_prefix: z.string(), label: z.string().nullable().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersTokensList: t.procedure
    .input(
      z.object({
        exclude_ephemeral: z.boolean().exactOptional(),
        page: z.int().exactOptional(),
        per_page: z.int().exactOptional(),
      }),
    )
    .output(z.array(TruncatedTokenSchema))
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
      z.object({
        flag: z
          .enum(['all', 'superadmin', 'admin', 'all_workspaces', 'never_expires', 'unused'])
          .exactOptional(),
        search: z.string().exactOptional(),
        per_page: z.int().exactOptional(),
        after_last_used_at: z.iso.datetime({ offset: true }).exactOptional(),
        after_token_prefix: z.string().exactOptional(),
      }),
    )
    .output(z.array(TokenForReviewSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersTokensDeleteAsSuperAdminEmailTokenPrefix: t.procedure
    .input(z.object({ email: z.string(), token_prefix: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
