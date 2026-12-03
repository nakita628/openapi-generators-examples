import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  FormattedApiOrgPublicSchema,
  FormattedApiOrgSettingsSchema,
  FormattedOrgMembershipSchema,
  GetInstances200ResponseSchema,
  GetOrgBilledUsage200ResponseSchema,
  OrgBilledUsageHistorySchema,
  OrgMemberListResponseSchema,
} from '../components'

const t = initTRPC.create()

export const orgsRouter = t.router({
  getOrgsOrgSlugOrIdBilledUsage: t.procedure
    .input(
      v.object({
        orgSlugOrId: v.string(),
        month: v.pipe(v.number(), v.integer()),
        year: v.pipe(v.number(), v.integer()),
        format: v.optional(v.literal('csv')),
      }),
    )
    .output(GetOrgBilledUsage200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgSlugOrIdBilledUsageHistory: t.procedure
    .input(v.object({ orgSlugOrId: v.string() }))
    .output(OrgBilledUsageHistorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgSlugInstances: t.procedure
    .input(
      v.object({
        orgSlug: v.string(),
        cluster: v.optional(v.string()),
        direction: v.optional(v.picklist(['asc', 'desc'])),
        id: v.optional(v.pipe(v.number(), v.integer())),
        idIn: v.optional(v.array(v.pipe(v.number(), v.integer()))),
        name: v.optional(v.string()),
        nameIn: v.optional(v.array(v.string())),
        orderBy: v.optional(
          v.picklist([
            'id',
            'name',
            'version',
            'createdAt',
            'runningVersion',
            'billingActiveUsers',
            'billingGrafanaActiveUsers',
            'billingOnCallActiveUsers',
            'currentActiveUsers',
            'currentActiveAdminUsers',
            'currentActiveEditorUsers',
            'currentActiveViewerUsers',
          ]),
        ),
        plan: v.optional(
          v.picklist([
            'free',
            'free-trial',
            'gcloud',
            'enterprise',
            'advanced',
            'payg',
            'fedramp',
            'trial',
            'logsdemo',
            'starter',
            'starter-prom',
            'basic',
            'basic-prom',
            'bundled',
            'fog',
          ]),
        ),
        planIn: v.optional(
          v.array(
            v.picklist([
              'free',
              'free-trial',
              'gcloud',
              'enterprise',
              'advanced',
              'payg',
              'fedramp',
              'trial',
              'logsdemo',
              'starter',
              'starter-prom',
              'basic',
              'basic-prom',
              'bundled',
              'fog',
            ]),
          ),
        ),
        planNot: v.optional(v.string()),
        slug: v.optional(v.string()),
        slugIn: v.optional(v.array(v.string())),
        url: v.optional(v.string()),
        urlIn: v.optional(v.array(v.string())),
      }),
    )
    .output(GetInstances200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsSlugOrId: t.procedure
    .input(v.object({ slugOrId: v.string() }))
    .output(FormattedApiOrgPublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsSlugOrIdCheckVisibility: t.procedure
    .input(v.object({ slugOrId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsSlugOrIdMembers: t.procedure
    .input(
      v.object({
        slugOrId: v.string(),
        billing: v.optional(v.string()),
        direction: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        privacy: v.optional(v.string()),
        privacyIn: v.optional(v.string()),
      }),
    )
    .output(OrgMemberListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgsSlugOrIdMembers: t.procedure
    .input(
      v.object({
        slugOrId: v.string(),
        billing: v.optional(v.pipe(v.number(), v.integer())),
        privacy: v.optional(v.string()),
        role: v.optional(v.string()),
        security: v.optional(v.pipe(v.number(), v.integer())),
        username: v.string(),
      }),
    )
    .output(FormattedOrgMembershipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsSlugOrIdMembersUsernameOrId: t.procedure
    .input(v.object({ slugOrId: v.string(), usernameOrId: v.string() }))
    .output(FormattedOrgMembershipSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgsSlugOrIdMembersUsernameOrId: t.procedure
    .input(
      v.object({
        slugOrId: v.string(),
        usernameOrId: v.string(),
        billing: v.optional(v.pipe(v.number(), v.integer())),
        defaultOrg: v.optional(v.string()),
        privacy: v.optional(v.string()),
        role: v.optional(v.string()),
        security: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(FormattedOrgMembershipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgsSlugOrIdMembersUsernameOrId: t.procedure
    .input(v.object({ slugOrId: v.string(), usernameOrId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsSlugOrIdSettings: t.procedure
    .input(v.object({ slugOrId: v.string() }))
    .output(FormattedApiOrgSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgsSlugOrIdSettings: t.procedure
    .input(
      v.object({
        slugOrId: v.string(),
        aiDataSharingOptOut: v.optional(v.nullable(v.boolean())),
        allowedInviteDomains: v.optional(v.nullable(v.string())),
        disableTokenExpirationEmails: v.optional(v.nullable(v.boolean())),
        maxTokenExpirationDays: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        mfaAdminRecoveryOnly: v.optional(v.nullable(v.boolean())),
        mfaRequired: v.optional(v.nullable(v.boolean())),
      }),
    )
    .output(FormattedApiOrgSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
