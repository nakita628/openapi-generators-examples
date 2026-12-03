import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        orgSlugOrId: z.string(),
        month: z.int(),
        year: z.int(),
        format: z.literal('csv').exactOptional(),
      }),
    )
    .output(GetOrgBilledUsage200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgSlugOrIdBilledUsageHistory: t.procedure
    .input(z.object({ orgSlugOrId: z.string() }))
    .output(OrgBilledUsageHistorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgSlugInstances: t.procedure
    .input(
      z.object({
        orgSlug: z.string(),
        cluster: z.string().exactOptional(),
        direction: z.enum(['asc', 'desc']).exactOptional(),
        id: z.int().exactOptional(),
        idIn: z.array(z.int()).exactOptional(),
        name: z.string().exactOptional(),
        nameIn: z.array(z.string()).exactOptional(),
        orderBy: z
          .enum([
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
          ])
          .exactOptional(),
        plan: z
          .enum([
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
          ])
          .exactOptional(),
        planIn: z
          .array(
            z.enum([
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
          )
          .exactOptional(),
        planNot: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        slugIn: z.array(z.string()).exactOptional(),
        url: z.string().exactOptional(),
        urlIn: z.array(z.string()).exactOptional(),
      }),
    )
    .output(GetInstances200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsSlugOrId: t.procedure
    .input(z.object({ slugOrId: z.string() }))
    .output(FormattedApiOrgPublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsSlugOrIdCheckVisibility: t.procedure
    .input(z.object({ slugOrId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsSlugOrIdMembers: t.procedure
    .input(
      z.object({
        slugOrId: z.string(),
        billing: z.string().exactOptional(),
        direction: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        privacy: z.string().exactOptional(),
        privacyIn: z.string().exactOptional(),
      }),
    )
    .output(OrgMemberListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgsSlugOrIdMembers: t.procedure
    .input(
      z.object({
        slugOrId: z.string(),
        billing: z.int().exactOptional(),
        privacy: z.string().exactOptional(),
        role: z.string().exactOptional(),
        security: z.int().exactOptional(),
        username: z.string(),
      }),
    )
    .output(FormattedOrgMembershipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsSlugOrIdMembersUsernameOrId: t.procedure
    .input(z.object({ slugOrId: z.string(), usernameOrId: z.string() }))
    .output(FormattedOrgMembershipSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgsSlugOrIdMembersUsernameOrId: t.procedure
    .input(
      z.object({
        slugOrId: z.string(),
        usernameOrId: z.string(),
        billing: z.int().exactOptional(),
        defaultOrg: z.string().exactOptional(),
        privacy: z.string().exactOptional(),
        role: z.string().exactOptional(),
        security: z.int().exactOptional(),
      }),
    )
    .output(FormattedOrgMembershipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgsSlugOrIdMembersUsernameOrId: t.procedure
    .input(z.object({ slugOrId: z.string(), usernameOrId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsSlugOrIdSettings: t.procedure
    .input(z.object({ slugOrId: z.string() }))
    .output(FormattedApiOrgSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgsSlugOrIdSettings: t.procedure
    .input(
      z.object({
        slugOrId: z.string(),
        aiDataSharingOptOut: z.boolean().nullable().exactOptional(),
        allowedInviteDomains: z.string().nullable().exactOptional(),
        disableTokenExpirationEmails: z.boolean().nullable().exactOptional(),
        maxTokenExpirationDays: z.int().nullable().exactOptional(),
        mfaAdminRecoveryOnly: z.boolean().nullable().exactOptional(),
        mfaRequired: z.boolean().nullable().exactOptional(),
      }),
    )
    .output(FormattedApiOrgSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
